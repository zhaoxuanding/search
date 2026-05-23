// ============================================================
//  search — 搜索引擎 v2.2.0
//  + 实时搜索联想 + 分享链接 + 改进的标签提取
// ============================================================

const CUSTOM_FEATURES = [];
let activeFeatures = [];
let activeSourceText = '';
let currentRegion = 'jp';

// --------------- 文本工具 ---------------
function normalizeInput(v) {
  return String(v||'').normalize('NFKC').replace(/[＃#]/g,' ').replace(/[，、,;；|/\\]+/g,' ').replace(/\s+/g,' ').trim();
}
function normalizeNeedle(v) { return normalizeInput(v).toLocaleLowerCase(); }
function normalizeCode(v) { return v.toUpperCase().replace(/\s+/g,'').replace(/^([A-Z]{2,8})-?(\d{2,5})$/,'$1-$2'); }
function escapeHtml(s) { const d=document.createElement('div'); d.textContent=s; return d.innerHTML; }

// --------------- 区域切换 ---------------
function switchRegion(regionId) {
  currentRegion = regionId;
  SEARCH_SITES = REGIONS[regionId].sites;
  PRESET_FEATURE_KEYS = regionId === 'west' ? WEST_PRESET_KEYS : JP_PRESET_KEYS;
  CUSTOM_FEATURES.length = 0;
  setActiveFeatures([], '');
  setRegion(regionId);
}

// --------------- 特征匹配 ---------------
function getPresetFeatures() {
  return PRESET_FEATURE_KEYS.map(k => FEATURE_RULES.find(f=>f.key===k)).filter(Boolean);
}

function mergeFeatures(...groups) {
  const seen = new Set();
  return groups.flat().filter(f=>{if(!f||seen.has(f.key))return false;seen.add(f.key);return true;});
}

function createCustomFeature(v) {
  const n=normalizeInput(v),a=n.replace(/[^\x00-\x7F]+/g,' ').replace(/\s+/g,' ').trim(),q=a||n;
  if(!q)return null;
  return {key:`custom-${q.toLocaleLowerCase()}`,icon:'⌕',label:n,terms:{default:q},custom:true};
}

/**
 * 实时搜索联想：返回匹配的特征建议列表
 */
function getSuggestions(text, limit = 6) {
  if (!text || text.length < 1) return [];
  const s = normalizeNeedle(text);

  const scored = FEATURE_RULES.map(f => {
    let score = 0;
    for (const alias of f.aliases) {
      const a = normalizeNeedle(alias);
      if (a.includes(s)) score += s.length * 2;       // 别名包含输入
      if (s.includes(a)) score += a.length * 3;        // 输入包含别名
      if (a === s) score += 20;                         // 精确匹配
      if (a.startsWith(s)) score += 10;                  // 前缀匹配
    }
    // 标签名匹配
    if (normalizeNeedle(f.label).includes(s)) score += 5;
    return { feature: f, score };
  });

  return scored
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => x.feature);
}

function deriveTagsFromDescription(text) {
  const searchable = normalizeNeedle(text);
  const scored = FEATURE_RULES.map(f => {
    let score = 0;
    for (const alias of f.aliases) {
      const a = normalizeNeedle(alias);
      if (searchable.includes(a)) { score += a.length; if(new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\b`,'i').test(searchable))score+=5; }
    }
    return {feature:f,score};
  });
  const top = scored.filter(s=>s.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
  if(!top.length){const c=createCustomFeature(text);return c?[c]:[];}
  return top.map(s=>s.feature);
}

function deriveCodesFromText(text) {
  const n=normalizeInput(text),m=n.match(/\b[A-Za-z]{2,8}[-\s]?\d{2,5}\b/g)||[];
  return [...new Set(m.map(c=>normalizeCode(c)))];
}

function deriveFeaturesFromText(v){return deriveTagsFromDescription(v);}

// --------------- 查询构造 ---------------
function getFeatureTerm(f,site){return f.terms[site.id]||f.terms.default||f.label;}
function buildSiteQuery(site,features=activeFeatures){
  const t=features.map(f=>getFeatureTerm(f,site)).filter(Boolean);
  return t.join(' ').trim()||normalizeInput(activeSourceText);
}
function encodeQuery(q,plus=false){const e=encodeURIComponent(q);return plus?e.replace(/%20/g,'+'):e;}
function buildSearchUrl(site,mode='search',qo=''){
  const p=mode==='direct'?(site.directPattern||site.urlPattern):site.urlPattern;
  const q=qo||buildSiteQuery(site);
  return p.replace(/%QUERY%/g,encodeQuery(q,p.includes('google.com/search')));
}

// --------------- 活跃特征 ---------------
function setActiveFeatures(f,s=''){activeFeatures=f;activeSourceText=s;}
function addCustomFeatures(fs){fs.filter(f=>f.custom).forEach(f=>{if(!CUSTOM_FEATURES.some(e=>e.key===f.key))CUSTOM_FEATURES.unshift(f);});if(CUSTOM_FEATURES.length>8)CUSTOM_FEATURES.length=8;}

// --------------- 查询变体 ---------------
function uniqueValues(vs){const s=new Set();return vs.filter(v=>{const n=normalizeNeedle(v);if(!n||s.has(n))return false;s.add(n);return true;});}
function buildQueryVariants(site){
  const terms=activeFeatures.map(f=>getFeatureTerm(f,site)).filter(Boolean);
  if(!terms.length)return uniqueValues([normalizeInput(activeSourceText)]);
  const vs=[],fq=terms.join(' ');
  vs.push(fq);if(terms.length>1)vs.push([...terms].reverse().join(' '));
  terms.forEach(t=>vs.push(t));
  for(let i=0;i<terms.length-1;i++)vs.push(`${terms[i]} ${terms[i+1]}`);
  vs.push(`${fq} jav`);vs.push(`${fq} japanese`);vs.push(`${fq} hd`);
  return uniqueValues(vs).slice(0,12);
}

// --------------- 直达候选 ---------------
function buildDirectCandidates(siteId=''){
  const sites=siteId?SEARCH_SITES.filter(s=>s.id===siteId&&isSiteEnabled(s.id)):SEARCH_SITES.filter(s=>isSiteEnabled(s.id));
  return sites.flatMap(site=>buildQueryVariants(site).map(q=>({id:`${site.id}:${normalizeNeedle(q)}`,site,query:q,url:buildSearchUrl(site,'direct',q)})));
}
function pickRandomDirectCandidate(siteId=''){
  const cs=buildDirectCandidates(siteId);if(!cs.length)return null;
  const fk=activeFeatures.map(f=>f.key),sc=siteId||'all';
  let used=readDirectHistory(sc,fk).filter(id=>cs.some(c=>c.id===id));
  let av=cs.filter(c=>!used.includes(c.id)),dr=false;
  if(!av.length){used=[];av=cs;dr=true;}
  const c=av[Math.floor(Math.random()*av.length)];used.push(c.id);saveDirectHistory(sc,fk,used);
  return {candidate:c,didReset:dr,remaining:Math.max(cs.length-used.length,0),total:cs.length};
}

// --------------- 🎲 随机盲盒 ---------------
function randomBlindBox() {
  const es=SEARCH_SITES.filter(s=>isSiteEnabled(s.id));if(!es.length)return null;
  const site=es[Math.floor(Math.random()*es.length)];
  const shuffled=[...FEATURE_RULES].sort(()=>Math.random()-.5);
  const tc=Math.random()<.5?1:2,tags=shuffled.slice(0,tc);
  const q=tags.map(t=>t.terms.default||t.label).join(' '),url=buildSearchUrl(site,'direct',q);
  return {site,tags,query:q,url,label:`${site.icon} ${site.name} · ${tags.map(t=>t.label).join('+')}`};
}

// --------------- 📤 分享链接 ---------------
function buildShareUrl() {
  const params = new URLSearchParams();
  if (activeSourceText) params.set('q', activeSourceText);
  params.set('r', currentRegion);
  if (activeFeatures.length) params.set('tags', activeFeatures.map(f => f.key).join(','));
  const base = window.location.origin + window.location.pathname;
  return `${base}?${params.toString()}`;
}

function loadFromShareUrl() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  const r = params.get('r');
  const tags = params.get('tags');
  if (!q && !tags) return false;

  if (r && REGIONS[r]) switchRegion(r);
  if (tags) {
    const keys = tags.split(',');
    const features = keys.map(k => FEATURE_RULES.find(f => f.key === k)).filter(Boolean);
    if (features.length) {
      setActiveFeatures(features, q || '');
      return true;
    }
  }
  if (q) {
    const features = deriveTagsFromDescription(q);
    if (features.length) { setActiveFeatures(features, q); return true; }
  }
  return false;
}
