// ============================================================
//  search — 站点 & 特征配置 v2.1.0
//  分区: 日本区 / 欧美区
// ============================================================

const APP_VERSION = '3.0.0';

// --------------- 区域定义 ---------------
const REGIONS = {
  jp: { name: '日本区', icon: '🗾', sites: [] },
  west: { name: '欧美区', icon: '🌍', sites: [] }
};

// --------------- 日本区站点 ---------------
REGIONS.jp.sites = [
  {
    id: 'jable', name: 'Jable.tv', icon: '📺',
    desc: '免费高清 JAV 线上看，无需下载看到饱',
    urlPattern: 'https://jable.tv/search/%QUERY%/',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajable.tv%2Fvideos%2F+%QUERY%',
    priority: 1
  },
  {
    id: 'missav', name: 'MissAV', icon: '💋',
    desc: '高清无码、有码、中文字幕天天更新',
    urlPattern: 'https://missav.ws/search/%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Amissav.ws%2F+%QUERY%',
    priority: 2
  },
  {
    id: 'netflav', name: 'Netflav', icon: '🔥',
    desc: '整合多个来源的无码与中文字幕搜寻精选',
    urlPattern: 'https://netflav.com/search?keyword=%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Anetflav.com%2Fvideo%2F+%QUERY%',
    priority: 3
  },
  {
    id: 'javdb', name: 'JavDB', icon: '🧭',
    desc: '番号、演员、片名资料库与作品索引',
    urlPattern: 'https://javdb.com/search?q=%QUERY%&f=all',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajavdb.com%2Fv%2F+%QUERY%',
    priority: 4
  },
  {
    id: 'javbus', name: 'JavBus', icon: '🚌',
    desc: '番号、演员、片商与类型资料索引',
    urlPattern: 'https://www.javbus.com/search/%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajavbus.com%2F+%QUERY%',
    priority: 5
  },
  {
    id: 'javlibrary', name: 'JAVLibrary', icon: '📚',
    desc: '老牌作品资料库，适合番号与演员搜寻',
    urlPattern: 'https://www.javlibrary.com/en/vl_searchbyid.php?keyword=%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajavlibrary.com%2Fen%2F%20%QUERY%',
    priority: 6
  },
  {
    id: 'supjav', name: 'SupJav', icon: '🎞️',
    desc: '影片搜寻与播放聚合入口',
    urlPattern: 'https://supjav.com/?s=%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Asupjav.com%2F+%QUERY%',
    priority: 7
  },
  {
    id: 'javgg', name: 'JavGG', icon: '💠',
    desc: '以片名、演员、番号关键词搜寻',
    urlPattern: 'https://javgg.net/?s=%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajavgg.net%2F+%QUERY%',
    priority: 8
  },
  {
    id: 'javguru', name: 'Jav.Guru', icon: '🧩',
    desc: '影片页与片名关键词搜寻',
    urlPattern: 'https://jav.guru/?s=%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajav.guru%2F+%QUERY%',
    priority: 9
  },
  {
    id: 'javmost', name: 'JAVMost', icon: '📼',
    desc: '番号、演员与片名搜寻入口',
    urlPattern: 'https://www.javmost.com/search/%QUERY%/',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajavmost.com%2F+%QUERY%',
    priority: 10
  },
  {
    id: 'javhd', name: 'JAVHD.today', icon: '🎬',
    desc: '影片页搜寻入口',
    urlPattern: 'https://javhd.today/search/%QUERY%/',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ajavhd.today%2F+%QUERY%',
    priority: 11
  },
  {
    id: 'hanime1', name: 'Hanime1', icon: '🔮',
    desc: '知名线上成人动漫、里番第一选择',
    urlPattern: 'https://hanime1.me/search?query=%QUERY%',
    directPattern: 'https://www.google.com/search?btnI=1&q=site%3Ahanime1.me%2Fwatch%3Fv%3D+%QUERY%',
    priority: 12
  }
];

