// ============================================================
//  search — UI v2.2.0
//   实时联想 + 分类折叠 + 盲盒动画 + 分享 + 紧凑视图
// ============================================================

function $(id) { return document.getElementById(id); }

// --------------- 主题（支持系统自适应） ---------------
function getEffectiveTheme() {
  const s = getTheme();
  if (s === 'auto') return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  return s;
}
function applyTheme(m) {
  document.documentElement.setAttribute('data-theme', m || getEffectiveTheme());
  const btn = $('themeToggle');
  if (btn) btn.textContent = getTheme()==='auto'?'🌓 自动':getTheme()==='dark'?'🌙 深色':'☀️ 浅色';
}
function cycleTheme() {
  const ts=['auto','dark','light']; setTheme(ts[(ts.indexOf(getTheme())+1)%3]); applyTheme();
}
function initTheme() {
  applyTheme();
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(getTheme()==='auto')applyTheme();});
}

// --------------- 区域切换 ---------------
function renderRegionTabs() {
  const c=$('regionTabs');
  c.innerHTML=Object.entries(REGIONS).map(([id,r])=>
    `<button class="region-tab${id===currentRegion?' active':''}" data-region="${id}">${r.icon} ${r.name}<span class="tab-count">${r.sites.length}</span></button>`
  ).join('');
  c.querySelectorAll('.region-tab').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.region===currentRegion)return; switchRegion(b.dataset.region); fullRefresh();
  }));
}

// --------------- 实时搜索联想 ---------------
function showSuggestions(text) {
  const dd=$('suggestDropdown'), ss=getSuggestions(text,6);
  if(!ss.length||!text){dd.style.display='none';return;}
  dd.style.display='block';
  dd.innerHTML=ss.map(f=>
    `<button class="suggest-item" data-label="${escapeHtml(f.label)}" data-key="${f.key}"><span class="suggest-cat">${f.category||''}</span><span>${f.icon} ${f.label}</span></button>`
  ).join('');
  dd.querySelectorAll('.suggest-item').forEach(b=>b.addEventListener('click',()=>{
    $('descInput').value=b.dataset.label; searchByDescription(); dd.style.display='none';
  }));
}

// --------------- 标签分类选择器 ---------------
function getCategories() {
  const m=new Map();
  FEATURE_RULES.forEach(f=>{const c=f.category||'其他';if(!m.has(c))m.set(c,[]);m.get(c).push(f);});
  return m;
}
let openCategory = null;

function renderTagCategories() {
  const cc=$('tagCategories'), cats=getCategories(), ak=new Set(activeFeatures.map(f=>f.key));
  if (!openCategory && cats.size) openCategory = cats.keys().next().value;

  // 第一行：分类 pill
  let html = '<div class="cat-pills">';
  cats.forEach((fs, cn) => {
    html += `<button class="cat-pill${cn === openCategory ? ' active' : ''}" data-cat="${cn}">${cn}<span class="cat-n">${fs.length}</span></button>`;
  });
  html += '</div>';

  // 第二行：当前分类的标签
  const tags = cats.get(openCategory) || [];
  html += `<div class="cat-tags">${tags.map(f =>
    `<button class="tag tag-sm ${ak.has(f.key) ? 'active' : ''}" data-key="${f.key}">${f.icon} ${f.label}</button>`
  ).join('')}</div>`;

  cc.innerHTML = html;

  cc.querySelectorAll('.cat-pill').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.cat !== openCategory) { openCategory = b.dataset.cat; renderTagCategories(); }
  }));
  cc.querySelectorAll('.tag-sm').forEach(b => b.addEventListener('click', () => {
    const f = FEATURE_RULES.find(x => x.key === b.dataset.key); if (f) searchFeature(f);
  }));
}

// --------------- 标签渲染 ---------------
function renderTags() {
  const c=$('tagList');
  c.innerHTML=[...CUSTOM_FEATURES,...getPresetFeatures()].map(f=>
    `<button class="tag${activeFeatures.some(a=>a.key===f.key)?' active':''}" data-key="${f.key}">${f.icon} ${f.label}</button>`
  ).join('');
  c.querySelectorAll('.tag').forEach(b=>b.addEventListener('click',()=>{
    const f=FEATURE_RULES.find(x=>x.key===b.dataset.key)||CUSTOM_FEATURES.find(x=>x.key===b.dataset.key);
    if(f)searchFeature(f);
  }));
}
function renderFeatureChips(fs){$('featureChips').innerHTML=fs.map(f=>`<span class="feature-chip">${f.icon} ${f.label}</span>`).join('');}

// --------------- 站点开关 ---------------
function renderSiteToggles() {
  const c=$('siteToggles');
  c.innerHTML=SEARCH_SITES.map(s=>{
    const en=isSiteEnabled(s.id);
    return`<label class="site-toggle ${en?'':'off'}" title="${s.name}"><input type="checkbox" ${en?'checked':''} data-site-id="${s.id}"><span>${s.icon} ${s.name}</span></label>`;
  }).join('');
  c.querySelectorAll('input[data-site-id]').forEach(cb=>cb.addEventListener('change',()=>{
    const sid=cb.dataset.siteId,l=cb.closest('.site-toggle'); l.classList.toggle('off',!toggleSite(sid).includes(sid));
    if(activeFeatures.length)renderResults();
  }));
}

