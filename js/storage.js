// ============================================================
//  search — localStorage 封装层 v2.2.1
// ============================================================

const STORAGE_KEYS = {
  THEME: 'search-theme',
  REGION: 'search-region',
  ENABLED_SITES: 'search-enabled-sites',
  SEARCH_HISTORY: 'search-history',
  VIEW_MODE: 'search-view-mode',
  DIRECT_HISTORY_PREFIX: 'di-v2'
};

// --------------- 主题 ---------------
function getTheme() {
  return localStorage.getItem(STORAGE_KEYS.THEME) || 'auto';
}

function setTheme(mode) {
  localStorage.setItem(STORAGE_KEYS.THEME, mode);
}

// --------------- 区域 ---------------
function getRegion() {
  return localStorage.getItem(STORAGE_KEYS.REGION) || 'jp';
}

function setRegion(regionId) {
  localStorage.setItem(STORAGE_KEYS.REGION, regionId);
}

// --------------- 视图模式 ---------------
function getViewMode() {
  return localStorage.getItem(STORAGE_KEYS.VIEW_MODE) || 'card';
}

function setViewMode(mode) {
  localStorage.setItem(STORAGE_KEYS.VIEW_MODE, mode);
}

// --------------- 站点开关 ---------------
function getEnabledSites() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.ENABLED_SITES)); }
  catch { return null; }
}

function setEnabledSites(siteIds) {
  localStorage.setItem(STORAGE_KEYS.ENABLED_SITES, JSON.stringify(siteIds));
}

function isSiteEnabled(siteId) {
  const saved = getEnabledSites();
  if (saved === null) return true;
  return saved.includes(siteId);
}

function toggleSite(siteId) {
  const saved = getEnabledSites();
  let ids;
  if (saved === null) ids = SEARCH_SITES.map(s => s.id).filter(id => id !== siteId);
  else if (saved.includes(siteId)) ids = saved.filter(id => id !== siteId);
  else ids = [...saved, siteId];
  setEnabledSites(ids);
  return ids;
}

// --------------- 搜索历史 ---------------
function getSearchHistory() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY) || '[]'); }
  catch { return []; }
}

function addSearchHistory(query) {
  const history = getSearchHistory();
  const idx = history.indexOf(query);
  if (idx !== -1) history.splice(idx, 1);
  history.unshift(query);
  if (history.length > MAX_SEARCH_HISTORY) history.length = MAX_SEARCH_HISTORY;
  localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(history));
}

function clearSearchHistory() {
  localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
}

// --------------- 直达去重 ---------------
function getDirectHistoryKey(siteId, featureKeys) {
  return `${STORAGE_KEYS.DIRECT_HISTORY_PREFIX}:${siteId}:${featureKeys.sort().join('|')}`;
}

function readDirectHistory(siteId, featureKeys) {
  try { return JSON.parse(localStorage.getItem(getDirectHistoryKey(siteId, featureKeys)) || '[]'); }
  catch { return []; }
}

function saveDirectHistory(siteId, featureKeys, usedIds) {
  localStorage.setItem(getDirectHistoryKey(siteId, featureKeys), JSON.stringify(usedIds));
}