// --------------- 欧美区站点 ---------------
REGIONS.west.sites = [
  {
    id: 'pornhub', name: 'Pornhub', icon: '🟠',
    desc: '全球最大成人影片平台，海量高清内容',
    urlPattern: 'https://www.pornhub.com/video/search?search=%QUERY%',
    directPattern: 'https://www.pornhub.com/video/search?search=%QUERY%',
    priority: 1
  },
  {
    id: 'xvideos', name: 'XVideos', icon: '🔴',
    desc: '超大型免费成人影片库，每日更新',
    urlPattern: 'https://www.xvideos.com/?k=%QUERY%',
    directPattern: 'https://www.xvideos.com/?k=%QUERY%',
    priority: 2
  },
  {
    id: 'xnxx', name: 'XNXX', icon: '🟡',
    desc: '海量免费影片，分类齐全',
    urlPattern: 'https://www.xnxx.com/search/%QUERY%',
    directPattern: 'https://www.xnxx.com/search/%QUERY%',
    priority: 3
  },
  {
    id: 'youporn', name: 'YouPorn', icon: '🟣',
    desc: '高清成人影片，频道分类丰富',
    urlPattern: 'https://www.youporn.com/search/?query=%QUERY%',
    directPattern: 'https://www.youporn.com/search/?query=%QUERY%',
    priority: 4
  },
  {
    id: 'redtube', name: 'RedTube', icon: '🔴',
    desc: '精选热门成人影片聚合',
    urlPattern: 'https://www.redtube.com/?search=%QUERY%',
    directPattern: 'https://www.redtube.com/?search=%QUERY%',
    priority: 5
  },
  {
    id: 'spankbang', name: 'SpankBang', icon: '🟢',
    desc: '免费高清成人影片，播放流畅',
    urlPattern: 'https://spankbang.com/s/%QUERY%',
    directPattern: 'https://spankbang.com/s/%QUERY%',
    priority: 6
  },
  {
    id: 'eporner', name: 'Eporner', icon: '🔵',
    desc: '高清成人影片库，支持4K',
    urlPattern: 'https://www.eporner.com/search/%QUERY%',
    directPattern: 'https://www.eporner.com/search/%QUERY%',
    priority: 7
  },
  {
    id: 'txxx', name: 'TXXX', icon: '⚪',
    desc: '综合成人影片平台，分类详细',
    urlPattern: 'https://txxx.com/search/%QUERY%',
    directPattern: 'https://txxx.com/search/%QUERY%',
    priority: 8
  }
];

// 兼容旧代码：SEARCH_SITES = 当前区域站点
let SEARCH_SITES = REGIONS.jp.sites;