// --------------- 搜索历史 ---------------
function renderSearchHistory() {
  const p=$('historyPanel'),l=$('historyList'),h=getSearchHistory();
  if(!h.length){p.style.display='none';return;}
  p.style.display='block'; l.innerHTML=h.map(q=>`<button class="history-item">🕐 ${escapeHtml(q)}</button>`).join('');
  l.querySelectorAll('.history-item').forEach(b=>b.addEventListener('click',()=>{
    $('descInput').value=b.textContent.replace('🕐 ',''); searchByDescription(); toggleHistoryPanel(false);
  }));
}
function toggleHistoryPanel(s){const p=$('historyPanel');p.style.display=s===undefined?(p.style.display==='none'?'block':'none'):(s?'block':'none');renderSearchHistory();}

// --------------- 描述搜索 ---------------
function searchByDescription() {
  const i=$('descInput'),t=normalizeInput(i.value);
  if(!t)return;
  const tags=deriveTagsFromDescription(t),codes=deriveCodesFromText(t);
  if(!tags.length&&!codes.length){$('descStatus').textContent='未能识别特征，试试更具体的描述';return;}
  addCustomFeatures(tags); setActiveFeatures(tags,t); addSearchHistory(t);
  i.value=tags.map(f=>f.label).join(' · ');
  $('descStatus').textContent=`已识别 ${tags.length} 个标签${codes.length?' · 番号: '+codes.join(', '):''}`;
  $('suggestDropdown').style.display='none';
  renderFeatureChips(activeFeatures); renderTags(); renderTagCategories(); renderResults(); renderSearchHistory(); updateShareBtn();
}

function searchFeature(feature) {
  $('descInput').value=feature.label; setActiveFeatures([feature],feature.label);
  renderTags(); renderTagCategories(); renderFeatureChips(activeFeatures); renderResults(); updateShareBtn();
}

// --------------- 结果渲染 ---------------
function renderResults() {
  const es=$('emptyState'),rc=$('resultsContainer'),rg=$('resultsGrid'),rt=$('resultsTitle');
  if(!activeFeatures.length){es.style.display='';rc.style.display='none';return;}
  es.style.display='none';rc.style.display='block';
  const ft=activeFeatures.map(f=>f.label).join(' + ');
  const en=SEARCH_SITES.filter(s=>isSiteEnabled(s.id)),dis=SEARCH_SITES.filter(s=>!isSiteEnabled(s.id));
  const compact=getViewMode()==='compact';
  rt.innerHTML=`「<strong>${escapeHtml(ft)}</strong>」→ ${en.length} 站`;
  rg.className=`results-grid${compact?' compact-view':''}`;
  rg.innerHTML=en.map(s=>{
    const sq=buildSearchUrl(s,'search'),q=buildSiteQuery(s);
    return compact?`<div class="card card-compact"><span class="card-icon-sm">${s.icon}</span><span class="card-name">${s.name}</span><span class="card-query-compact">${escapeHtml(q)}</span><button class="go-btn direct-video-btn" data-site-id="${s.id}">直达</button><button class="go-btn copy-link-btn" data-url="${escapeHtml(sq)}">📋</button><a class="go-btn muted" href="${sq}" target="_blank" rel="noopener">搜索</a></div>`
    :`<div class="card"><div class="card-info"><div class="card-icon">${s.icon}</div><div class="card-text"><div class="site-name">${s.name}</div><div class="site-desc">${s.desc}</div><div class="site-query">搜索词：${escapeHtml(q)}</div></div></div><div class="card-actions"><button class="go-btn direct-video-btn" data-site-id="${s.id}">随机直达 →</button><button class="go-btn copy-link-btn" data-url="${escapeHtml(sq)}" title="复制链接">📋</button><a class="go-btn muted" href="${sq}" target="_blank" rel="noopener">站内搜索</a></div></div>`;
  }).join('');
  if(dis.length)rg.innerHTML+=`<div class="disabled-hint">${dis.map(s=>`${s.icon} ${s.name}`).join('、')} 已禁用</div>`;
  // GSAP stagger：卡片依次入场（set+to 比 from 更可靠，避免动态元素卡在初始态）
  const cards = rg.querySelectorAll('.card:not(.card-compact)');
  const compactCards = rg.querySelectorAll('.card-compact');
  if (cards.length) {
    gsap.set(cards, { opacity: 0, y: 24 });
    gsap.to(cards, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' });
  }
  if (compactCards.length) {
    gsap.set(compactCards, { opacity: 0, x: -10 });
    gsap.to(compactCards, { opacity: 1, x: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out' });
  }
  rg.querySelectorAll('.direct-video-btn').forEach(b=>b.addEventListener('click',()=>openRandomVideo(b.dataset.siteId)));
  rg.querySelectorAll('.copy-link-btn').forEach(b=>b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(b.dataset.url);
      b.textContent='✅';gsap.fromTo(b,{scale:1},{scale:1.4,duration:.15,ease:'back.out(3)',onComplete:()=>gsap.to(b,{scale:1,duration:.12})});
      setTimeout(()=>b.textContent='📋',1200);}
    catch{b.textContent='❌';setTimeout(()=>b.textContent='📋',1200);}
  }));
}