// --------------- 特征规则 (跨区域通用) ---------------
const FEATURE_RULES = [
  // --- 动作/姿势 ---
  { key: 'doggystyle', icon: '↩', label: '后入', terms: { default: 'doggystyle' }, aliases: ['后入', '背入', '背后', 'doggy', 'doggystyle', 'doggy style', '从后面', 'doggy style position'], category: '姿势' },
  { key: 'missionary', icon: '⇅', label: '传教士', terms: { default: 'missionary' }, aliases: ['传教士', '正常位', 'missionary', '面对面'], category: '姿势' },
  { key: 'cowgirl', icon: '↕', label: '骑乘', terms: { default: 'cowgirl' }, aliases: ['骑乘', '女上位', 'cowgirl', '在上面', 'reverse cowgirl'], category: '姿势' },
  { key: 'oral', icon: '○', label: '口交', terms: { default: 'oral' }, aliases: ['口交', 'oral', 'blowjob', 'bj', '口活', '舔'], category: '动作' },
  { key: 'anal', icon: '◎', label: '肛交', terms: { default: 'anal' }, aliases: ['肛交', 'anal', '菊花', '后门', '后院', 'anal sex'], category: '动作' },
  { key: 'creampie', icon: '●', label: '中出', terms: { default: 'creampie' }, aliases: ['中出', '内射', 'creampie', '射进去', 'internal'], category: '动作' },
  { key: 'facial', icon: '✦', label: '颜射', terms: { default: 'facial' }, aliases: ['颜射', 'facial', '射脸', '射脸上'], category: '动作' },

  // --- 体型/外貌 ---
  { key: 'big-tits', icon: '◎', label: '巨乳', terms: { default: 'big tits' }, aliases: ['巨乳', '大胸', '大奶', '丰满', 'big tits', 'big boobs', 'busty', '大波', '胸大', 'huge tits'], category: '体型' },
  { key: 'petite', icon: '▫', label: '娇小', terms: { default: 'petite' }, aliases: ['娇小', '小个子', 'petite', '小巧', '苗条', '纤细', 'slender'], category: '体型' },
  { key: 'curvy', icon: '◉', label: '丰满', terms: { default: 'curvy' }, aliases: ['丰满', 'curvy', 'thick', '丰满身材', '肉感', '微胖'], category: '体型' },
  { key: 'fit', icon: '▣', label: '健身', terms: { default: 'fit body' }, aliases: ['健身', '腹肌', '马甲线', 'fit', '肌肉', 'muscular', 'toned', '练过'], category: '体型' },

  // --- 头发 ---
  { key: 'long-hair', icon: '〰', label: '长发', terms: { default: 'long hair' }, aliases: ['长发', '长头发', 'long hair', '长发飘飘'], category: '外貌' },
  { key: 'short-hair', icon: '✂', label: '短发', terms: { default: 'short hair' }, aliases: ['短发', 'short hair', '短发女生'], category: '外貌' },
  { key: 'black-hair', icon: '●', label: '黑发', terms: { default: 'black hair' }, aliases: ['黑发', 'black hair', '黑长直', '乌黑'], category: '外貌' },
  { key: 'blonde-hair', icon: '○', label: '金发', terms: { default: 'blonde' }, aliases: ['金发', 'blonde', '金发女郎', '金发碧眼', 'blond'], category: '外貌' },

  // --- 服饰 ---
  { key: 'stockings', icon: '🧦', label: '丝袜', terms: { default: 'stockings' }, aliases: ['丝袜', '黑丝', '白丝', '吊带袜', 'stocking', 'stockings', 'pantyhose', '袜子'], category: '服饰' },
  { key: 'uniform', icon: '🎽', label: '制服', terms: { default: 'uniform' }, aliases: ['制服', '校服', '水手服', 'school uniform', 'uniform', 'sailor suit'], category: '服饰' },
  { key: 'lingerie', icon: '◌', label: '内衣', terms: { default: 'lingerie' }, aliases: ['内衣', '情趣', 'bra', 'brassiere', 'lingerie', '蕾丝', '性感内衣'], category: '服饰' },
  { key: 'swimsuit', icon: '≈', label: '泳装', terms: { default: 'swimsuit' }, aliases: ['泳装', '比基尼', 'bikini', 'swimsuit', '泳衣'], category: '服饰' },
  { key: 'glasses', icon: '□', label: '眼镜', terms: { default: 'glasses' }, aliases: ['眼镜', 'glasses', '戴眼镜', '眼镜娘'], category: '外貌' },
  { key: 'cosplay', icon: '🎭', label: '角色扮演', terms: { default: 'cosplay' }, aliases: ['cosplay', '角色扮演', '扮演', 'cos', 'costume', 'coser'], category: '服饰' },

  // --- 角色/身份 ---
  { key: 'married', icon: '♡', label: '人妻', terms: { default: 'married woman' }, aliases: ['人妻', '已婚', '少妇', 'married', 'wife', 'housewife', 'milf'], category: '角色' },
  { key: 'mature', icon: '◇', label: '熟女', terms: { default: 'mature' }, aliases: ['熟女', 'mature', '熟妇', '姐姐', '阿姨'], category: '角色' },
  { key: 'schoolgirl', icon: '🎒', label: '学生', terms: { default: 'schoolgirl' }, aliases: ['学生', '女学生', 'jk', 'schoolgirl', '学妹', '高中', '大学生'], category: '角色' },
  { key: 'office-lady', icon: '💼', label: 'OL', terms: { default: 'office lady' }, aliases: ['ol', 'office lady', '办公室', '白领', '套装', 'suit', '职业装', '女白领'], category: '角色' },
  { key: 'teacher', icon: '✎', label: '教师', terms: { default: 'teacher' }, aliases: ['教师', '老师', 'teacher', '女教师', '家教'], category: '角色' },
  { key: 'nurse', icon: '＋', label: '护士', terms: { default: 'nurse' }, aliases: ['护士', 'nurse', '医护', '白大褂'], category: '角色' },
  { key: 'maid', icon: '⌂', label: '女仆', terms: { default: 'maid' }, aliases: ['女仆', 'maid', '女佣', '家政'], category: '角色' },
  { key: 'amateur', icon: '◎', label: '素人', terms: { default: 'amateur' }, aliases: ['素人', 'amateur', '素人', '业余', '真实', '自拍', 'homemade'], category: '角色' },
  { key: 'idol', icon: '☆', label: '偶像', terms: { default: 'idol' }, aliases: ['偶像', '写真', 'idol', 'gravure', '艺人', '明星'], category: '角色' },

  // --- 场景 ---
  { key: 'outdoor', icon: '☀', label: '户外', terms: { default: 'outdoor' }, aliases: ['户外', '野外', 'outdoor', '室外', '公园', '露台', '海滩', 'public'], category: '场景' },
  { key: 'bathroom', icon: '♨', label: '浴室', terms: { default: 'bathroom' }, aliases: ['浴室', '浴缸', '洗澡', '淋浴', 'bathroom', 'bath', 'shower', '洗浴'], category: '场景' },
  { key: 'bed', icon: '▣', label: '床', terms: { default: 'bed' }, aliases: ['床', '卧室', 'bed', 'bedroom', '床上', '睡觉'], category: '场景' },
  { key: 'massage', icon: '✋', label: '按摩', terms: { default: 'massage' }, aliases: ['按摩', 'spa', 'massage', '推油', '精油'], category: '场景' },

  // --- 风格/类型 ---
  { key: 'ntr', icon: 'N', label: 'NTR', terms: { default: 'netorare' }, aliases: ['ntr', '寝取', 'netorare', '绿帽', '出轨'], category: '类型' },
  { key: 'lesbian', icon: '◇', label: '女同', terms: { default: 'lesbian' }, aliases: ['女同', '百合', 'lesbian', '蕾丝', '拉拉', '两女', 'girl on girl'], category: '类型' },
  { key: 'threesome', icon: '△', label: '3P', terms: { default: 'threesome' }, aliases: ['3p', 'threesome', '三人', '双飞', '3P', '三人行', '两男一女', '两女一男'], category: '类型' },
  { key: 'gangbang', icon: '◈', label: '多P', terms: { default: 'gangbang' }, aliases: ['多p', 'gangbang', '多P', '群交', '轮奸', 'gang bang', 'orgy', '多人'], category: '类型' },
  { key: 'interracial', icon: '◐', label: '跨种族', terms: { default: 'interracial' }, aliases: ['跨种族', '黑人', '白人', 'interracial', 'black', 'bbc', '黑白'], category: '类型' },
  { key: 'rough', icon: '◆', label: '粗暴', terms: { default: 'rough' }, aliases: ['粗暴', '暴力', '激烈', 'rough', 'hardcore', '猛烈', '狂野'], category: '类型' },
  { key: 'romantic', icon: '♥', label: '浪漫', terms: { default: 'romantic' }, aliases: ['浪漫', '温柔', 'romantic', '温情', '缓慢', '唯美', '情侣', 'sensual'], category: '类型' },

  // --- 妆容 ---
  { key: 'makeup', icon: '✧', label: '妆容', terms: { default: 'makeup' }, aliases: ['妆容', '化妆', 'makeup', '浓妆', '淡妆', '精致'], category: '外貌' },
  { key: 'lipstick', icon: '▰', label: '口红', terms: { default: 'lipstick' }, aliases: ['口红', '红唇', 'lipstick', 'lip gloss', '唇彩', '烈焰红唇'], category: '外貌' },
  { key: 'sunglasses', icon: '▣', label: '墨镜', terms: { default: 'sunglasses' }, aliases: ['墨镜', '太阳眼镜', 'sunglasses', '墨镜'], category: '外貌' },

  // --- 欧美专属 ---
  { key: 'latina', icon: '🌶', label: '拉丁', terms: { default: 'latina' }, aliases: ['拉美', '拉丁', 'latina', 'latin', '西班牙', '墨西哥', '巴西'], category: '类型' },
  { key: 'ebony', icon: '🖤', label: '黑珍珠', terms: { default: 'ebony' }, aliases: ['黑人', 'ebony', '黑妹', '黑珍珠', 'black woman', '非洲', 'african'], category: '类型' },
  { key: 'asian', icon: '🏯', label: '亚洲', terms: { default: 'asian' }, aliases: ['亚洲', 'asian', '东方', '亚裔', '中国', '日本', '韩国', 'japanese', 'chinese', 'korean'], category: '类型' },
  { key: 'european', icon: '🏰', label: '欧洲', terms: { default: 'european' }, aliases: ['欧洲', 'european', '法国', 'french', '德国', 'german', '意大利', 'italian', '俄罗斯', 'russian', '英国', 'british'], category: '类型' },
  { key: 'stepmom', icon: '👩', label: '继母', terms: { default: 'stepmom' }, aliases: ['继母', 'stepmom', 'step mom', '后妈', '继母'], category: '角色' },
  { key: 'stepsister', icon: '👧', label: '继妹', terms: { default: 'stepsister' }, aliases: ['继妹', 'stepsister', 'step sister', '继妹', '义妹'], category: '角色' },
  { key: 'pov', icon: '🎥', label: '第一视角', terms: { default: 'POV' }, aliases: ['第一视角', 'pov', '主观视角', '第一人称', 'POV', '视角'], category: '类型' }
];

// 预设标签（日本区默认展示）
const JP_PRESET_KEYS = [
  'doggystyle', 'stockings', 'big-tits', 'married', 'mature',
  'cosplay', 'uniform', 'office-lady', 'long-hair', 'makeup',
  'glasses', 'teacher', 'nurse', 'swimsuit', 'bed'
];

// 预设标签（欧美区默认展示）
const WEST_PRESET_KEYS = [
  'doggystyle', 'big-tits', 'blonde-hair', 'latina', 'ebony',
  'anal', 'lesbian', 'threesome', 'milf', 'stepmom',
  'pov', 'interracial', 'oral', 'cowgirl', 'outdoor'
];

let PRESET_FEATURE_KEYS = JP_PRESET_KEYS;

const MAX_SEARCH_HISTORY = 20;