// --------------- 直达 ---------------
function openRandomVideo(sid='') {
  if(!activeFeatures.length)return false;
  const p=pickRandomDirectCandidate(sid);if(!p)return false;
  const {candidate:c,didReset,remaining,total}=p,w=window.open(c.url,'_blank');
  if(w){w.opener=null;$('descStatus').textContent=`${didReset?'已重新洗牌。':''}${c.site.name} / ${c.query}。剩余 ${remaining}/${total}`;return true;}
  $('descStatus').textContent='浏览器拦截了自动跳转';return false;
}

// --------------- 🎲 盲盒 ---------------
function openBlindBox() {
  const box=randomBlindBox();if(!box){$('descStatus').textContent='当前区域没有启用的站点';return;}
  const btn=$('blindBoxBtn');
  gsap.fromTo(btn,{rotation:0,scale:1},{rotation:360,scale:1.15,duration:.7,ease:'back.out(1.5)'});
  $('descStatus').innerHTML=`🎲 <strong>盲盒开出：${box.label}</strong>`;
  setActiveFeatures(box.tags,box.query);renderFeatureChips(activeFeatures);renderResults();updateShareBtn();
  setTimeout(()=>window.open(box.url,'_blank'),300);
}

// --------------- 📤 分享 ---------------
function updateShareBtn(){const b=$('shareBtn');if(activeFeatures.length){b.style.display='';b.title=buildShareUrl();}else b.style.display='none';}
async function copyShareUrl() {
  const url=buildShareUrl();
  try{await navigator.clipboard.writeText(url);$('descStatus').textContent='✅ 分享链接已复制！';}
  catch{$('descStatus').textContent=url;}
}

// --------------- 紧凑视图 ---------------
function toggleViewMode() {
  const n=getViewMode()==='card'?'compact':'card';setViewMode(n);
  $('viewToggle').textContent=n==='compact'?'📋 卡片':'📋 紧凑';
  if(activeFeatures.length)renderResults();
}

function fullRefresh() {
  renderRegionTabs();renderTags();renderTagCategories();renderSiteToggles();
  if(activeFeatures.length){renderResults();updateShareBtn();}
  else{$('emptyState').style.display='';$('resultsContainer').style.display='none';}
}

// --------------- 快捷键 ---------------
function initKeyboard() {
  document.addEventListener('keydown',e=>{
    const t=e.target.tagName,ii=t==='INPUT'||t==='TEXTAREA'||t==='SELECT';
    if(!ii){switch(e.key){case'/':e.preventDefault();$('descInput').focus();break;case'd':case'D':if(activeFeatures.length){e.preventDefault();openRandomVideo();}break;case'b':case'B':e.preventDefault();openBlindBox();break;case'Escape':$('suggestDropdown').style.display='none';toggleHistoryPanel(false);break;}}
    if(e.key==='Enter'&&e.target.id==='descInput'){e.preventDefault();searchByDescription();}
    if(e.key==='ArrowDown'&&$('suggestDropdown').style.display==='block'){e.preventDefault();const f=$('suggestDropdown').querySelector('.suggest-item');if(f)f.focus();}
  });
}

// --------------- 初始化 ---------------
function init() {
  const sr=getRegion();if(sr&&REGIONS[sr])switchRegion(sr);
  initTheme();renderRegionTabs();renderTags();renderTagCategories();renderSiteToggles();renderSearchHistory();initKeyboard();
  $('searchBtn').addEventListener('click',searchByDescription);
  $('directBtn').addEventListener('click',()=>{if(!activeFeatures.length){searchByDescription();setTimeout(()=>openRandomVideo(),200);}else openRandomVideo();});
  $('blindBoxBtn').addEventListener('click',openBlindBox);
  $('themeToggle').addEventListener('click',cycleTheme);
  $('historyToggle').addEventListener('click',()=>toggleHistoryPanel());
  $('clearHistory').addEventListener('click',()=>{clearSearchHistory();renderSearchHistory();});
  $('shareBtn').addEventListener('click',copyShareUrl);
  $('viewToggle').addEventListener('click',toggleViewMode);
  const di=$('descInput');di.addEventListener('input',()=>showSuggestions(di.value));
  di.addEventListener('blur',()=>setTimeout(()=>$('suggestDropdown').style.display='none',200));
  $('appVersion').textContent=`v${APP_VERSION}`;
  $('viewToggle').textContent=getViewMode()==='compact'?'📋 卡片':'📋 紧凑';
  if(loadFromShareUrl()){di.value=activeFeatures.map(f=>f.label).join(' · ');$('descStatus').textContent='📤 已加载分享的搜索';renderFeatureChips(activeFeatures);renderTags();renderTagCategories();renderResults();updateShareBtn();}
  updateShareBtn();
}
document.addEventListener('DOMContentLoaded',init);
