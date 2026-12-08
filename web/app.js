/* Core Cinema Archive - フロントエンドロジック（ゼロビルド静的SPA / v2） */

const DEMO_MOVIES = [
  {
    imdb_id: "tt31193180",
    release_year: 2025,
    year_rank: 1,
    title_ja: "罪人たち",
    title_en: "Sinners",
    original_language: "en",
    country: "United States",
    newly_flatrate_providers: [],
    newly_flatrate_at: null,
    poster_url: null,
    backdrop_url: null,
    runtime_minutes: 137,
    genres: ["Horror", "Thriller", "Music"],
    director: "Ryan Coogler",
    selection_slot: "top12",
    selection_category: "総合TOP12",
    composite_score: 88.5,
    imdb_rating: 8.0,
    imdb_votes: 145000,
    metascore: 84,
    rt_score: 98,
    awards_text: "Won 4 Oscars. (Demo sample)",
    awards_bonus: 10,
    jp_providers: {
      flatrate: ["U-NEXT"],
      rent: ["Amazon Prime Video", "Apple TV"],
      buy: ["Apple TV"],
      link: "https://www.justwatch.com/jp",
    },
    overview_ja:
      "双子の兄弟が故郷でダンスホールを開こうとした夜、音楽と恐怖が交錯するサバイバルを描くライアン・クーグラー監督のオリジナル作。",
    ai_catchcopy: "ブルースが鳴り止む夜、闇が牙を剥く。",
    ai_summary:
      "ブルースの熱量とゴシックホラーが凄まじい密度で融合した快作。音響設計と緊張感の緩急が抜群で、ジャンル映画の枠を超えた没入感がある。",
    mood_tags: ["音楽・ミュージカル", "不穏・ホラー", "重厚サスペンス"],
    vibe_scores: { pace: 4, mind: 3, immersion: 5, heaviness: 4, family: 1 },
    similar_ids: ["tt0114369", "tt6751668", "tt2543164"],
    map_x: 24.5,
    map_y: 28.0,
  },
  {
    imdb_id: "tt6751668",
    release_year: 2019,
    year_rank: 1,
    title_ja: "パラサイト 半地下の家族",
    title_en: "Parasite",
    original_language: "ko",
    country: "South Korea",
    newly_flatrate_providers: [],
    newly_flatrate_at: null,
    poster_url: null,
    backdrop_url: null,
    runtime_minutes: 132,
    genres: ["Drama", "Thriller", "Comedy"],
    director: "Bong Joon Ho",
    selection_slot: "top12",
    selection_category: "総合TOP12",
    composite_score: 93.0,
    imdb_rating: 8.5,
    imdb_votes: 980000,
    metascore: 96,
    rt_score: 99,
    awards_text: "Won 4 Oscars. Palme d'Or winner.",
    awards_bonus: 10,
    jp_providers: {
      flatrate: ["U-NEXT", "Amazon Prime Video", "Netflix"],
      rent: ["Apple TV"],
      buy: [],
      link: "https://www.justwatch.com/jp",
    },
    overview_ja:
      "半地下で暮らす貧しい家族が、高台の豪邸に住む裕福な一家に次々と入り込んでいくブラック・スリラー。",
    ai_catchcopy: "階段を上るたび、戻れなくなる。",
    ai_summary:
      "社会風刺と予測不能なサスペンスが完璧なテンポで噛み合う現代の傑作。笑いと戦慄が瞬時に反転する脚本の切れ味が圧巻。",
    mood_tags: ["痛快・ブラックコメディ", "重厚サスペンス", "アジア傑作"],
    vibe_scores: { pace: 5, mind: 4, immersion: 4, heaviness: 4, family: 2 },
    similar_ids: ["tt0114369", "tt31193180", "tt2543164"],
    map_x: 42.0,
    map_y: 35.0,
  },
  {
    imdb_id: "tt2543164",
    release_year: 2016,
    year_rank: 13,
    title_ja: "メッセージ",
    title_en: "Arrival",
    original_language: "en",
    country: "United States, Canada",
    newly_flatrate_providers: [],
    newly_flatrate_at: null,
    poster_url: null,
    backdrop_url: null,
    runtime_minutes: 116,
    genres: ["Sci-Fi", "Drama", "Mystery"],
    director: "Denis Villeneuve",
    selection_slot: "genre_pick",
    selection_category: "SF・アクション枠",
    composite_score: 85.4,
    imdb_rating: 7.9,
    imdb_votes: 790000,
    metascore: 81,
    rt_score: 94,
    awards_text: "Won 1 Oscar. Nominated for 8 Oscars.",
    awards_bonus: 10,
    jp_providers: {
      flatrate: ["U-NEXT", "Netflix"],
      rent: ["Amazon Prime Video"],
      buy: [],
      link: "https://www.justwatch.com/jp",
    },
    overview_ja:
      "世界各地に突如現れた巨大な宇宙船。言語学者ルイーズが異星人の文字解読に挑む知的なSFドラマ。",
    ai_catchcopy: "言葉を解くたび、時間がほどけていく。",
    ai_summary:
      "異星人との対話を「言語学」から描く静謐で知的なSF。終盤の視点転換によって物語全体の意味が深く胸に迫る。",
    mood_tags: ["SF・世界観没入", "余韻ドラマ", "頭脳戦・ミステリー"],
    vibe_scores: { pace: 2, mind: 5, immersion: 5, heaviness: 3, family: 4 },
    similar_ids: ["tt0245429", "tt6751668", "tt4633694"],
    map_x: 72.0,
    map_y: 48.0,
  },
  {
    imdb_id: "tt0245429",
    release_year: 2001,
    year_rank: 1,
    title_ja: "千と千尋の神隠し",
    title_en: "Spirited Away",
    original_language: "ja",
    country: "Japan",
    newly_flatrate_providers: [],
    newly_flatrate_at: null,
    poster_url: null,
    backdrop_url: null,
    runtime_minutes: 125,
    genres: ["Animation", "Adventure", "Fantasy"],
    director: "Hayao Miyazaki",
    selection_slot: "top12",
    selection_category: "総合TOP12",
    composite_score: 94.2,
    imdb_rating: 8.6,
    imdb_votes: 880000,
    metascore: 96,
    rt_score: 96,
    awards_text: "Won 1 Oscar. Golden Bear winner.",
    awards_bonus: 10,
    jp_providers: {
      flatrate: [],
      rent: [],
      buy: [],
      link: "https://www.justwatch.com/jp",
    },
    overview_ja:
      "不思議な異世界に迷い込んだ少女・千尋が、八百万の神々が集う油屋で働きながら成長し元の世界へ戻る道を探す。",
    ai_catchcopy: "名前を奪われても、心は忘れない。",
    ai_summary:
      "圧倒的なイマジネーションと緻密な生活描写が同居するアニメ映画の金字塔。久石譲の音楽とノスタルジックな色彩が忘れがたい。",
    mood_tags: ["本格アニメ", "アジア傑作", "オスカー受賞"],
    vibe_scores: { pace: 3, mind: 3, immersion: 5, heaviness: 2, family: 5 },
    similar_ids: ["tt4633694", "tt2543164", "tt6751668"],
    map_x: 82.0,
    map_y: 74.0,
  },
  {
    imdb_id: "tt4633694",
    release_year: 2018,
    year_rank: 2,
    title_ja: "スパイダーマン：スパイダーバース",
    title_en: "Spider-Man: Into the Spider-Verse",
    original_language: "en",
    country: "United States",
    newly_flatrate_providers: [],
    newly_flatrate_at: null,
    poster_url: null,
    backdrop_url: null,
    runtime_minutes: 117,
    genres: ["Animation", "Action", "Adventure"],
    director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    selection_slot: "top12",
    selection_category: "総合TOP12",
    composite_score: 91.6,
    imdb_rating: 8.4,
    imdb_votes: 710000,
    metascore: 87,
    rt_score: 97,
    awards_text: "Won 1 Oscar.",
    awards_bonus: 10,
    jp_providers: {
      flatrate: ["U-NEXT", "Netflix", "Amazon Prime Video"],
      rent: ["Apple TV"],
      buy: [],
      link: "https://www.justwatch.com/jp",
    },
    overview_ja:
      "新たなスパイダーマンとなった少年マイルスが、別次元から集まった仲間たちと共に巨大な危機へ立ち向かう。",
    ai_catchcopy: "跳べ、誰も見たことのない世界へ。",
    ai_summary:
      "コミックの質感と最新CGを融合させた革新的なアニメーション表現に目を奪われる。王道ヒーロー映画としての熱さも最高峰。",
    mood_tags: ["本格アニメ", "爽快アクション", "音楽・ミュージカル"],
    vibe_scores: { pace: 5, mind: 2, immersion: 5, heaviness: 1, family: 5 },
    similar_ids: ["tt0245429", "tt2543164", "tt31193180"],
    map_x: 68.0,
    map_y: 80.0,
  },
  {
    imdb_id: "tt0114369",
    release_year: 1995,
    year_rank: 14,
    title_ja: "セブン",
    title_en: "Se7en",
    original_language: "en",
    country: "United States",
    newly_flatrate_providers: [],
    newly_flatrate_at: null,
    poster_url: null,
    backdrop_url: null,
    runtime_minutes: 127,
    genres: ["Crime", "Mystery", "Thriller"],
    director: "David Fincher",
    selection_slot: "genre_pick",
    selection_category: "犯罪・ミステリー・コメディ枠",
    composite_score: 79.4,
    imdb_rating: 8.6,
    imdb_votes: 1850000,
    metascore: 65,
    rt_score: 83,
    awards_text: "Nominated for 1 Oscar.",
    awards_bonus: 5,
    jp_providers: {
      flatrate: ["U-NEXT"],
      rent: ["Amazon Prime Video", "Apple TV"],
      buy: [],
      link: "https://www.justwatch.com/jp",
    },
    overview_ja:
      "退職間際のベテラン刑事と血気盛んな新人刑事が、七つの大罪になぞらえた連続猟奇事件を追う。",
    ai_catchcopy: "雨が止まない街に、最後の箱が届く。",
    ai_summary:
      "降り続く雨と退廃的な街並みが不穏さを極限まで高める暗黒サスペンス。ラストまで一切の妥協がない展開は圧巻。",
    mood_tags: ["重厚サスペンス", "頭脳戦・ミステリー", "観客熱狂"],
    vibe_scores: { pace: 4, mind: 4, immersion: 4, heaviness: 5, family: 1 },
    similar_ids: ["tt6751668", "tt31193180", "tt2543164"],
    map_x: 18.0,
    map_y: 19.0,
  },
];

const DEFAULT_TASTE_PROFILE = {
  critics_weight: 0.4,
  audience_weight: 0.5,
  awards_weight: 0.1,
  jp_anime_bonus: 2.0,
  avoid_director_penalty: -8.0,
  genre_weights: {
    Thriller: 4.5,
    "Sci-Fi": 4.5,
    Crime: 4.5,
    Horror: 3.5,
    Mystery: 3.0,
    Action: 3.0,
    Musical: 2.5,
    Adventure: 2.0,
    Music: 1.5,
    Animation: 1.0,
    Comedy: 0.5,
    Drama: -0.5,
    Fantasy: 0.0,
    Romance: -1.5,
    Family: -3.5,
  },
  favorite_directors: [
    "Christopher Nolan",
    "Ryan Coogler",
    "Sean Baker",
    "Wai Keung Lau",
    "Alan Mak",
    "Guy Ritchie",
    "Todd Phillips",
    "Neill Blomkamp",
    "James Cameron",
    "Bong Joon Ho",
    "Satoshi Kon",
    "Jordan Peele",
    "Edgar Wright",
    "Lana Wachowski",
    "Paul Thomas Anderson",
    "Steven Spielberg",
    "Hayao Miyazaki",
    "Makoto Shinkai",
    "Shunji Iwai",
    "Robert Zemeckis",
    "Katsuhiro Otomo",
    "Bryan Singer",
    "Wes Anderson",
    "Park Chan-wook",
    "Quentin Tarantino",
    "Ryusuke Hamaguchi",
    "Takashi Yamazaki",
    "Joseph Kosinski",
  ],
  avoid_directors: ["Damien Chazelle"],
  preferred_decades: [2020, 2010, 2000, 1990],
  max_preferred_runtime: null,
  summary:
    "ノーラン・ガイ・リッチー・今敏・新海誠・岩井俊二など、一秒もダレない推進力・構造美・音楽と音響の爆発力・キレのあるクライム／SF／スリラー／日本アニメを熱烈に支持。一方、静かな内省系ドラマ・ディズニー系ファミリーアニメ・デミアン・チャゼル的なほろ苦い演出にはシビア。",
};

const IMPRESSION_TAG_GROUPS = [
  {
    key: "positive",
    label: "良かった点",
    tags: ["映像・演出", "脚本・構成", "音楽・音響", "没入感・テンポ", "余韻・テーマ", "演技"],
  },
  {
    key: "negative",
    label: "合わなかった点",
    tags: ["長い・退屈", "難解すぎ", "好みとズレた"],
  },
];

const IMPRESSION_TAGS_CACHE_KEY = "core_cinema_impression_tags_cache";
const PERSONAL_RANK_CACHE_KEY = "core_cinema_personal_rank_cache";
const WATCHED_AT_CACHE_KEY = "core_cinema_watched_at_cache";
const LOCAL_WATCH_STORAGE_KEY = "core_cinema_demo_watch";
const TASTE_PANEL_OPEN_KEY = "core_cinema_taste_panel_open_v3";
const FILTER_PREFS_STORAGE_KEY = "core_cinema_filter_prefs_v3";
const VIEW_MODE_STORAGE_KEY = "core_cinema_view_mode_v3";
const UNKNOWN_WATCHED_DATE_KEY = "core_cinema_unknown_watched_date_v1";
const MY_SUBSCRIPTIONS_STORAGE_KEY = "core_cinema_my_subscriptions_v1";

const SUBSCRIPTION_PROVIDERS = [
  { value: "U-NEXT", label: "U-NEXT" },
  { value: "Amazon Prime Video", label: "Amazon Prime Video" },
  { value: "Netflix", label: "Netflix" },
  { value: "Disney Plus", label: "Disney+" },
  { value: "Hulu", label: "Hulu" },
  { value: "Apple TV", label: "Apple TV+" },
  { value: "FOD", label: "FOD" },
];

const V7 = window.CoreCinemaV7 || window.CoreCinemaLogic || {};

const state = {
  supabase: null,
  isDemo: true,
  user: null,
  profiles: [],
  activeProfileUserId: null,
  watchMapByUser: {}, // { [user_id]: { [imdb_id]: normalizedWatchEntry } }
  movies: [],
  filteredMovies: [],
  countryMap: {},
  watchMap: {}, // active viewed user's map: imdb_id -> { status, my_rating, personal_rank, watched_at, impression_tags, memo, updated_at }
  fallbackTasteProfile: { ...DEFAULT_TASTE_PROFILE },
  tasteProfile: { ...DEFAULT_TASTE_PROFILE },
  activePreset: null,
  presetGenres: null, // 例: ["Horror", "Thriller"] (プリセット用ORマッチ)
  mySubscriptions: [], // 契約中の配信サービス配列
  activeDirector: "", // 監督ディグ中の監督名
  activeMoodTag: "", // 選択中のムードタグ
  isVibePanelOpen: false,
  vibeFilter: {
    paceMin: 1,
    mindMin: 1,
    immersionMin: 1,
    heavinessMax: 5,
    familyOk: false,
  },
  newlyFlatrateFilterActive: false,
  newlyFlatrateBannerDismissed: false,
  isMonthlyTop5Expanded: null,
  isSyncingLocalToCloud: false,
  hasShownOfflineSaveHint: false,
  hasShownMissingColumnHint: false,
  activeTasteTab: "taste", // "taste" | "guide"
  isTastePanelOpen: false,
  viewMode: "card", // "card" | "list"
  unknownWatchedDate: false,
  activeMainView: "browse", // "browse" | "ranking" | "constellation"
  activeRankingTab: "best", // "best" | "log"
  rankingDecadeFilter: "all",
  selectedLogYear: "all",
  isMobileFiltersOpen: false,
  _hiddenGemBadgeSet: new Set(),
  battle: null, // { targetMovie, ranked, low, high, step, totalEstimatedSteps, queue, phase, decidedRank, isSaving }
  constellation: {
    zoom: 1,
    panX: 0,
    panY: 0,
    mySubsOnly: false,
    highlight85Only: false,
    hoveredId: null,
    selectedId: null,
    stars: [],
    gridAreas: [],
    nearbyPicks: [],
    missingCount: 0,
    eventsBound: false,
    animFrameId: null,
    initializedOrigin: false,
  },
};

function normalizeSupabaseUrl(url) {
  return String(url || "")
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/rest\/v1$/i, "");
}

function getConfig() {
  const cfg = window.CORE_CINEMA_CONFIG || {};
  const normalizedUrl = normalizeSupabaseUrl(cfg.SUPABASE_URL);
  const anonKey = String(cfg.SUPABASE_ANON_KEY || "").trim();
  const validUrl = Boolean(normalizedUrl) && !normalizedUrl.includes("YOUR_PROJECT_REF");
  const validKey = Boolean(anonKey) && !anonKey.includes("YOUR_SUPABASE_ANON_KEY");
  return validUrl && validKey
    ? { SUPABASE_URL: normalizedUrl, SUPABASE_ANON_KEY: anonKey }
    : null;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replaceAll("'", "&#39;");
}

function getDisplayTitle(movie) {
  if (typeof V7.getDisplayTitle === "function") {
    return V7.getDisplayTitle(movie);
  }
  if (!movie) return "No Title";
  const ja = String(movie.title_ja || "").trim();
  const en = String(movie.title_en || "").trim();
  const orig = String(movie.original_title || "").trim();
  const fallback = en || orig || ja || "No Title";
  if (!ja) return fallback;
  const hasJapanese = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBF\uFF66-\uFF9F々〆〇]/.test(ja);
  const hasLatinLetter = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/.test(ja);
  const allLetters = ja.match(/\p{L}/gu) || [];
  const cjkOrLatinLetterRe =
    /^[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBF\uFF66-\uFF9F々〆〇A-Za-z\u00C0-\u024F\u1E00-\u1EFF]$/;
  const hasForeignScript = allLetters.some((ch) => !cjkOrLatinLetterRe.test(ch));
  if ((hasForeignScript && !hasJapanese) || (!hasJapanese && !hasLatinLetter)) return fallback;
  return ja;
}

function normalizeProviderName(name) {
  if (typeof V7.normalizeProviderName === "function") {
    return V7.normalizeProviderName(name);
  }
  return String(name ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/(?:\s*-\s*|\s+)(?:(?:Basic|Standard)\s+)?with\s+Ads$/i, "")
    .replace(/\s*\((?:(?:Basic|Standard)\s+)?with\s+Ads\)$/i, "")
    .trim();
}

function normalizeProviderList(providers) {
  if (typeof V7.normalizeProviderList === "function") {
    return V7.normalizeProviderList(providers);
  }
  const out = [];
  const seen = new Set();
  for (const raw of Array.isArray(providers) ? providers : []) {
    const norm = normalizeProviderName(raw);
    if (!norm) continue;
    const key = norm.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(norm);
  }
  return out;
}

function buildCinemaFallbackHtml(movie, variant = "card") {
  const displayTitle = getDisplayTitle(movie);
  const titleEn = movie?.title_en || "";
  const yearText = movie?.release_year ? `${movie.release_year}年` : "";
  const initials = displayTitle.replace(/\s+/g, "").slice(0, 4) || "🎬";
  if (variant === "thumb") {
    return `<div class="list-thumb-fallback cinema-thumb-fallback" title="${escapeHtml(displayTitle)} (${escapeHtml(yearText)})"><span class="thumb-fb-icon" aria-hidden="true">🎬</span><span class="thumb-fb-title">${escapeHtml(initials)}</span></div>`;
  }
  const subText = [yearText, titleEn && titleEn !== displayTitle ? titleEn : ""].filter(Boolean).join(" · ");
  const extraClass =
    variant === "battle"
      ? "battle-poster-fallback cinema-fallback"
      : variant === "similar"
        ? "similar-poster-fallback cinema-fallback"
        : variant === "gacha"
          ? "poster-fallback cinema-fallback gacha-poster-fallback-inner"
          : "poster-fallback cinema-fallback";
  return `<div class="${extraClass}"><span class="fallback-cinema-icon" aria-hidden="true">🎬</span><strong>${escapeHtml(displayTitle)}</strong>${subText ? `<span>${escapeHtml(subText)}</span>` : ""}</div>`;
}

function renderPosterImageOrFallback(movie, { variant = "card", imgClass = "", extraWrapperClass = "", loading = null } = {}) {
  const url = movie?.poster_url ? String(movie.poster_url).trim() : "";
  const displayTitle = getDisplayTitle(movie);
  const fallbackHtml = buildCinemaFallbackHtml(movie, variant);
  if (!url) {
    if (variant === "modal") {
      return `<div class="poster-wrap modal-poster-fallback-wrap">${fallbackHtml}</div>`;
    }
    if (variant === "gacha") {
      return `<div class="poster-wrap gacha-poster-fallback">${fallbackHtml}</div>`;
    }
    return fallbackHtml;
  }
  const clsAttr = imgClass ? ` class="${escapeHtml(imgClass)}"` : "";
  const resolvedLoading = loading != null
    ? loading
    : variant === "card"
      ? "lazy"
      : "eager";
  const loadingAttr = resolvedLoading === "lazy" ? ` loading="lazy"` : ` loading="eager" decoding="async"`;
  if (variant === "modal") {
    return `<div class="modal-poster-box ${escapeHtml(extraWrapperClass)}"><img${clsAttr} src="${escapeHtml(url)}" alt="${escapeHtml(displayTitle)}"${loadingAttr} data-poster-fallback="true" />${fallbackHtml.replace('class="', 'class="is-hidden-fallback ')}</div>`;
  }
  if (variant === "gacha") {
    return `<div class="gacha-poster-box"><img${clsAttr} src="${escapeHtml(url)}" alt="${escapeHtml(displayTitle)}"${loadingAttr} data-poster-fallback="true" />${fallbackHtml.replace('class="', 'class="is-hidden-fallback ')}</div>`;
  }
  return `<img${clsAttr} src="${escapeHtml(url)}" alt="${escapeHtml(displayTitle)}"${loadingAttr} data-poster-fallback="true" />${fallbackHtml.replace('class="', 'class="is-hidden-fallback ')}`;
}

function attachPosterErrorHandlers(root = document) {
  if (!root) return;
  root.querySelectorAll('img[data-poster-fallback="true"]').forEach((img) => {
    if (img.dataset.fallbackBound === "1") return;
    img.dataset.fallbackBound = "1";
    const triggerFallback = () => {
      img.style.display = "none";
      const next = img.nextElementSibling;
      if (next && next.classList.contains("is-hidden-fallback")) {
        next.classList.remove("is-hidden-fallback");
      }
      const parentBox = img.closest(".modal-poster-box, .gacha-poster-box");
      if (parentBox) {
        parentBox.classList.add("is-fallback-active");
      }
    };
    img.addEventListener("error", triggerFallback, { once: true });
    img.addEventListener("load", () => {
      if (img.naturalWidth === 0) triggerFallback();
    }, { once: true });
    if (img.complete && img.naturalWidth === 0 && (img.loading !== "lazy" || img.currentSrc)) {
      triggerFallback();
    }
  });
}

function loadUnknownWatchedDatePref() {
  try {
    return localStorage.getItem(UNKNOWN_WATCHED_DATE_KEY) === "1";
  } catch {
    return false;
  }
}

function setUnknownWatchedDatePref(enabled, { persist = true } = {}) {
  state.unknownWatchedDate = Boolean(enabled);
  const checkbox = document.getElementById("toggle-unknown-watched-date");
  if (checkbox) {
    checkbox.checked = state.unknownWatchedDate;
    checkbox.closest(".unknown-date-toggle")?.classList.toggle("is-active", state.unknownWatchedDate);
  }
  const mobileCheckbox = document.getElementById("toggle-unknown-watched-date-mobile");
  if (mobileCheckbox) {
    mobileCheckbox.checked = state.unknownWatchedDate;
    mobileCheckbox.closest(".unknown-date-toggle-mobile")?.classList.toggle("is-active", state.unknownWatchedDate);
  }
  if (persist) {
    try {
      localStorage.setItem(UNKNOWN_WATCHED_DATE_KEY, state.unknownWatchedDate ? "1" : "0");
    } catch {
      // ignore
    }
  }
}

function getTodayDateString() {
  try {
    const parts = new Intl.DateTimeFormat("ja-JP", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === "year")?.value;
    const m = parts.find((p) => p.type === "month")?.value;
    const d = parts.find((p) => p.type === "day")?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {
    // fallback below
  }
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function normalizeWatchedAt(val) {
  if (!val) return null;
  const s = String(val).trim();
  if (!s) return null;
  const match = s.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

function loadLocalWatchMap() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_WATCH_STORAGE_KEY) || "{}");
    const result = {};
    for (const [id, entry] of Object.entries(raw || {})) {
      if (entry && typeof entry === "object") {
        result[id] = normalizeWatchEntry(entry);
      }
    }
    return result;
  } catch {
    return {};
  }
}

function saveLocalWatchMap(watchMapObj = state.watchMap) {
  try {
    localStorage.setItem(LOCAL_WATCH_STORAGE_KEY, JSON.stringify(watchMapObj || {}));
  } catch {
    // localStorage利用不可時は無視
  }
}

function saveLocalWatchEntry(imdbId, entry) {
  const localMap = loadLocalWatchMap();
  localMap[imdbId] = normalizeWatchEntry(entry);
  saveLocalWatchMap(localMap);
}

function loadImpressionTagsCache() {
  try {
    return JSON.parse(localStorage.getItem(IMPRESSION_TAGS_CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveImpressionTagsCache(imdbId, tags) {
  try {
    const cache = loadImpressionTagsCache();
    const cleaned = Array.isArray(tags) ? tags.filter(Boolean) : [];
    if (cleaned.length > 0) {
      cache[imdbId] = cleaned;
    } else {
      delete cache[imdbId];
    }
    localStorage.setItem(IMPRESSION_TAGS_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // localStorage利用不可時は無視
  }
}

function loadWatchedAtCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(WATCHED_AT_CACHE_KEY) || "{}");
    const result = {};
    for (const [id, dtStr] of Object.entries(raw || {})) {
      if (dtStr === "__CLEARED__") {
        result[id] = "__CLEARED__";
        continue;
      }
      const norm = normalizeWatchedAt(dtStr);
      if (norm) result[id] = norm;
    }
    return result;
  } catch {
    return {};
  }
}

function saveWatchedAtCacheEntry(imdbId, watchedAt, { explicitClear = false } = {}) {
  try {
    const cache = loadWatchedAtCache();
    const norm = normalizeWatchedAt(watchedAt);
    if (norm) {
      cache[imdbId] = norm;
    } else if (explicitClear) {
      delete cache[imdbId];
    } else {
      delete cache[imdbId];
    }
    localStorage.setItem(WATCHED_AT_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore
  }
}

function normalizePersonalRank(val) {
  if (val == null || val === "") return null;
  const num = Number(val);
  if (!Number.isInteger(num) || num <= 0) return null;
  return num;
}

function loadPersonalRankCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(PERSONAL_RANK_CACHE_KEY) || "{}");
    const result = {};
    for (const [id, rank] of Object.entries(raw || {})) {
      const norm = normalizePersonalRank(rank);
      if (norm != null) result[id] = norm;
    }
    return result;
  } catch {
    return {};
  }
}

function savePersonalRankCacheEntry(imdbId, rank) {
  try {
    const cache = loadPersonalRankCache();
    const norm = normalizePersonalRank(rank);
    if (norm != null) {
      cache[imdbId] = norm;
    } else {
      delete cache[imdbId];
    }
    localStorage.setItem(PERSONAL_RANK_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // localStorage利用不可時は無視
  }
}

function syncPersonalRankCacheFromWatchMap(watchMapObj = state.watchMap) {
  try {
    const cache = {};
    for (const [id, entry] of Object.entries(watchMapObj || {})) {
      const norm = normalizePersonalRank(entry?.personal_rank);
      if (norm != null) {
        cache[id] = norm;
      }
    }
    localStorage.setItem(PERSONAL_RANK_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore
  }
}

function syncLocalStorageBackupsForWatchMap(watchMapObj = state.watchMap) {
  syncPersonalRankCacheFromWatchMap(watchMapObj);
  try {
    const watchedAtCache = {};
    for (const [id, entry] of Object.entries(watchMapObj || {})) {
      const norm = normalizeWatchedAt(entry?.watched_at);
      if (norm) watchedAtCache[id] = norm;
    }
    localStorage.setItem(WATCHED_AT_CACHE_KEY, JSON.stringify(watchedAtCache));
  } catch {
    // ignore
  }
}

function normalizeWatchEntry(row) {
  if (!row) {
    return {
      status: "unwatched",
      my_rating: null,
      personal_rank: null,
      watched_at: null,
      impression_tags: [],
      memo: "",
      updated_at: null,
    };
  }
  return {
    ...row,
    status: row.status || "unwatched",
    my_rating: row.my_rating != null ? Number(row.my_rating) : null,
    personal_rank: normalizePersonalRank(row.personal_rank),
    watched_at: normalizeWatchedAt(row.watched_at),
    impression_tags: Array.isArray(row.impression_tags) ? row.impression_tags.filter(Boolean) : [],
    memo: row.memo || "",
    updated_at: row.updated_at || null,
  };
}

function isMeaningfulWatchEntry(entry) {
  if (!entry) return false;
  return (
    (entry.status && entry.status !== "unwatched") ||
    entry.my_rating != null ||
    normalizePersonalRank(entry.personal_rank) != null ||
    normalizeWatchedAt(entry.watched_at) != null ||
    (Array.isArray(entry.impression_tags) && entry.impression_tags.length > 0) ||
    Boolean(entry.memo && String(entry.memo).trim())
  );
}

function applyCachedFieldsToEntry(imdbId, entry, { tagsCache, rankCache, watchedAtCache, allowWatchedAtFallback = true }) {
  const norm = normalizeWatchEntry(entry);
  if (norm.impression_tags.length === 0 && Array.isArray(tagsCache[imdbId])) {
    norm.impression_tags = tagsCache[imdbId];
  }
  if (norm.personal_rank == null && rankCache[imdbId] != null) {
    norm.personal_rank = rankCache[imdbId];
  }
  if (allowWatchedAtFallback && norm.watched_at == null && watchedAtCache[imdbId] && watchedAtCache[imdbId] !== "__CLEARED__") {
    norm.watched_at = watchedAtCache[imdbId];
  }
  return norm;
}

function activateDemoMode(customMessageHtml = null) {
  state.isDemo = true;
  state.user = null;
  state.profiles = [];
  state.activeProfileUserId = null;
  state.watchMapByUser = {};
  state.movies = DEMO_MOVIES;
  const rawMap = loadLocalWatchMap();
  const tagsCache = loadImpressionTagsCache();
  const rankCache = loadPersonalRankCache();
  const watchedAtCache = loadWatchedAtCache();
  state.watchMap = {};
  for (const [id, entry] of Object.entries(rawMap)) {
    state.watchMap[id] = applyCachedFieldsToEntry(id, entry, { tagsCache, rankCache, watchedAtCache });
  }
  for (const [id, rank] of Object.entries(rankCache)) {
    if (!state.watchMap[id]) {
      state.watchMap[id] = normalizeWatchEntry({
        status: "watched",
        personal_rank: rank,
        watched_at: watchedAtCache[id] || null,
        impression_tags: Array.isArray(tagsCache[id]) ? tagsCache[id] : [],
      });
    }
  }
  const banner = document.getElementById("demo-banner");
  if (customMessageHtml) {
    banner.innerHTML = `<span>${customMessageHtml}</span>`;
  }
  banner.classList.remove("hidden");
}

async function loadTasteProfile() {
  try {
    const resp = await fetch(`./taste_profile.json?v=${Date.now()}`, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const parsed = await resp.json();
    state.fallbackTasteProfile = {
      ...DEFAULT_TASTE_PROFILE,
      ...(parsed && typeof parsed === "object" ? parsed : {}),
    };
  } catch {
    state.fallbackTasteProfile = { ...DEFAULT_TASTE_PROFILE };
  }
  state.tasteProfile = { ...state.fallbackTasteProfile };
}

async function loadCountryMap() {
  try {
    const resp = await fetch(`./country_map.json?v=${Date.now()}`, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const parsed = await resp.json();
    state.countryMap = parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    state.countryMap = {};
  }
}

function getMovieCountryString(movie) {
  if (!movie) return "";
  const direct = String(movie.country || "").trim();
  if (direct && direct.toLowerCase() !== "n/a") return direct;
  const fromMap = String(state.countryMap?.[movie.imdb_id] || "").trim();
  if (fromMap && fromMap.toLowerCase() !== "n/a") return fromMap;
  return "";
}

function isIndianMovieClient(movie) {
  const countryStr = getMovieCountryString(movie).toLowerCase();
  if (countryStr) {
    const parts = countryStr.split(",").map((s) => s.trim());
    if (parts.some((p) => p === "india" || p.includes("india"))) {
      return true;
    }
  }
  const lang = String(movie?.original_language || "").trim().toLowerCase().split(",")[0].trim();
  return ["hi", "ta", "te", "ml", "kn", "bn", "pa", "mr", "gu", "hindi", "tamil", "telugu", "malayalam", "kannada", "bengali", "punjabi", "marathi"].includes(lang);
}

const ENGLISH_SPHERE_COUNTRIES = [
  "united states",
  "usa",
  "united kingdom",
  "uk",
  "canada",
  "australia",
  "new zealand",
  "ireland",
];

const EUROPEAN_COUNTRIES = [
  "france",
  "germany",
  "italy",
  "spain",
  "sweden",
  "denmark",
  "norway",
  "belgium",
  "austria",
  "poland",
  "netherlands",
  "switzerland",
  "finland",
  "portugal",
  "czech",
  "hungary",
  "greece",
  "romania",
  "russia",
  "iceland",
  "ukraine",
];

const EUROPEAN_LANGS = new Set(["fr", "de", "it", "es", "sv", "da", "no", "nl", "pl", "fi", "pt", "ru", "hu", "cs", "el", "ro", "is", "uk"]);

function getMovieCountryCategory(movie) {
  const countryStr = getMovieCountryString(movie).toLowerCase();
  const lang = String(movie?.original_language || "").trim().toLowerCase().split(",")[0].trim();

  if (countryStr) {
    const parts = countryStr.split(",").map((s) => s.trim());
    if (parts.some((p) => p === "japan" || p.includes("japan"))) return "jp";
    if (parts.some((p) => p.includes("south korea") || p === "korea")) return "kr";
    if (parts.some((p) => ENGLISH_SPHERE_COUNTRIES.some((ec) => p === ec || p.includes(ec)))) {
      return "english_sphere";
    }
    if (parts.some((p) => EUROPEAN_COUNTRIES.some((ec) => p === ec || p.includes(ec)))) {
      return "eu";
    }
    return "other";
  }

  // country 未設定時は original_language でフォールバック判定
  if (lang === "ja" || lang === "japanese") return "jp";
  if (lang === "ko" || lang === "korean") return "kr";
  if (lang === "en" || lang === "english") return "english_sphere";
  if (EUROPEAN_LANGS.has(lang)) return "eu";
  return "other";
}

function matchesCountryFilter(movie, filterValue) {
  if (!filterValue) return true;
  const countryStr = getMovieCountryString(movie).toLowerCase();
  const lang = String(movie?.original_language || "").trim().toLowerCase().split(",")[0].trim();

  if (filterValue === "english_sphere") {
    if (countryStr) {
      return ENGLISH_SPHERE_COUNTRIES.some((c) => countryStr.includes(c));
    }
    return lang === "en" || lang === "english";
  }
  if (filterValue === "jp") {
    if (countryStr) return countryStr.includes("japan");
    return lang === "ja" || lang === "japanese";
  }
  if (filterValue === "kr") {
    if (countryStr) return countryStr.includes("korea");
    return lang === "ko" || lang === "korean";
  }
  if (filterValue === "eu") {
    if (countryStr) {
      return EUROPEAN_COUNTRIES.some((c) => countryStr.includes(c));
    }
    return EUROPEAN_LANGS.has(lang);
  }
  if (filterValue === "other") {
    return (
      !matchesCountryFilter(movie, "english_sphere") &&
      !matchesCountryFilter(movie, "jp") &&
      !matchesCountryFilter(movie, "kr") &&
      !matchesCountryFilter(movie, "eu")
    );
  }
  return true;
}

function isWithinDays(isoStr, days = 14) {
  if (!isoStr) return false;
  const ts = Date.parse(isoStr);
  if (Number.isNaN(ts)) return false;
  const diffMs = Date.now() - ts;
  return diffMs >= -86400000 && diffMs < days * 86400000;
}

function getEligibleNewlyFlatrateItems() {
  const userSignals = buildUserPreferenceSignals();
  const items = [];
  for (const m of state.movies) {
    const newProvs = normalizeProviderList(m.newly_flatrate_providers);
    if (newProvs.length === 0 || !isWithinDays(m.newly_flatrate_at, 14)) continue;
    const w = state.watchMap[m.imdb_id];
    const status = w?.status || "unwatched";
    if (status === "watched") continue;
    const matchScore = computeMatchScore(m, state.tasteProfile, userSignals);
    if (status === "watchlist" || (status === "unwatched" && matchScore >= 80)) {
      items.push({ movie: m, providers: newProvs, matchScore, isWatchlist: status === "watchlist" });
    }
  }
  items.sort((a, b) => Number(b.isWatchlist) - Number(a.isWatchlist) || b.matchScore - a.matchScore);
  return items;
}

function renderMonthlyTop5Strip() {
  const strip = document.getElementById("monthly-top5-strip");
  if (!strip) return;

  const userSignals = buildUserPreferenceSignals();
  const matchScoreMap = new Map();
  for (const m of state.movies) {
    matchScoreMap.set(
      m.imdb_id,
      m._matchScore != null ? m._matchScore : computeMatchScore(m, state.tasteProfile, userSignals)
    );
  }

  const top5 =
    typeof V7.selectMonthlyFlatrateTop5 === "function"
      ? V7.selectMonthlyFlatrateTop5(state.movies, {
          watchMap: state.watchMap,
          mySubscriptions: state.mySubscriptions,
          tasteProfile: state.tasteProfile,
          userSignals,
          matchScoreMap,
          newlyDays: 30,
          newlyBoost: 8,
          limit: 5,
        })
      : [];

  const newlyEligible = getEligibleNewlyFlatrateItems();
  if (top5.length === 0 && newlyEligible.length === 0) {
    strip.classList.add("hidden");
    strip.innerHTML = "";
    return;
  }

  const defaultExpanded = typeof window !== "undefined" ? window.innerWidth > 640 : false;
  const isExpanded = state.isMonthlyTop5Expanded != null ? Boolean(state.isMonthlyTop5Expanded) : defaultExpanded;
  const newlyInTop5Count = top5.filter((item) => item.isNewlyFlatrate).length;
  const scopeLabel = state.mySubscriptions.length > 0 ? "マイサブスク" : "見放題全体";

  const cardsHtml = top5
    .map((item) => {
      const m = item.movie;
      const displayTitle = getDisplayTitle(m);
      const provText = item.providers[0] || "見放題";
      return `
        <button type="button" class="monthly-top5-card" data-monthly-open="${escapeHtml(m.imdb_id)}" title="${escapeHtml(displayTitle)} (${m.release_year})">
          <div class="monthly-top5-poster-wrap">
            ${renderPosterImageOrFallback(m, { variant: "thumb", loading: "eager" })}
            ${item.isNewlyFlatrate ? `<span class="monthly-card-new-badge">🆕</span>` : ""}
            <span class="monthly-card-match">${item.matchScore}%</span>
          </div>
          <div class="monthly-top5-title">${escapeHtml(displayTitle)}</div>
          <div class="monthly-top5-prov">${escapeHtml(provText)}</div>
        </button>
      `;
    })
    .join("");

  strip.classList.remove("hidden");
  strip.classList.toggle("is-collapsed", !isExpanded);
  strip.innerHTML = `
    <div class="monthly-top5-bar">
      <button type="button" class="monthly-top5-toggle" data-monthly-toggle="true" aria-expanded="${isExpanded}">
        <span class="monthly-top5-label">📺 今月の見放題TOP5</span>
        <span class="monthly-scope-pill">${escapeHtml(scopeLabel)}</span>
        ${newlyInTop5Count > 0 ? `<span class="monthly-newly-pill">🆕 ${newlyInTop5Count}</span>` : ""}
        <span class="monthly-chevron" aria-hidden="true">${isExpanded ? "▾" : "▸"}</span>
      </button>
      ${
        newlyEligible.length > 0
          ? `<button type="button" class="monthly-filter-newly-btn ${state.newlyFlatrateFilterActive ? "is-filtering" : ""}" data-newly-action="filter">${state.newlyFlatrateFilterActive ? "新着解除" : `🆕 新着(${newlyEligible.length})`}</button>`
          : ""
      }
    </div>
    <div class="monthly-top5-body ${isExpanded ? "" : "hidden"}">
      <div class="monthly-top5-scroll">${cardsHtml}</div>
    </div>
  `;
  if (isExpanded) {
    attachPosterErrorHandlers(strip);
  }
}

function renderNewlyFlatrateBanner() {
  renderMonthlyTop5Strip();
}

function inferAwardsBonus(movie) {
  if (movie.awards_bonus != null && !Number.isNaN(Number(movie.awards_bonus))) {
    return Math.max(0, Math.min(10, Number(movie.awards_bonus)));
  }
  const txt = String(movie.awards_text || "").toLowerCase();
  if (!txt || txt === "n/a") return 0;
  if (/won\s+\d+\s+oscar/.test(txt) || txt.includes("palme d'or") || txt.includes("golden lion") || txt.includes("golden bear")) {
    return 10;
  }
  if (/nominated\s+for\s+\d+\s+oscar/.test(txt) || /won\s+\d+\s+(bafta|golden globe)/.test(txt)) {
    return 5;
  }
  const winsMatch = txt.match(/(\d+)\s+win/);
  const wins = winsMatch ? Number(winsMatch[1]) : 0;
  if (wins >= 15) return 4;
  if (wins >= 5) return 2.5;
  if (wins >= 1) return 1;
  return 0;
}

function buildUserPreferenceSignals() {
  const movieMap = new Map(state.movies.map((m) => [m.imdb_id, m]));
  const genreAcc = {};
  const directorAcc = {};
  const decadeAcc = {};
  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let watchedCount = 0;
  let watchlistCount = 0;
  let ratedCount = 0;
  let ratingSum = 0;

  for (const [imdbId, w] of Object.entries(state.watchMap)) {
    if (!w) continue;
    if (w.status === "watched" || w.my_rating != null) {
      watchedCount += 1;
    } else if (w.status === "watchlist") {
      watchlistCount += 1;
    }
    if (w.my_rating == null) continue;
    const movie = movieMap.get(imdbId);
    if (!movie) continue;

    const rating = Number(w.my_rating);
    if (Number.isNaN(rating) || rating < 1 || rating > 5) continue;

    ratedCount += 1;
    ratingSum += rating;
    ratingCounts[Math.round(rating)] = (ratingCounts[Math.round(rating)] || 0) + 1;

    // ユーザーの平均との差または★3.5基準で好悪を学習（例: ★5=+1.5, ★4=+0.5, ★2=-1.5）
    const delta = rating - 3.5;

    for (const g of movie.genres || []) {
      if (!genreAcc[g]) genreAcc[g] = { sum: 0, count: 0, deltaSum: 0 };
      genreAcc[g].sum += rating;
      genreAcc[g].count += 1;
      genreAcc[g].deltaSum += delta;
    }

    if (movie.director) {
      for (const d of String(movie.director).split(",").map((s) => s.trim()).filter(Boolean)) {
        const key = d.toLowerCase();
        if (!directorAcc[key]) directorAcc[key] = { name: d, sum: 0, count: 0, deltaSum: 0 };
        directorAcc[key].sum += rating;
        directorAcc[key].count += 1;
        directorAcc[key].deltaSum += delta;
      }
    }

    if (movie.release_year) {
      const decade = Math.floor(Number(movie.release_year) / 10) * 10;
      if (!decadeAcc[decade]) decadeAcc[decade] = { sum: 0, count: 0, deltaSum: 0 };
      decadeAcc[decade].sum += rating;
      decadeAcc[decade].count += 1;
      decadeAcc[decade].deltaSum += delta;
    }
  }

  const avgRating = ratedCount > 0 ? ratingSum / ratedCount : null;
  const genreScores = {};
  const genreStats = [];
  for (const [genre, st] of Object.entries(genreAcc)) {
    genreScores[genre] = st.deltaSum;
    genreStats.push({
      genre,
      count: st.count,
      avg: st.sum / st.count,
      deltaSum: st.deltaSum,
    });
  }

  const directorScores = {};
  const directorStats = [];
  for (const [key, st] of Object.entries(directorAcc)) {
    directorScores[key] = st.deltaSum;
    directorStats.push({
      key,
      name: st.name,
      count: st.count,
      avg: st.sum / st.count,
      deltaSum: st.deltaSum,
    });
  }

  const decadeScores = {};
  for (const [dec, st] of Object.entries(decadeAcc)) {
    decadeScores[dec] = st.deltaSum;
  }

  return {
    watchedCount,
    watchlistCount,
    ratedCount,
    avgRating,
    ratingCounts,
    genreScores,
    directorScores,
    decadeScores,
    genreStats,
    directorStats,
  };
}

function computeMatchScore(movie, tasteProfile = state.tasteProfile, userSignals = null) {
  if (typeof V7.computeMatchScore === "function") {
    return V7.computeMatchScore(movie, tasteProfile || DEFAULT_TASTE_PROFILE, userSignals);
  }
  const profile = tasteProfile || DEFAULT_TASTE_PROFILE;
  const cw = Number(profile.critics_weight ?? 0.4);
  const aw = Number(profile.audience_weight ?? 0.5);
  const ww = Number(profile.awards_weight ?? 0.1);
  const totalWeight = cw + aw + ww;
  const normCw = totalWeight > 0 ? cw / totalWeight : 0.4;
  const normAw = totalWeight > 0 ? aw / totalWeight : 0.5;
  const normWw = totalWeight > 0 ? ww / totalWeight : 0.1;

  const audience100 = movie.imdb_rating != null ? Number(movie.imdb_rating) * 10 : Number(movie.composite_score || 70);
  const criticValues = [movie.metascore, movie.rt_score]
    .filter((v) => v != null && !Number.isNaN(Number(v)))
    .map(Number);
  const critic100 = criticValues.length > 0 ? criticValues.reduce((a, b) => a + b, 0) / criticValues.length : audience100 * 0.92;
  const awards100 = inferAwardsBonus(movie) * 10; // 0〜100スケールに正規化

  let baseScore = critic100 * normCw + audience100 * normAw + awards100 * normWw;

  // 批評家スコアも少なく投票数も少ないローカル作品はマッチ度でも補正
  if (criticValues.length === 0 && movie.imdb_votes != null && Number(movie.imdb_votes) < 80000) {
    baseScore *= 0.85;
  }

  // ジャンル重み: 複数ジャンルで加算が過飽和しないよう sqrt(一致数) で正規化し上限[-10, +9]に調整
  const genreWeights = profile.genre_weights && typeof profile.genre_weights === "object" ? profile.genre_weights : {};
  const genreWeightVals = Object.values(genreWeights)
    .map(Number)
    .filter((v) => Number.isFinite(v));
  const isLegacyMultiplierFormat =
    profile.genre_weight_format === "multiplier" ||
    (profile.genre_weight_format !== "additive" &&
      genreWeightVals.length > 0 &&
      genreWeightVals.every((v) => v >= 0.5 && v <= 2.0) &&
      !genreWeightVals.some((v) => v <= 0));
  const movieGenres = Array.isArray(movie.genres) ? movie.genres : [];
  const matchedGenreVals = [];
  for (const g of movieGenres) {
    if (genreWeights[g] != null && !Number.isNaN(Number(genreWeights[g]))) {
      const val = Number(genreWeights[g]);
      if (isLegacyMultiplierFormat) {
        matchedGenreVals.push((val - 1.0) * 15);
      } else {
        matchedGenreVals.push(val);
      }
    }
  }
  const genreAdjustment =
    matchedGenreVals.length > 0
      ? matchedGenreVals.reduce((a, b) => a + b, 0) / Math.sqrt(matchedGenreVals.length)
      : 0;
  let score = baseScore * 0.92 + Math.max(-10, Math.min(9, genreAdjustment));

  // 日本アニメ別加点
  const hasAnimation = movieGenres.some((g) => String(g).trim().toLowerCase() === "animation");
  const origLang = String(movie.original_language || "").trim().toLowerCase();
  if (hasAnimation && origLang === "ja") {
    const jpAnimeBonus = profile.jp_anime_bonus != null ? Number(profile.jp_anime_bonus) : 2.0;
    if (!Number.isNaN(jpAnimeBonus)) {
      score += jpAnimeBonus;
    }
  }

  // お気に入り監督一致ボーナス
  const favDirectors = Array.isArray(profile.favorite_directors)
    ? profile.favorite_directors.map((d) => String(d).trim().toLowerCase()).filter(Boolean)
    : [];
  const movieDirectorLower = String(movie.director || "").toLowerCase();
  if (movieDirectorLower && favDirectors.some((d) => movieDirectorLower.includes(d))) {
    score += 5.5;
  }

  // 苦手監督減点
  const avoidDirectors = Array.isArray(profile.avoid_directors)
    ? profile.avoid_directors.map((d) => String(d).trim().toLowerCase()).filter(Boolean)
    : [];
  if (movieDirectorLower && avoidDirectors.some((d) => movieDirectorLower.includes(d))) {
    const avoidPenalty = profile.avoid_director_penalty != null ? Number(profile.avoid_director_penalty) : -8.0;
    if (!Number.isNaN(avoidPenalty)) {
      score += avoidPenalty;
    }
  }

  // 好みの年代一致ボーナス
  const prefDecades = Array.isArray(profile.preferred_decades) ? profile.preferred_decades : [];
  if (movie.release_year && prefDecades.length > 0) {
    const movieDecadeStart = Math.floor(Number(movie.release_year) / 10) * 10;
    const movieDecadeStr = `${movieDecadeStart}s`;
    const matchedDecade = prefDecades.some((d) => {
      const s = String(d).trim();
      return s === movieDecadeStr || s === String(movieDecadeStart);
    });
    if (matchedDecade) {
      score += 3.0;
    }
  }

  // 上映時間の好み
  if (profile.max_preferred_runtime != null && movie.runtime_minutes != null) {
    const maxRt = Number(profile.max_preferred_runtime);
    const rt = Number(movie.runtime_minutes);
    if (!Number.isNaN(maxRt) && maxRt > 0) {
      if (rt <= maxRt) {
        score += 1.5;
      } else {
        const excess = rt - maxRt;
        score -= Math.min(8, Math.ceil(excess / 10) * 2);
      }
    }
  }

  // ユーザーがリアルタイムに付けた★評価履歴からも件数でベイズ縮小した平均偏差を加算（累積による99%飽和を防止）
  if (userSignals && userSignals.ratedCount > 0) {
    let personalDelta = 0;
    const genreCountMap = new Map((userSignals.genreStats || []).map((gs) => [gs.genre, gs]));
    const gDeltas = [];
    for (const g of movieGenres) {
      const st = genreCountMap.get(g);
      if (st) {
        gDeltas.push(st.deltaSum / (st.count + 3));
      }
    }
    if (gDeltas.length > 0) {
      const gAvg = gDeltas.reduce((a, b) => a + b, 0) / gDeltas.length;
      personalDelta += Math.max(-3.0, Math.min(3.0, gAvg * 3.0));
    }
    if (movie.director) {
      const dirCountMap = new Map((userSignals.directorStats || []).map((ds) => [ds.key, ds]));
      for (const d of String(movie.director).split(",").map((s) => s.trim().toLowerCase())) {
        const st = dirCountMap.get(d);
        if (st) {
          personalDelta += Math.max(-4.0, Math.min(4.0, (st.deltaSum / (st.count + 2)) * 4.5));
        }
      }
    }
    if (movie.release_year && userSignals.decadeScores) {
      const decKey = String(Math.floor(Number(movie.release_year) / 10) * 10);
      if (userSignals.decadeScores[decKey]) {
        const shrunk = userSignals.decadeScores[decKey] / 12;
        personalDelta += Math.max(-1.5, Math.min(1.5, shrunk * 1.5));
      }
    }
    score += Math.max(-6.0, Math.min(6.0, personalDelta));
  }

  // 上位域（91%超）をソフト圧縮して99%への張り付きを防ぐ
  if (score > 91) {
    score = 91 + (score - 91) * 0.55;
  }

  return Math.round(Math.max(0, Math.min(99, score)));
}

function buildRecommendationReason(movie, userSignals) {
  const reasons = [];
  const favDirectors = Array.isArray(state.tasteProfile?.favorite_directors)
    ? state.tasteProfile.favorite_directors.map((d) => String(d).toLowerCase())
    : [];
  const dirLower = String(movie.director || "").toLowerCase();
  if (dirLower && favDirectors.some((d) => dirLower.includes(d))) {
    reasons.push(`監督一致 (${movie.director})`);
  } else if (movie.director && userSignals?.directorScores) {
    const matchedDir = String(movie.director)
      .split(",")
      .map((s) => s.trim())
      .find((d) => (userSignals.directorScores[d.toLowerCase()] || 0) > 0);
    if (matchedDir) reasons.push(`高評価監督 (${matchedDir})`);
  }

  const genreWeights = state.tasteProfile?.genre_weights || {};
  const strongGenres = (movie.genres || []).filter((g) => Number(genreWeights[g] || 0) >= 6);
  if (strongGenres.length > 0) {
    reasons.push(`${strongGenres.slice(0, 2).join("×")}好きに直撃`);
  }

  if (movie.metascore != null && movie.rt_score != null && movie.metascore >= 80 && movie.rt_score >= 90) {
    reasons.push(`批評家絶賛 (Meta ${movie.metascore} / RT ${movie.rt_score}%)`);
  } else if (Number(movie.composite_score || 0) >= 82) {
    reasons.push(`高スコア (${Number(movie.composite_score).toFixed(1)}点)`);
  }

  return reasons.slice(0, 2).join(" ・ ") || "総合評価と好みプロファイルが高一致";
}

function setTastePanelOpen(open) {
  state.isTastePanelOpen = Boolean(open);
  const panel = document.getElementById("taste-guide-panel");
  const toggleBtn = document.getElementById("toggle-taste-panel-btn");
  if (panel) {
    panel.classList.toggle("hidden", !state.isTastePanelOpen);
  }
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", String(state.isTastePanelOpen));
    toggleBtn.classList.toggle("active", state.isTastePanelOpen);
  }
  try {
    localStorage.setItem(TASTE_PANEL_OPEN_KEY, state.isTastePanelOpen ? "1" : "0");
  } catch {
    // ignore
  }
}

function saveFilterPrefs() {
  const providerEl = document.getElementById("filter-provider");
  const flatrateEl = document.getElementById("filter-flatrate-only");
  const countryEl = document.getElementById("filter-country");
  const excludeIndiaEl = document.getElementById("filter-exclude-india");
  if (!providerEl || !flatrateEl) return;
  try {
    localStorage.setItem(
      FILTER_PREFS_STORAGE_KEY,
      JSON.stringify({
        provider: providerEl.value || "all",
        flatrateOnly: Boolean(flatrateEl.checked),
        country: countryEl ? countryEl.value || "" : "",
        excludeIndia: Boolean(excludeIndiaEl?.checked),
      })
    );
  } catch {
    // ignore
  }
}

function restoreFilterPrefs() {
  const providerEl = document.getElementById("filter-provider");
  const flatrateEl = document.getElementById("filter-flatrate-only");
  const countryEl = document.getElementById("filter-country");
  const excludeIndiaEl = document.getElementById("filter-exclude-india");
  if (!providerEl || !flatrateEl) return;
  try {
    const raw = localStorage.getItem(FILTER_PREFS_STORAGE_KEY);
    if (!raw) return;
    const prefs = JSON.parse(raw);
    if (prefs && typeof prefs === "object") {
      if (typeof prefs.provider === "string") {
        const hasOption = [...providerEl.options].some((o) => o.value === prefs.provider);
        if (hasOption) providerEl.value = prefs.provider;
      }
      if (typeof prefs.flatrateOnly === "boolean") {
        flatrateEl.checked = prefs.flatrateOnly;
      }
      if (countryEl && typeof prefs.country === "string") {
        const hasCountry = [...countryEl.options].some((o) => o.value === prefs.country);
        if (hasCountry) countryEl.value = prefs.country;
      }
      if (excludeIndiaEl && typeof prefs.excludeIndia === "boolean") {
        excludeIndiaEl.checked = prefs.excludeIndia;
      }
    }
  } catch {
    // ignore
  }
}

function clearFilterPrefs() {
  try {
    localStorage.removeItem(FILTER_PREFS_STORAGE_KEY);
  } catch {
    // ignore
  }
}

function setViewMode(mode, { persist = true, rerender = false } = {}) {
  state.viewMode = mode === "list" ? "list" : "card";
  const cardBtn = document.getElementById("view-mode-card");
  const listBtn = document.getElementById("view-mode-list");
  if (cardBtn) {
    const active = state.viewMode === "card";
    cardBtn.classList.toggle("active", active);
    cardBtn.setAttribute("aria-pressed", String(active));
  }
  if (listBtn) {
    const active = state.viewMode === "list";
    listBtn.classList.toggle("active", active);
    listBtn.setAttribute("aria-pressed", String(active));
  }
  const grid = document.getElementById("movies-grid");
  if (grid) {
    grid.classList.toggle("is-list-mode", state.viewMode === "list");
  }
  if (persist) {
    try {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, state.viewMode);
    } catch {
      // ignore
    }
  }
  if (rerender) {
    renderMovies();
  }
}

function setMobileFiltersOpen(open) {
  state.isMobileFiltersOpen = Boolean(open);
  const collapsible = document.getElementById("filters-collapsible");
  const btn = document.getElementById("toggle-filters-btn");
  if (collapsible) {
    collapsible.classList.toggle("is-open", state.isMobileFiltersOpen);
  }
  if (btn) {
    btn.setAttribute("aria-expanded", String(state.isMobileFiltersOpen));
    btn.classList.toggle("active", state.isMobileFiltersOpen);
  }
}

function loadMySubscriptions() {
  try {
    const raw = localStorage.getItem(MY_SUBSCRIPTIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const allowed = new Set(SUBSCRIPTION_PROVIDERS.map((p) => p.value));
    return [...new Set(parsed.map((v) => String(v || "").trim()).filter((v) => allowed.has(v)))];
  } catch {
    return [];
  }
}

function saveMySubscriptions(list) {
  const allowed = new Set(SUBSCRIPTION_PROVIDERS.map((p) => p.value));
  const clean = [...new Set((list || []).map((v) => String(v || "").trim()).filter((v) => allowed.has(v)))];
  state.mySubscriptions = clean;
  try {
    localStorage.setItem(MY_SUBSCRIPTIONS_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // ignore
  }
  updateMySubscriptionsUI();
  return clean;
}

function updateMySubscriptionsUI() {
  const count = state.mySubscriptions.length;
  const btn = document.getElementById("my-subs-btn");
  if (btn) {
    btn.innerHTML = count > 0
      ? `<span class="btn-label-full">📺 マイサブスク (${count})</span><span class="btn-label-short">📺<small class="subs-mini-cnt">${count}</small></span>`
      : `<span class="btn-label-full">📺 マイサブスク</span><span class="btn-label-short">📺</span>`;
    btn.classList.toggle("has-subs", count > 0);
    btn.setAttribute("aria-pressed", String(count > 0));
  }
  const opt = document.querySelector('#filter-provider option[value="__my_subs__"]');
  if (opt) {
    opt.textContent = count > 0 ? `📺 マイサブスク (${count})` : "📺 マイサブスク";
  }
}

function openSubscriptionsModal() {
  const listEl = document.getElementById("subs-checkbox-list");
  if (!listEl) return;
  const selectedSet = new Set(state.mySubscriptions);
  listEl.innerHTML = SUBSCRIPTION_PROVIDERS.map((prov) => {
    const checked = selectedSet.has(prov.value);
    return `
      <label class="subs-option-item ${checked ? "is-checked" : ""}">
        <input type="checkbox" value="${escapeHtml(prov.value)}" ${checked ? "checked" : ""} />
        <span class="subs-option-name">${escapeHtml(prov.label)}</span>
      </label>
    `;
  }).join("");

  listEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.closest(".subs-option-item")?.classList.toggle("is-checked", cb.checked);
    });
  });

  const modal = document.getElementById("subscriptions-modal");
  if (modal && !modal.open) {
    modal.showModal();
  }
}

function setVibePanelOpen(open) {
  state.isVibePanelOpen = Boolean(open);
  const panel = document.getElementById("vibe-sliders-panel");
  const btn = document.getElementById("toggle-vibe-panel-btn");
  if (panel) panel.classList.toggle("hidden", !state.isVibePanelOpen);
  if (btn) {
    btn.classList.toggle("active", state.isVibePanelOpen);
    btn.setAttribute("aria-expanded", String(state.isVibePanelOpen));
  }
}

function isVibeFilterCurrentlyActive() {
  return V7.isVibeFilterActive
    ? V7.isVibeFilterActive(state.vibeFilter)
    : state.vibeFilter.paceMin > 1 ||
        state.vibeFilter.mindMin > 1 ||
        state.vibeFilter.immersionMin > 1 ||
        state.vibeFilter.heavinessMax < 5 ||
        state.vibeFilter.familyOk;
}

function updateVibeSliderUI() {
  const f = state.vibeFilter;
  const paceEl = document.getElementById("vibe-pace");
  const mindEl = document.getElementById("vibe-mind");
  const immEl = document.getElementById("vibe-immersion");
  const heavyEl = document.getElementById("vibe-heaviness");
  const famEl = document.getElementById("vibe-family-ok");

  if (paceEl) paceEl.value = String(f.paceMin);
  if (mindEl) mindEl.value = String(f.mindMin);
  if (immEl) immEl.value = String(f.immersionMin);
  if (heavyEl) heavyEl.value = String(f.heavinessMax);
  if (famEl) famEl.checked = Boolean(f.familyOk);

  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText("vibe-pace-val", f.paceMin > 1 ? `★${f.paceMin}以上` : "指定なし (1+)");
  setText("vibe-mind-val", f.mindMin > 1 ? `★${f.mindMin}以上` : "指定なし (1+)");
  setText("vibe-immersion-val", f.immersionMin > 1 ? `★${f.immersionMin}以上` : "指定なし (1+)");
  setText("vibe-heaviness-val", f.heavinessMax < 5 ? `★${f.heavinessMax}以下` : "指定なし (5-)");
  setText("vibe-family-val", f.familyOk ? "ON (★4+)" : "OFF");

  const active = isVibeFilterCurrentlyActive();
  const btn = document.getElementById("toggle-vibe-panel-btn");
  const dot = document.getElementById("vibe-active-dot");
  const statusEl = document.getElementById("vibe-panel-status");
  if (btn) btn.classList.toggle("has-active-vibe", active);
  if (dot) dot.classList.toggle("hidden", !active);
  if (statusEl) {
    statusEl.textContent = active ? "絞り込み中（未解析作品は除外）" : "すべて表示（未設定）";
  }
}

function resetVibeFilter() {
  state.vibeFilter = {
    paceMin: 1,
    mindMin: 1,
    immersionMin: 1,
    heavinessMax: 5,
    familyOk: false,
  };
  updateVibeSliderUI();
}

function updateActiveFiltersBadge() {
  const badge = document.getElementById("active-filters-badge");
  if (!badge) return;
  let count = 0;
  if (document.getElementById("filter-decade")?.value !== "all") count += 1;
  if (document.getElementById("filter-year")?.value !== "all") count += 1;
  if (document.getElementById("filter-provider")?.value !== "all") count += 1;
  if (document.getElementById("filter-slot")?.value !== "all") count += 1;
  if (document.getElementById("filter-genre")?.value !== "all") count += 1;
  if (document.getElementById("filter-runtime")?.value) count += 1;
  if (document.getElementById("filter-watch")?.value !== "all") count += 1;
  if (document.getElementById("filter-country")?.value) count += 1;
  if (document.getElementById("filter-flatrate-only")?.checked) count += 1;
  if (document.getElementById("filter-exclude-india")?.checked) count += 1;
  if (document.getElementById("filter-sort")?.value !== "year_desc") count += 1;
  if (
    document.getElementById("filter-genre")?.value === "all" &&
    Array.isArray(state.presetGenres) &&
    state.presetGenres.length > 0
  ) {
    count += 1;
  }
  if (state.newlyFlatrateFilterActive) count += 1;
  if (state.activeDirector) count += 1;
  if (state.activeMoodTag) count += 1;
  if (isVibeFilterCurrentlyActive()) count += 1;

  badge.textContent = String(count);
  badge.classList.toggle("hidden", count === 0);
}

function switchTasteTab(tabName) {
  state.activeTasteTab = tabName === "guide" ? "guide" : "taste";
  document.querySelectorAll(".tg-tab[data-tg-tab]").forEach((btn) => {
    const isActive = btn.dataset.tgTab === state.activeTasteTab;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  const tasteBody = document.getElementById("tg-body-taste");
  const guideBody = document.getElementById("tg-body-guide");
  if (tasteBody) tasteBody.classList.toggle("hidden", state.activeTasteTab !== "taste");
  if (guideBody) guideBody.classList.toggle("hidden", state.activeTasteTab !== "guide");
}

function renderTasteAnalyticsDashboard() {
  const container = document.getElementById("taste-analytics-content");
  const summaryPill = document.getElementById("tg-summary-pill");
  if (!container) return;

  const signals = buildUserPreferenceSignals();
  const avgStr = signals.avgRating != null ? `★${signals.avgRating.toFixed(2)}` : "-";
  if (summaryPill) {
    summaryPill.textContent = `${signals.watchedCount}本視聴済み / 平均 ${avgStr} / 観たい ${signals.watchlistCount}本`;
  }

  // 好きなジャンルTOP5（評価件数ベース、同率時は平均★順）
  const topGenres = [...signals.genreStats]
    .filter((g) => g.count >= 2 && g.avg >= 3.6)
    .sort((a, b) => b.avg - a.avg || b.count - a.count)
    .slice(0, 5);

  // シビア・苦手傾向（平均3.0以下、またはtaste_profileでマイナス重み）
  const lowGenresFromHistory = [...signals.genreStats]
    .filter((g) => g.count >= 2 && g.avg <= 3.1)
    .sort((a, b) => a.avg - b.avg);

  const profileNegativeGenres = Object.entries(state.tasteProfile?.genre_weights || {})
    .filter(([, w]) => Number(w) < 0)
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map(([g]) => g);

  const topDirectors = [...signals.directorStats]
    .filter((d) => d.avg >= 4.0)
    .sort((a, b) => b.avg - a.avg || b.count - a.count)
    .slice(0, 6);

  // ★分布バー
  const maxStarCount = Math.max(1, ...Object.values(signals.ratingCounts));
  const starBarsHtml = [5, 4, 3, 2, 1]
    .map((star) => {
      const cnt = signals.ratingCounts[star] || 0;
      const pct = Math.round((cnt / maxStarCount) * 100);
      return `
        <div class="tg-dist-row">
          <span class="tg-dist-label">★${star}</span>
          <div class="tg-dist-track"><div class="tg-dist-fill tg-dist-star-${star}" style="width:${pct}%"></div></div>
          <span class="tg-dist-count">${cnt}</span>
        </div>
      `;
    })
    .join("");

  // 未視聴おすすめTOP5（パーソナル・レコメンド棚）
  const unwatchedScored = state.movies
    .filter((m) => {
      const w = state.watchMap[m.imdb_id];
      return !w || w.status === "unwatched";
    })
    .map((m) => ({
      movie: m,
      match: computeMatchScore(m, state.tasteProfile, signals),
      reason: buildRecommendationReason(m, signals),
    }))
    .sort((a, b) => b.match - a.match || (b.movie.composite_score || 0) - (a.movie.composite_score || 0))
    .slice(0, 5);

  const genreEmoji = {
    Thriller: "🔥",
    "Sci-Fi": "🚀",
    Horror: "👻",
    Action: "⚔️",
    Crime: "🕵️",
    Fantasy: "✨",
    Mystery: "🧩",
    Adventure: "🧭",
    Drama: "🎭",
    Comedy: "😄",
    Animation: "🎨",
    Music: "🎵",
  };

  const topGenresHtml =
    topGenres.length > 0
      ? topGenres
          .map(
            (g) =>
              `<button type="button" class="tg-chip tg-chip-good" data-filter-genre="${escapeHtml(g.genre)}" title="${escapeHtml(g.genre)}で絞り込む">${genreEmoji[g.genre] || "🎬"} ${escapeHtml(g.genre)} <strong>★${g.avg.toFixed(1)}</strong></button>`
          )
          .join("")
      : `<span class="tg-empty-hint">★評価を増やすと好きなジャンルが表示されます</span>`;

  const directorsHtml =
    topDirectors.length > 0
      ? topDirectors
          .map(
            (d) =>
              `<button type="button" class="tg-chip tg-chip-dir" data-director-dig="${escapeHtml(d.name)}" title="${escapeHtml(d.name)}の作品をディグる">🎬 ${escapeHtml(d.name)} ★${d.avg.toFixed(1)}</button>`
          )
          .join("")
      : (state.tasteProfile?.favorite_directors || [])
          .slice(0, 5)
          .map(
            (d) =>
              `<button type="button" class="tg-chip tg-chip-dir" data-director-dig="${escapeHtml(d)}" title="${escapeHtml(d)}の作品をディグる">🎬 ${escapeHtml(d)}</button>`
          )
          .join("");

  const cautiousList =
    lowGenresFromHistory.length > 0
      ? lowGenresFromHistory.slice(0, 3).map((g) => `${g.genre} (★${g.avg.toFixed(1)})`)
      : profileNegativeGenres.slice(0, 3);

  const cautiousHtml =
    cautiousList.length > 0
      ? cautiousList.map((label) => `<span class="tg-chip tg-chip-low">${escapeHtml(label)}</span>`).join("")
      : `<span class="tg-empty-hint">データ蓄積中</span>`;

  const recsHtml =
    unwatchedScored.length > 0
      ? unwatchedScored
          .map(({ movie: m, match, reason }, idx) => {
            const flatrate = normalizeProviderList(m.jp_providers?.flatrate).slice(0, 1);
            const displayTitle = getDisplayTitle(m);
            return `
              <button type="button" class="tg-rec-item" data-open-movie="${escapeHtml(m.imdb_id)}">
                <div class="tg-rec-rank">#${idx + 1}</div>
                <div class="tg-rec-thumb-wrap">
                  ${renderPosterImageOrFallback(m, { variant: "thumb" })}
                </div>
                <div class="tg-rec-main">
                  <div class="tg-rec-title-row">
                    <span class="tg-rec-title">${escapeHtml(displayTitle)}</span>
                    <span class="tg-rec-year">(${m.release_year})</span>
                  </div>
                  <div class="tg-rec-reason">${escapeHtml(reason)}</div>
                </div>
                <div class="tg-rec-right">
                  <span class="tg-rec-match">マッチ ${match}%</span>
                  ${flatrate.length > 0 ? `<span class="tg-rec-prov">${escapeHtml(flatrate[0])}</span>` : ""}
                </div>
              </button>
            `;
          })
          .join("")
      : `<p class="tg-empty-hint">未視聴の推薦作品を計算中...</p>`;

  const dna = typeof V7.computeMovieDnaProfile === "function"
    ? V7.computeMovieDnaProfile(state.movies, state.watchMap)
    : null;

  const dnaPreviewHtml = dna
    ? `
      <div class="tg-dna-box">
        <div class="tg-dna-head">
          <div>
            <div class="tg-box-title">🧬 あなたの映画DNAタイプ</div>
            <div class="tg-dna-type-name">${escapeHtml(dna.dnaType.badge)} ${escapeHtml(dna.dnaType.name)}</div>
            <p class="tg-dna-type-desc">${escapeHtml(dna.dnaType.desc)}</p>
          </div>
          <button id="open-dna-modal-taste-btn" type="button" class="btn btn-primary btn-sm">🧬 DNAカードを見る・保存</button>
        </div>
        <div class="tg-dna-preview-row">
          <canvas id="tg-dna-radar-canvas" width="230" height="200" class="tg-dna-radar-canvas" aria-label="映画DNA 5軸レーダーチャート"></canvas>
          <div class="tg-dna-axes-summary">
            <div class="tg-dna-axis-item"><span>テンポ</span><strong>${dna.vibeAverages.pace.toFixed(1)}</strong></div>
            <div class="tg-dna-axis-item"><span>頭脳</span><strong>${dna.vibeAverages.mind.toFixed(1)}</strong></div>
            <div class="tg-dna-axis-item"><span>没入</span><strong>${dna.vibeAverages.immersion.toFixed(1)}</strong></div>
            <div class="tg-dna-axis-item"><span>重さ</span><strong>${dna.vibeAverages.heaviness.toFixed(1)}</strong></div>
            <div class="tg-dna-axis-item"><span>家族</span><strong>${dna.vibeAverages.family.toFixed(1)}</strong></div>
          </div>
        </div>
      </div>
    `
    : "";

  const canEditTasteProfile = !state.isDemo && Boolean(state.user?.id) && !isCurrentViewReadOnly();
  const tasteEditorHtml = canEditTasteProfile
    ? `
      <div id="taste-profile-editor-section" class="tg-taste-editor-box">
        <div class="tg-box-title">🧬 好みプロファイル進化（taste_profile JSON更新）</div>
        <p class="tg-taste-editor-hint">「🧠 好みデータをコピー」でAIに相談して得た更新版JSONを貼り付けて保存すると、あなたの自分マッチ度が即座に再計算されます。</p>
        <textarea id="taste-profile-json-input" class="taste-json-textarea" rows="5" placeholder='{"critics_weight": 0.4, "audience_weight": 0.5, ...}'></textarea>
        <div class="tg-taste-editor-actions">
          <button id="taste-json-load-current-btn" type="button" class="btn btn-secondary btn-sm">現在のJSONを読み込む</button>
          <button id="taste-json-save-btn" type="button" class="btn btn-primary btn-sm">💾 保存してマッチ度を更新</button>
        </div>
        <p id="taste-json-status" class="taste-json-status" role="status"></p>
      </div>
    `
    : "";

  container.innerHTML = `
    <div class="tg-col-profile">
      ${dnaPreviewHtml}

      <div class="tg-summary-box">
        <div class="tg-box-title">あなたのシネマ傾向</div>
        <p class="tg-profile-summary">${escapeHtml(state.tasteProfile?.summary || "評価を付けるほど好みが言語化されます。")}</p>
      </div>

      ${tasteEditorHtml}

      <div class="tg-stat-block">
        <div class="tg-box-title">好相性ジャンル（クリックで絞込）</div>
        <div class="tg-chips-wrap">${topGenresHtml}</div>
      </div>

      <div class="tg-stat-block">
        <div class="tg-box-title">高評価・相性抜群の監督（クリックで検索）</div>
        <div class="tg-chips-wrap">${directorsHtml}</div>
      </div>

      <div class="tg-bottom-split">
        <div class="tg-stat-block">
          <div class="tg-box-title">シビアに評価しがちな領域</div>
          <div class="tg-chips-wrap">${cautiousHtml}</div>
        </div>
        <div class="tg-stat-block">
          <div class="tg-box-title">★評価の分布 (${signals.ratedCount}本)</div>
          <div class="tg-dist-chart">${starBarsHtml}</div>
        </div>
      </div>
    </div>

    <div class="tg-col-recs">
      <div class="tg-recs-header">
        <div class="tg-box-title">🎯 あなたへの未視聴おすすめ TOP5</div>
        <button type="button" class="tg-see-all-btn" data-apply-preset="tonight_for_me">見放題で一覧を見る →</button>
      </div>
      <div class="tg-recs-list">${recsHtml}</div>
    </div>
  `;
  attachPosterErrorHandlers(container);
  if (dna) {
    const radarCanvas = document.getElementById("tg-dna-radar-canvas");
    if (radarCanvas) {
      const rCtx = radarCanvas.getContext("2d");
      if (rCtx) {
        rCtx.clearRect(0, 0, radarCanvas.width, radarCanvas.height);
        drawDnaRadarChart(rCtx, radarCanvas.width / 2, radarCanvas.height / 2 + 4, 68, dna.vibeAverages, {
          labelFont: "700 11px 'Noto Sans JP', sans-serif",
          showValues: false,
          labelOffset: 16,
        });
      }
    }
  }
}

function drawDnaRadarChart(ctx, cx, cy, radius, vibeAverages, opts = {}) {
  const axes = [
    { key: "pace", label: "テンポ" },
    { key: "mind", label: "頭脳" },
    { key: "immersion", label: "没入" },
    { key: "heaviness", label: "重さ" },
    { key: "family", label: "家族" },
  ];
  const n = axes.length;
  const labelFont = opts.labelFont || "700 22px 'Noto Sans JP', sans-serif";
  const valueFont = opts.valueFont || "800 18px 'Inter', sans-serif";
  const showValues = opts.showValues !== false;
  const labelOffset = Number(opts.labelOffset ?? 30);

  ctx.save();
  // 1..5 の同心五角形グリッド
  for (let level = 1; level <= 5; level += 1) {
    const r = (radius * level) / 5;
    ctx.beginPath();
    for (let i = 0; i < n; i += 1) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / n;
      const px = cx + Math.cos(ang) * r;
      const py = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = level === 5 ? "rgba(251, 191, 36, 0.32)" : "rgba(148, 163, 184, 0.18)";
    ctx.lineWidth = level === 5 ? 1.5 : 1;
    ctx.stroke();
  }

  // 放射軸
  for (let i = 0; i < n; i += 1) {
    const ang = -Math.PI / 2 + (i * Math.PI * 2) / n;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // データポリゴン
  const pts = axes.map((ax, i) => {
    const val = Math.max(0.4, Math.min(5, Number(vibeAverages?.[ax.key] ?? 3)));
    const r = (radius * val) / 5;
    const ang = -Math.PI / 2 + (i * Math.PI * 2) / n;
    return { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r, val, ax, ang };
  });

  const fillGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
  fillGrad.addColorStop(0, "rgba(251, 191, 36, 0.42)");
  fillGrad.addColorStop(1, "rgba(56, 189, 248, 0.26)");
  ctx.beginPath();
  pts.forEach((p, idx) => {
    if (idx === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.fillStyle = fillGrad;
  ctx.fill();
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = opts.strokeWidth || 2.5;
  ctx.stroke();

  // 頂点ドット & 軸ラベル
  for (const p of pts) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, opts.dotRadius || 4, 0, Math.PI * 2);
    ctx.fillStyle = "#fde68a";
    ctx.fill();

    const lx = cx + Math.cos(p.ang) * (radius + labelOffset);
    const ly = cy + Math.sin(p.ang) * (radius + labelOffset);
    ctx.font = labelFont;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#e2e8f0";
    ctx.fillText(p.ax.label, lx, showValues ? ly - 10 : ly);
    if (showValues) {
      ctx.font = valueFont;
      ctx.fillStyle = "#fbbf24";
      ctx.fillText(p.val.toFixed(1), lx, ly + 13);
    }
  }
  ctx.restore();
}

function loadCorsSafeImage(url, timeoutMs = 4500) {
  return new Promise((resolve) => {
    if (!url) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    let done = false;
    const finish = (res) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve(res);
    };
    const timer = setTimeout(() => finish(null), timeoutMs);
    img.onload = () => finish(img.naturalWidth > 0 ? img : null);
    img.onerror = () => finish(null);
    img.src = url;
  });
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawDnaCardOnCanvas(canvas, dna, loadedPosters = [], { skipPosters = false } = {}) {
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // 背景グラデーション
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0b1020");
  bg.addColorStop(0.5, "#070910");
  bg.addColorStop(1, "#0d0f1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // シネマオーラ
  const glow1 = ctx.createRadialGradient(220, 180, 20, 220, 180, 520);
  glow1.addColorStop(0, "rgba(245, 158, 11, 0.16)");
  glow1.addColorStop(1, "rgba(245, 158, 11, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(860, 520, 20, 860, 520, 480);
  glow2.addColorStop(0, "rgba(6, 182, 212, 0.14)");
  glow2.addColorStop(1, "rgba(6, 182, 212, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // 外枠フレーム
  ctx.save();
  drawRoundedRectPath(ctx, 28, 28, W - 56, H - 56, 28);
  ctx.strokeStyle = "rgba(251, 191, 36, 0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // ヘッダー
  ctx.font = "800 20px 'Inter', sans-serif";
  ctx.fillStyle = "#fbbf24";
  ctx.textAlign = "left";
  ctx.fillText("🎬 CORE CINEMA ARCHIVE // MOVIE DNA CARD", 64, 86);

  ctx.font = "600 18px 'Inter', sans-serif";
  ctx.fillStyle = "#94a3b8";
  ctx.textAlign = "right";
  ctx.fillText(getTodayDateString().replaceAll("-", "."), W - 64, 86);

  // DNAタイプタイトルボックス
  ctx.save();
  drawRoundedRectPath(ctx, 60, 114, W - 120, 150, 20);
  const titleGrad = ctx.createLinearGradient(60, 114, W - 60, 264);
  titleGrad.addColorStop(0, "rgba(245, 158, 11, 0.16)");
  titleGrad.addColorStop(1, "rgba(6, 182, 212, 0.10)");
  ctx.fillStyle = titleGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = "left";
  ctx.font = "800 18px 'Noto Sans JP', sans-serif";
  ctx.fillStyle = "#fde68a";
  ctx.fillText("YOUR CINEMA ARCHETYPE", 90, 150);

  ctx.font = "800 44px 'Noto Sans JP', sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`${dna.dnaType.badge} ${dna.dnaType.name}`, 90, 204);

  ctx.font = "600 21px 'Noto Sans JP', sans-serif";
  ctx.fillStyle = "#cbd5e1";
  ctx.fillText(dna.dnaType.desc, 90, 242);

  // 左: 5軸レーダーチャート枠
  ctx.save();
  drawRoundedRectPath(ctx, 60, 288, 520, 440, 20);
  ctx.fillStyle = "rgba(17, 20, 29, 0.85)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  ctx.font = "700 20px 'Noto Sans JP', sans-serif";
  ctx.fillStyle = "#94a3b8";
  ctx.textAlign = "left";
  ctx.fillText("5軸シネマ傾向（★評価加重平均）", 88, 326);

  drawDnaRadarChart(ctx, 320, 526, 140, dna.vibeAverages, {
    labelFont: "700 20px 'Noto Sans JP', sans-serif",
    valueFont: "800 17px 'Inter', sans-serif",
    labelOffset: 34,
    strokeWidth: 3,
    dotRadius: 5,
  });

  // 右: 統計 + TOP3ジャンル + TOP3監督
  ctx.save();
  drawRoundedRectPath(ctx, 604, 288, 416, 440, 20);
  ctx.fillStyle = "rgba(17, 20, 29, 0.85)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  const statsItems = [
    { label: "視聴本数", value: `${dna.totalWatched}本` },
    { label: "平均評価", value: dna.avgRating != null ? `★${dna.avgRating.toFixed(2)}` : "-" },
    { label: "★5 傑作", value: `${dna.fiveStarCount}本` },
  ];
  statsItems.forEach((st, idx) => {
    const bx = 626 + idx * 126;
    ctx.save();
    drawRoundedRectPath(ctx, bx, 312, 118, 92, 14);
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.stroke();
    ctx.restore();
    ctx.textAlign = "center";
    ctx.font = "600 16px 'Noto Sans JP', sans-serif";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(st.label, bx + 59, 344);
    ctx.font = "800 28px 'Inter', 'Noto Sans JP', sans-serif";
    ctx.fillStyle = "#fbbf24";
    ctx.fillText(st.value, bx + 59, 384);
  });

  // Top 3 Genres
  ctx.textAlign = "left";
  ctx.font = "700 18px 'Noto Sans JP', sans-serif";
  ctx.fillStyle = "#34d399";
  ctx.fillText("TOP 3 ジャンル", 628, 442);
  if (dna.topGenres.length > 0) {
    dna.topGenres.forEach((g, idx) => {
      const y = 478 + idx * 34;
      ctx.font = "700 20px 'Inter', 'Noto Sans JP', sans-serif";
      ctx.fillStyle = "#ffffff";
      const avgTxt = g.avgRating != null ? `★${g.avgRating.toFixed(1)}` : "";
      ctx.fillText(`${idx + 1}. ${g.genre}`, 628, y);
      ctx.textAlign = "right";
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 18px 'Inter', sans-serif";
      ctx.fillText(`${g.count}本 ${avgTxt}`, 994, y);
      ctx.textAlign = "left";
    });
  } else {
    ctx.font = "600 18px 'Noto Sans JP', sans-serif";
    ctx.fillStyle = "#64748b";
    ctx.fillText("視聴データを記録すると表示されます", 628, 480);
  }

  // Top 3 Directors
  ctx.font = "700 18px 'Noto Sans JP', sans-serif";
  ctx.fillStyle = "#38bdf8";
  ctx.fillText("TOP 3 監督", 628, 598);
  if (dna.topDirectors.length > 0) {
    dna.topDirectors.forEach((d, idx) => {
      const y = 634 + idx * 34;
      ctx.font = "700 19px 'Inter', 'Noto Sans JP', sans-serif";
      ctx.fillStyle = "#ffffff";
      const nameTxt = d.name.length > 20 ? d.name.slice(0, 19) + "…" : d.name;
      ctx.fillText(`${idx + 1}. ${nameTxt}`, 628, y);
      ctx.textAlign = "right";
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 18px 'Inter', sans-serif";
      const avgTxt = d.avgRating != null ? `★${d.avgRating.toFixed(1)}` : "";
      ctx.fillText(`${d.count}本 ${avgTxt}`, 994, y);
      ctx.textAlign = "left";
    });
  } else {
    ctx.font = "600 18px 'Noto Sans JP', sans-serif";
    ctx.fillStyle = "#64748b";
    ctx.fillText("監督データ蓄積中", 628, 636);
  }

  // 下段: TOP 3 ランクイン作品ポスター
  ctx.save();
  drawRoundedRectPath(ctx, 60, 754, W - 120, 520, 20);
  ctx.fillStyle = "rgba(17, 20, 29, 0.85)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = "left";
  ctx.font = "800 22px 'Noto Sans JP', sans-serif";
  ctx.fillStyle = "#fbbf24";
  ctx.fillText("🏆 MY ALL-TIME TOP 3", 90, 798);

  const medals = ["👑 1位", "🥈 2位", "🥉 3位"];
  const borderColors = ["#fbbf24", "#cbd5e1", "#fb923c"];
  for (let i = 0; i < 3; i += 1) {
    const px = 94 + i * 314;
    const py = 824;
    const pw = 270;
    const ph = 374;
    const entry = dna.topRanked[i] || null;

    ctx.save();
    drawRoundedRectPath(ctx, px, py, pw, ph, 14);
    ctx.fillStyle = "#121622";
    ctx.fill();
    ctx.strokeStyle = entry ? borderColors[i] : "rgba(255,255,255,0.08)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.clip();

    const posterImg = !skipPosters ? loadedPosters[i] : null;
    if (posterImg) {
      ctx.drawImage(posterImg, px, py, pw, ph);
    } else {
      const fbGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
      fbGrad.addColorStop(0, "#1e293b");
      fbGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = fbGrad;
      ctx.fillRect(px, py, pw, ph);
      ctx.font = "600 42px sans-serif";
      ctx.fillStyle = "rgba(251, 191, 36, 0.45)";
      ctx.textAlign = "center";
      ctx.fillText("🎬", px + pw / 2, py + ph / 2 - 18);
      if (entry) {
        ctx.font = "700 22px 'Noto Sans JP', sans-serif";
        ctx.fillStyle = "#e2e8f0";
        const t = getDisplayTitle(entry.movie).slice(0, 14);
        ctx.fillText(t, px + pw / 2, py + ph / 2 + 28);
      }
    }

    // 下部グラデーション + ランクバッジ
    const overlay = ctx.createLinearGradient(px, py + ph - 110, px, py + ph);
    overlay.addColorStop(0, "rgba(7, 8, 12, 0)");
    overlay.addColorStop(1, "rgba(7, 8, 12, 0.92)");
    ctx.fillStyle = overlay;
    ctx.fillRect(px, py + ph - 110, pw, 110);
    ctx.restore();

    if (entry) {
      ctx.save();
      drawRoundedRectPath(ctx, px + 12, py + 12, 92, 34, 999);
      ctx.fillStyle = "rgba(7, 8, 12, 0.86)";
      ctx.fill();
      ctx.strokeStyle = borderColors[i];
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.font = "800 17px 'Noto Sans JP', sans-serif";
      ctx.fillStyle = borderColors[i];
      ctx.textAlign = "center";
      ctx.fillText(entry.rank != null ? `👑 ${entry.rank}位` : medals[i], px + 58, py + 35);
      ctx.restore();

      const titleStr = getDisplayTitle(entry.movie);
      const shownTitle = titleStr.length > 14 ? titleStr.slice(0, 13) + "…" : titleStr;
      ctx.textAlign = "left";
      ctx.font = "700 20px 'Noto Sans JP', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(shownTitle, px + 8, py + ph + 32);

      ctx.font = "600 16px 'Inter', 'Noto Sans JP', sans-serif";
      ctx.fillStyle = "#94a3b8";
      const subTxt = `${entry.movie.release_year || ""}年${entry.rating ? ` · ★${entry.rating}` : ""}`;
      ctx.fillText(subTxt, px + 8, py + ph + 56);
    } else {
      ctx.textAlign = "center";
      ctx.font = "600 16px 'Noto Sans JP', sans-serif";
      ctx.fillStyle = "#64748b";
      ctx.fillText("未登録", px + pw / 2, py + ph + 34);
    }
  }

  ctx.textAlign = "center";
  ctx.font = "600 16px 'Inter', sans-serif";
  ctx.fillStyle = "#64748b";
  ctx.fillText("https://tekkame.github.io/movie/", W / 2, H - 46);
}

async function renderDnaExportCanvas() {
  const canvas = document.getElementById("dna-export-canvas");
  const noteEl = document.getElementById("dna-export-note");
  const subEl = document.getElementById("dna-modal-subtitle");
  if (!canvas || typeof V7.computeMovieDnaProfile !== "function") return;

  const dna = V7.computeMovieDnaProfile(state.movies, state.watchMap);
  state._lastDnaProfile = dna;
  state._lastDnaPosters = [];

  if (subEl) {
    subEl.textContent = `${dna.dnaType.badge} ${dna.dnaType.name}（視聴 ${dna.totalWatched}本 / ★評価 ${dna.ratedCount}本）`;
  }
  if (noteEl) noteEl.textContent = "ポスター読み込み中...";

  // 先にポスターなしで即時描画
  drawDnaCardOnCanvas(canvas, dna, [], { skipPosters: true });

  // CORS対応でポスターを取得して再描画
  const posterUrls = [0, 1, 2].map((i) => dna.topRanked[i]?.movie?.poster_url || null);
  const loaded = await Promise.all(posterUrls.map((u) => loadCorsSafeImage(u)));
  state._lastDnaPosters = loaded;
  drawDnaCardOnCanvas(canvas, dna, loaded, { skipPosters: false });

  if (noteEl) {
    const loadedCnt = loaded.filter(Boolean).length;
    const expectedCnt = posterUrls.filter(Boolean).length;
    noteEl.textContent =
      expectedCnt > loadedCnt
        ? "※一部ポスターはCORS制限のためタイトルカードで描画しています"
        : "1080×1350px PNGで保存できます";
  }
}

function openDnaCardModal() {
  const modal = document.getElementById("dna-card-modal");
  if (!modal) return;
  if (!modal.open) modal.showModal();
  renderDnaExportCanvas();
}

function downloadDnaCanvasPng() {
  const canvas = document.getElementById("dna-export-canvas");
  if (!canvas) return;
  let dataUrl = null;
  try {
    dataUrl = canvas.toDataURL("image/png");
  } catch {
    // キャンバスがCORS汚染されていた場合はポスターなしで再描画して確実に保存
    if (state._lastDnaProfile) {
      drawDnaCardOnCanvas(canvas, state._lastDnaProfile, [], { skipPosters: true });
      try {
        dataUrl = canvas.toDataURL("image/png");
      } catch {
        dataUrl = null;
      }
    }
  }
  if (!dataUrl) {
    showToast("画像の書き出しに失敗しました");
    return;
  }
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = `movie-dna-${getTodayDateString()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast("映画DNAカードを保存しました！");
}

function getDefaultProfile() {
  if (!Array.isArray(state.profiles) || state.profiles.length === 0) return null;
  if (typeof V7.selectDefaultProfile === "function") {
    return V7.selectDefaultProfile(state.profiles);
  }
  return state.profiles.find((p) => p && p.is_default === true) || state.profiles[0] || null;
}

function getActiveProfile() {
  if (!Array.isArray(state.profiles) || state.profiles.length === 0) return null;
  if (state.activeProfileUserId) {
    const found = state.profiles.find((p) => p && p.user_id === state.activeProfileUserId);
    if (found) return found;
  }
  return getDefaultProfile();
}

function isCurrentViewReadOnly() {
  if (state.isDemo) return false;
  if (state.user?.id) {
    if (typeof V7.isReadOnlyViewingOther === "function") {
      return V7.isReadOnlyViewingOther(state.user.id, state.activeProfileUserId);
    }
    return Boolean(state.activeProfileUserId && state.activeProfileUserId !== state.user.id);
  }
  const def = getDefaultProfile();
  if (def && state.activeProfileUserId && state.activeProfileUserId !== def.user_id) {
    return true;
  }
  return false;
}

function openAuthModal() {
  const msg = document.getElementById("auth-message");
  if (msg) msg.textContent = "";
  const modal = document.getElementById("auth-modal");
  if (modal && !modal.open) {
    modal.showModal();
  }
}

function openProfileModal({ isFirstLogin = false } = {}) {
  if (state.isDemo || !state.user?.id) return;
  const ownProfile = state.profiles.find((p) => p && p.user_id === state.user.id);
  const nameInput = document.getElementById("profile-display-name");
  const emojiInput = document.getElementById("profile-avatar-emoji");
  const msgEl = document.getElementById("profile-message");
  if (nameInput) nameInput.value = ownProfile?.display_name || "新しいメンバー";
  if (emojiInput) emojiInput.value = ownProfile?.avatar_emoji || "🍿";
  if (msgEl) {
    msgEl.textContent = isFirstLogin
      ? "ようこそ！家族メンバーとして表示されるニックネームとアイコンを設定してください。"
      : "";
  }
  const modal = document.getElementById("profile-modal");
  if (modal && !modal.open) {
    modal.showModal();
  }
}

function showToast(message, options = {}) {
  const { actionLabel = null, onAction = null, durationMs = 3200 } = options;
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "app-toast";
    toast.className = "app-toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = "";

  const textSpan = document.createElement("span");
  textSpan.textContent = message;
  toast.appendChild(textSpan);

  if (actionLabel && typeof onAction === "function") {
    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.className = "toast-action-btn";
    actionBtn.textContent = actionLabel;
    actionBtn.addEventListener("click", () => {
      toast.classList.remove("show");
      onAction();
    });
    toast.appendChild(actionBtn);
  }

  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, durationMs);
}

async function initApp() {
  await Promise.all([loadTasteProfile(), loadCountryMap()]);

  // v3: 好み分析パネルはデフォルトで非表示（ボタンを押したときだけ開く）
  state.isTastePanelOpen = false;
  try {
    state.viewMode = localStorage.getItem(VIEW_MODE_STORAGE_KEY) === "list" ? "list" : "card";
  } catch {
    state.viewMode = "card";
  }
  state.unknownWatchedDate = loadUnknownWatchedDatePref();

  const cfg = getConfig();
  if (cfg && window.supabase) {
    state.supabase = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    state.isDemo = false;

    const { data: sessionData } = await state.supabase.auth.getSession();
    state.user = sessionData?.session?.user || null;

    await loadSupabaseData();
    if (state.user?.id) {
      await ensureUserProfileInitialized(state.user);
      state.activeProfileUserId = state.user.id;
      syncActiveProfileState();
    }

    state.supabase.auth.onAuthStateChange(async (event, session) => {
      const prevUid = state.user?.id || null;
      state.user = session?.user || null;
      const nextUid = state.user?.id || null;

      if (nextUid && nextUid !== prevUid && (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "INITIAL_SESSION")) {
        await loadSupabaseData();
        await ensureUserProfileInitialized(state.user);
        state.activeProfileUserId = nextUid;
        syncActiveProfileState();
        updateAuthUI();
        renderMemberSwitcher();
        renderMovies();
      } else if (!nextUid && prevUid && event === "SIGNED_OUT") {
        await loadSupabaseData();
        state.activeProfileUserId = getDefaultProfile()?.user_id || null;
        syncActiveProfileState();
        updateAuthUI();
        renderMemberSwitcher();
        renderMovies();
      } else {
        updateAuthUI();
        renderMemberSwitcher();
      }
    });
  } else {
    activateDemoMode();
  }

  populateYearFilter();
  populateGenreFilter();
  state.mySubscriptions = loadMySubscriptions();
  updateMySubscriptionsUI();
  restoreFilterPrefs();
  updateAuthUI();
  renderMemberSwitcher();
  setTastePanelOpen(false);
  setViewMode(state.viewMode, { persist: false, rerender: false });
  setUnknownWatchedDatePref(state.unknownWatchedDate, { persist: false });
  setMobileFiltersOpen(false);
  bindEvents();
  renderMovies();
}

const MOVIES_SELECT_V7_COLS =
  "imdb_id,tmdb_id,release_year,year_rank,title_ja,title_en,original_title,original_language," +
  "poster_url,backdrop_url,runtime_minutes,genres,director,selection_slot,selection_category," +
  "composite_score,imdb_rating,imdb_votes,metascore,rt_score,awards_text,awards_bonus," +
  "jp_providers,overview_ja,country,newly_flatrate_providers,newly_flatrate_at," +
  "ai_summary,ai_catchcopy,mood_tags,vibe_scores,similar_ids,map_x,map_y,updated_at";

const MOVIES_SELECT_LEGACY_COLS =
  "imdb_id,tmdb_id,release_year,year_rank,title_ja,title_en,original_title,original_language," +
  "poster_url,backdrop_url,runtime_minutes,genres,director,selection_slot,selection_category," +
  "composite_score,imdb_rating,imdb_votes,metascore,rt_score,awards_text,awards_bonus," +
  "jp_providers,overview_ja,country,newly_flatrate_providers,newly_flatrate_at," +
  "ai_summary,mood_tags,updated_at";

async function fetchAllMoviesPaginated() {
  const pageSize = 1000;
  let selectClause = "*";
  let attemptedLegacyFallback = false;

  while (true) {
    const allMovies = [];
    let from = 0;
    let lastError = null;

    while (true) {
      const to = from + pageSize - 1;
      const { data, error } = await state.supabase
        .from("movies")
        .select(selectClause)
        .order("release_year", { ascending: false })
        .order("year_rank", { ascending: true })
        .range(from, to);

      if (error) {
        lastError = error;
        break;
      }

      const batch = data || [];
      allMovies.push(...batch);
      if (batch.length < pageSize) {
        break;
      }
      from += pageSize;
    }

    if (!lastError) {
      return { data: allMovies, error: null };
    }

    const isMissingCol = V7.isMovieMissingColumnError
      ? V7.isMovieMissingColumnError(lastError)
      : String(lastError.code || "") === "PGRST204" || String(lastError.code || "") === "42703";

    if (!attemptedLegacyFallback && isMissingCol) {
      attemptedLegacyFallback = true;
      selectClause = selectClause === "*" ? MOVIES_SELECT_LEGACY_COLS : "imdb_id,release_year,year_rank,title_ja,title_en,poster_url,runtime_minutes,genres,director,selection_slot,selection_category,composite_score,imdb_rating,imdb_votes,metascore,rt_score,awards_text,awards_bonus,jp_providers,overview_ja,ai_summary,mood_tags,updated_at";
      continue;
    }

    return { data: null, error: lastError };
  }
}

async function fetchUserProfiles() {
  if (!state.supabase) return { data: [], error: null };
  const { data, error } = await state.supabase
    .from("user_profiles")
    .select("user_id,display_name,avatar_emoji,taste_profile,is_default,updated_at")
    .order("is_default", { ascending: false })
    .order("display_name", { ascending: true });
  return { data: data || [], error };
}

async function fetchAllWatchStatusPaginated() {
  if (!state.supabase) return { data: [], error: null };
  const pageSize = 1000;
  const allRows = [];
  let from = 0;

  while (true) {
    const to = from + pageSize - 1;
    const { data, error } = await state.supabase
      .from("user_watch_status")
      .select("*")
      .range(from, to);
    if (error) {
      return { data: null, error };
    }
    const batch = data || [];
    allRows.push(...batch);
    if (batch.length < pageSize) {
      break;
    }
    from += pageSize;
  }

  return { data: allRows, error: null };
}

async function ensureUserProfileInitialized(user) {
  if (!state.supabase || !user?.id) return { created: false };
  const { data: existing, error: checkErr } = await state.supabase
    .from("user_profiles")
    .select("user_id,display_name,avatar_emoji,taste_profile,is_default,updated_at")
    .eq("user_id", user.id)
    .maybeSingle();

  if (checkErr) {
    console.warn("user_profiles確認警告:", checkErr);
    showToast(`プロフィール確認エラー: ${checkErr.message || "取得に失敗しました"}`);
    return { created: false };
  }

  if (existing) {
    const idx = state.profiles.findIndex((p) => p && p.user_id === user.id);
    if (idx >= 0) {
      state.profiles[idx] = existing;
    } else {
      state.profiles.push(existing);
    }
    return { created: false };
  }

  const neutralTaste =
    V7.NEUTRAL_TASTE_PROFILE || {
      critics_weight: 0.4,
      audience_weight: 0.5,
      awards_weight: 0.1,
      genre_weights: {},
      favorite_directors: [],
      avoid_directors: [],
      avoid_director_penalty: -8.0,
      preferred_decades: [],
      jp_anime_bonus: 0,
    };

  const { error: upsertErr } = await state.supabase
    .from("user_profiles")
    .upsert(
      {
        user_id: user.id,
        display_name: "新しいメンバー",
        avatar_emoji: "🍿",
        taste_profile: neutralTaste,
        is_default: false,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id", ignoreDuplicates: true }
    );

  if (upsertErr) {
    console.error("初回プロフィール登録エラー:", upsertErr);
    showToast(`初期プロフィール作成エラー: ${upsertErr.message || "権限エラー"}`, { durationMs: 5000 });
    return { created: false };
  }

  const profRes = await fetchUserProfiles();
  if (!profRes.error) {
    state.profiles = profRes.data;
  }
  state.activeProfileUserId = user.id;
  syncActiveProfileState();
  updateAuthUI();
  renderMemberSwitcher();
  openProfileModal({ isFirstLogin: true });
  return { created: true };
}

function mergeWatchEntry(remoteEntry, localEntry) {
  if (!remoteEntry && !localEntry) return null;
  if (!remoteEntry) return normalizeWatchEntry(localEntry);
  if (!localEntry) return normalizeWatchEntry(remoteEntry);

  const remoteNorm = normalizeWatchEntry(remoteEntry);
  const localNorm = normalizeWatchEntry(localEntry);
  const remoteTime = remoteNorm.updated_at ? Date.parse(remoteNorm.updated_at) : 0;
  const localTime = localNorm.updated_at ? Date.parse(localNorm.updated_at) : 0;

  if (localTime > remoteTime) {
    return {
      ...localNorm,
      personal_rank: localNorm.personal_rank != null ? localNorm.personal_rank : remoteNorm.personal_rank,
      watched_at: localNorm.watched_at ?? null,
      impression_tags:
        localNorm.impression_tags.length > 0 ? localNorm.impression_tags : remoteNorm.impression_tags,
      memo: localNorm.memo || remoteNorm.memo,
    };
  }
  return {
    ...remoteNorm,
    personal_rank: remoteNorm.personal_rank != null ? remoteNorm.personal_rank : localNorm.personal_rank,
    watched_at: remoteNorm.watched_at ?? null,
    impression_tags:
      remoteNorm.impression_tags.length > 0 ? remoteNorm.impression_tags : localNorm.impression_tags,
  };
}

function buildGuestMergedWatchMap(remoteUserMap = {}) {
  const merged = {};
  for (const [id, remoteEntry] of Object.entries(remoteUserMap || {})) {
    merged[id] = normalizeWatchEntry(remoteEntry);
  }

  const tagsCache = loadImpressionTagsCache();
  const rankCache = loadPersonalRankCache();
  const watchedAtCache = loadWatchedAtCache();
  const localMap = loadLocalWatchMap();
  const validMovieIds = new Set(state.movies.map((m) => m.imdb_id));

  for (const [id, localEntry] of Object.entries(localMap)) {
    if (!validMovieIds.has(id)) continue;
    const enrichedLocal = applyCachedFieldsToEntry(id, localEntry, {
      tagsCache,
      rankCache,
      watchedAtCache,
      allowWatchedAtFallback: !Object.prototype.hasOwnProperty.call(localEntry, "watched_at"),
    });
    if (!remoteUserMap[id]) {
      if (isMeaningfulWatchEntry(enrichedLocal)) {
        merged[id] = enrichedLocal;
      }
      continue;
    }
    merged[id] = mergeWatchEntry(remoteUserMap[id], enrichedLocal);
  }

  for (const [id, rank] of Object.entries(rankCache)) {
    if (!validMovieIds.has(id)) continue;
    if (!merged[id]) {
      merged[id] = normalizeWatchEntry({
        status: "watched",
        personal_rank: rank,
        watched_at: watchedAtCache[id] || null,
        impression_tags: Array.isArray(tagsCache[id]) ? tagsCache[id] : [],
      });
    } else if (merged[id].personal_rank == null) {
      merged[id].personal_rank = rank;
    }
  }

  for (const [id, dtStr] of Object.entries(watchedAtCache)) {
    if (!validMovieIds.has(id)) continue;
    if (dtStr === "__CLEARED__") continue;
    if (!remoteUserMap[id] && merged[id] && !merged[id].watched_at) {
      merged[id].watched_at = dtStr;
    }
  }

  return merged;
}

function syncActiveProfileState() {
  const activeProfile = getActiveProfile();
  if (activeProfile?.user_id) {
    state.activeProfileUserId = activeProfile.user_id;
  }

  state.tasteProfile =
    typeof V7.resolveActiveTasteProfile === "function"
      ? V7.resolveActiveTasteProfile(activeProfile, state.fallbackTasteProfile)
      : activeProfile?.taste_profile || state.fallbackTasteProfile;

  const activeUid = state.activeProfileUserId || state.user?.id || "";
  const remoteUserMap = (activeUid && state.watchMapByUser[activeUid]) || {};

  // ログイン中はゲスト localStorage を一切混ぜない（ユーザー間の完全分離）
  if (state.user?.id) {
    state.watchMap = {};
    for (const [id, entry] of Object.entries(remoteUserMap)) {
      state.watchMap[id] = normalizeWatchEntry(entry);
    }
  } else {
    const defProfile = getDefaultProfile();
    const isViewingDefaultWhenLoggedOut = !defProfile || !activeUid || activeUid === defProfile.user_id;
    if (isViewingDefaultWhenLoggedOut) {
      state.watchMap = buildGuestMergedWatchMap(remoteUserMap);
    } else {
      state.watchMap = {};
      for (const [id, entry] of Object.entries(remoteUserMap)) {
        state.watchMap[id] = normalizeWatchEntry(entry);
      }
    }
  }

  state.constellation.initializedOrigin = false;
}

async function loadSupabaseData() {
  const [moviesRes, profilesRes, watchRes] = await Promise.all([
    fetchAllMoviesPaginated(),
    fetchUserProfiles(),
    fetchAllWatchStatusPaginated(),
  ]);

  if (moviesRes.error) {
    console.error("movies取得エラー:", moviesRes.error);
    const errMsg = String(moviesRes.error.message || "");
    const errCode = String(moviesRes.error.code || "");
    if (errCode === "PGRST205" || errMsg.includes("Could not find the table")) {
      activateDemoMode(
        "<strong>デモ表示中（DBテーブル未作成）：</strong>Supabaseに接続済みですが、<code>supabase/schema.sql</code> が未実行のためサンプルデータを表示しています。"
      );
      return;
    }
    activateDemoMode(
      "<strong>デモ表示中（Supabase接続エラー）：</strong>データ取得に失敗したためサンプルデータを表示しています。"
    );
    return;
  }

  state.movies = moviesRes.data || [];

  if (profilesRes.error) {
    console.warn("user_profiles取得警告:", profilesRes.error);
    state.profiles = [];
  } else {
    state.profiles = profilesRes.data || [];
  }

  if (watchRes.error) {
    console.warn("user_watch_status取得警告:", watchRes.error);
    showToast(`視聴記録の読み込みエラー: ${watchRes.error.message || "取得に失敗しました"}`);
  }

  const rawRows = watchRes.data || [];
  const grouped =
    typeof V7.groupWatchStatusByUser === "function" ? V7.groupWatchStatusByUser(rawRows) : {};
  const normalizedByUser = {};
  for (const [uid, mapObj] of Object.entries(grouped)) {
    normalizedByUser[uid] = {};
    for (const [imdbId, row] of Object.entries(mapObj || {})) {
      normalizedByUser[uid][imdbId] = normalizeWatchEntry(row);
    }
  }
  state.watchMapByUser = normalizedByUser;

  if (state.user?.id) {
    state.activeProfileUserId = state.user.id;
  } else {
    const defProfile = getDefaultProfile();
    if (!state.activeProfileUserId || !state.profiles.some((p) => p?.user_id === state.activeProfileUserId)) {
      state.activeProfileUserId = defProfile?.user_id || null;
    }
  }

  syncActiveProfileState();
}

async function upsertWatchRowsWithColumnFallback(rows) {
  let currentRows = rows.map((r) => ({ ...r }));
  let res = await state.supabase
    .from("user_watch_status")
    .upsert(currentRows, { onConflict: "user_id,imdb_id" });

  const fallbackCols = ["personal_rank", "watched_at", "impression_tags"];
  const omitted = [];

  for (let attempt = 0; attempt < fallbackCols.length; attempt += 1) {
    if (!res.error) break;
    const missingCol = fallbackCols.find(
      (col) => !omitted.includes(col) && isMissingColumnError(res.error, col)
    );
    if (!missingCol) break;
    omitted.push(missingCol);
    currentRows = currentRows.map((row) => {
      const copy = { ...row };
      delete copy[missingCol];
      return copy;
    });
    res = await state.supabase
      .from("user_watch_status")
      .upsert(currentRows, { onConflict: "user_id,imdb_id" });
  }

  return { ...res, omittedColumns: omitted };
}

function switchActiveMember(targetUserId) {
  if (!targetUserId || targetUserId === state.activeProfileUserId) return;
  state.activeProfileUserId = targetUserId;
  syncActiveProfileState();
  renderMemberSwitcher();
  renderMovies();
}

function renderMemberSwitcher() {
  const bar = document.getElementById("member-switcher-bar");
  const banner = document.getElementById("readonly-member-banner");

  if (bar) {
    if (state.isDemo || !Array.isArray(state.profiles) || state.profiles.length < 2) {
      bar.classList.add("hidden");
      bar.innerHTML = "";
    } else {
      const activeUid = state.activeProfileUserId || getDefaultProfile()?.user_id || "";
      const loggedUid = state.user?.id || "";
      bar.classList.remove("hidden");
      bar.innerHTML = `
        <span class="member-switcher-label">👤 表示:</span>
        <div class="member-chips-scroll">
          ${state.profiles
            .map((p) => {
              const uid = String(p.user_id || "");
              const isActive = uid === activeUid;
              const isSelf = loggedUid && uid === loggedUid;
              const emoji = escapeHtml(p.avatar_emoji || "🎬");
              const name = escapeHtml(p.display_name || "メンバー");
              return `<button type="button" class="member-chip ${isActive ? "active" : ""}" data-member-uid="${escapeHtml(uid)}" aria-pressed="${isActive}">${emoji} ${name}${isSelf ? `<span class="member-self-tag">自分</span>` : ""}</button>`;
            })
            .join("")}
        </div>
      `;
    }
  }

  if (banner) {
    const readOnly = isCurrentViewReadOnly();
    const activeProfile = getActiveProfile();
    if (!state.isDemo && readOnly && activeProfile) {
      const emoji = escapeHtml(activeProfile.avatar_emoji || "🎬");
      const name = escapeHtml(activeProfile.display_name || "メンバー");
      const backLabel = state.user?.id ? "自分の記録へ戻す" : "メイン表示へ戻す";
      banner.classList.remove("hidden");
      banner.innerHTML = `
        <span class="readonly-banner-text">👀 ${emoji} ${name} のリストを閲覧中</span>
        <button id="switch-back-self-btn" type="button" class="btn btn-secondary btn-xs">${backLabel}</button>
      `;
    } else {
      banner.classList.add("hidden");
      banner.innerHTML = "";
    }
  }
}

function updateAuthUI() {
  const badge = document.getElementById("auth-status-badge");
  const profileBtn = document.getElementById("profile-settings-btn");
  const btn = document.getElementById("auth-btn");
  if (state.isDemo) {
    if (badge) {
      badge.classList.remove("hidden");
      badge.textContent = "ブラウザ保存";
      badge.className = "badge badge-muted";
    }
    if (profileBtn) profileBtn.classList.add("hidden");
    if (btn) {
      btn.textContent = "Demo";
      btn.disabled = true;
    }
    return;
  }
  if (btn) btn.disabled = false;
  if (state.user?.id) {
    const ownProfile = state.profiles.find((p) => p && p.user_id === state.user.id);
    const emoji = ownProfile?.avatar_emoji || "🎬";
    const name = ownProfile?.display_name || "メンバー";
    if (badge) badge.classList.add("hidden");
    if (profileBtn) {
      profileBtn.classList.remove("hidden");
      profileBtn.textContent = `${emoji} ${name}`;
    }
    if (btn) btn.textContent = "ログアウト";
  } else {
    if (profileBtn) profileBtn.classList.add("hidden");
    if (badge) {
      badge.classList.remove("hidden");
      badge.textContent = "閲覧モード";
      badge.className = "badge badge-muted";
    }
    if (btn) btn.textContent = "🔒 ログイン";
  }
}

function populateYearFilter() {
  const select = document.getElementById("filter-year");
  const years = [...new Set(state.movies.map((m) => m.release_year))].sort((a, b) => b - a);
  select.innerHTML =
    `<option value="all">すべての年</option>` + years.map((y) => `<option value="${y}">${y}年</option>`).join("");
}

function populateGenreFilter() {
  const select = document.getElementById("filter-genre");
  const preferredOrder = [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Drama",
    "Fantasy",
    "Horror",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller",
  ];
  const presentGenres = new Set(state.movies.flatMap((m) => m.genres || []).filter(Boolean));
  const merged = [...new Set([...preferredOrder, ...[...presentGenres].sort()])];
  select.innerHTML =
    `<option value="all">すべてのジャンル</option>` +
    `<option value="Horror|Thriller">Horror / Thriller（ホラー・スリラー）</option>` +
    merged.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join("");
}

function resetAllFilterControls({ keepPreset = false, preserveSavedPrefs = false } = {}) {
  document.getElementById("filter-decade").value = "all";
  document.getElementById("filter-year").value = "all";
  if (!preserveSavedPrefs) {
    document.getElementById("filter-provider").value = "all";
    document.getElementById("filter-flatrate-only").checked = false;
    const countryEl = document.getElementById("filter-country");
    if (countryEl) countryEl.value = "";
    const excludeIndiaEl = document.getElementById("filter-exclude-india");
    if (excludeIndiaEl) excludeIndiaEl.checked = false;
  }
  document.getElementById("filter-slot").value = "all";
  document.getElementById("filter-genre").value = "all";
  document.getElementById("filter-runtime").value = "";
  document.getElementById("filter-watch").value = "all";
  document.getElementById("filter-query").value = "";
  document.getElementById("filter-sort").value = "year_desc";
  state.newlyFlatrateFilterActive = false;
  state.activeDirector = "";
  state.activeMoodTag = "";
  resetVibeFilter();
  if (!keepPreset) {
    state.activePreset = null;
    state.presetGenres = null;
    updatePresetUI();
  }
}

function clearActivePreset() {
  if (state.activePreset || state.presetGenres) {
    state.activePreset = null;
    state.presetGenres = null;
    updatePresetUI();
  }
}

function updatePresetUI() {
  document.querySelectorAll(".preset-btn[data-preset]").forEach((btn) => {
    const isActive = btn.dataset.preset === state.activePreset;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function applyPreset(presetName) {
  if (state.activePreset === presetName) {
    resetAllFilterControls({ preserveSavedPrefs: true });
    renderMovies();
    return;
  }

  resetAllFilterControls({ keepPreset: true, preserveSavedPrefs: true });
  state.activePreset = presetName;
  state.presetGenres = null;

  if (presetName === "tonight_for_me") {
    document.getElementById("filter-flatrate-only").checked = true;
    document.getElementById("filter-provider").value =
      state.mySubscriptions.length > 0 ? "__my_subs__" : "all";
    document.getElementById("filter-watch").value = "unwatched";
    document.getElementById("filter-sort").value = "match_desc";
  } else if (presetName === "weekday_short") {
    document.getElementById("filter-flatrate-only").checked = true;
    document.getElementById("filter-provider").value =
      state.mySubscriptions.length > 0 ? "__my_subs__" : "all";
    document.getElementById("filter-watch").value = "unwatched";
    document.getElementById("filter-runtime").value = "115";
    document.getElementById("filter-sort").value = "match_desc";
  } else if (presetName === "holiday_masterpiece") {
    document.getElementById("filter-watch").value = "unwatched";
    document.getElementById("filter-sort").value = "score_desc";
  } else if (presetName === "horror_thriller") {
    document.getElementById("filter-watch").value = "unwatched";
    document.getElementById("filter-genre").value = "Horror|Thriller";
    state.presetGenres = ["Horror", "Thriller"];
  } else if (presetName === "hidden_gems") {
    document.getElementById("filter-watch").value = "unwatched";
    document.getElementById("filter-sort").value = "match_desc";
  }

  updatePresetUI();
  renderMovies();
}

function movieMatchesDirector(movie, directorName) {
  const target = String(directorName || "").trim().toLowerCase();
  if (!target || !movie?.director) return false;
  return String(movie.director)
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .some((d) => d === target);
}

function activateDirectorDig(directorName) {
  const clean = String(directorName || "").trim();
  if (!clean || clean === "不明") return;
  resetAllFilterControls({ preserveSavedPrefs: false });
  state.activeDirector = clean;
  setActiveMainView("browse");
  const modal = document.getElementById("movie-modal");
  if (modal && modal.open) {
    modal.close();
  }
  renderMovies();
}

function clearDirectorDig() {
  state.activeDirector = "";
  renderMovies();
}

function activateMoodTagFilter(tagName) {
  const clean = String(tagName || "").trim();
  if (!clean) return;
  clearActivePreset();
  state.activeMoodTag = state.activeMoodTag === clean ? "" : clean;
  setActiveMainView("browse");
  const modal = document.getElementById("movie-modal");
  if (modal && modal.open) {
    modal.close();
  }
  renderMovies();
}

function clearMoodTagFilter() {
  state.activeMoodTag = "";
  renderMovies();
}

function renderDirectorDigBanner() {
  const banner = document.getElementById("director-dig-banner");
  if (!banner) return;
  const dirName = String(state.activeDirector || "").trim();
  if (!dirName) {
    banner.innerHTML = "";
    banner.classList.add("hidden");
    return;
  }

  const directorMovies = state.movies.filter((m) => movieMatchesDirector(m, dirName));
  let watchedCount = 0;
  let ratingSum = 0;
  let ratedCount = 0;
  for (const m of directorMovies) {
    const w = state.watchMap[m.imdb_id];
    const isWatched = Boolean(w && (w.status === "watched" || w.my_rating != null));
    if (isWatched) watchedCount += 1;
    if (w?.my_rating != null) {
      ratingSum += Number(w.my_rating);
      ratedCount += 1;
    }
  }
  const avgText = ratedCount > 0 ? `（平均 ★${(ratingSum / ratedCount).toFixed(1)}）` : "";

  banner.innerHTML = `
    <div class="active-banner-text">
      <span>🎬 <strong>${escapeHtml(dirName)}</strong> の作品：視聴済み <strong>${watchedCount} / ${directorMovies.length}本</strong>${escapeHtml(avgText)}</span>
    </div>
    <button id="clear-director-dig-btn" type="button" class="btn btn-secondary active-banner-clear-btn">絞り込み解除</button>
  `;
  banner.classList.remove("hidden");
}

function renderMoodTagBanner(matchedCount) {
  const banner = document.getElementById("mood-tag-banner");
  if (!banner) return;
  const tag = String(state.activeMoodTag || "").trim();
  if (!tag) {
    banner.innerHTML = "";
    banner.classList.add("hidden");
    return;
  }

  banner.innerHTML = `
    <div class="active-banner-text">
      <span>🏷️ タグ絞り込み：<strong>#${escapeHtml(tag)}</strong>（${matchedCount}本）</span>
    </div>
    <button id="clear-mood-tag-btn" type="button" class="btn btn-secondary active-banner-clear-btn">解除</button>
  `;
  banner.classList.remove("hidden");
}

function normalizeSearchText(str) {
  if (typeof V7.normalizeSearchText === "function") {
    return V7.normalizeSearchText(str);
  }
  return String(str ?? "")
    .normalize("NFKC")
    .replace(/[\u30A1-\u30F6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .normalize("NFKD")
    .replace(/[\u3099\u309A]/g, "")
    .toLowerCase()
    .replace(/[・･·\-\u2010-\u2015\u2212\u30fb\uff65\s_:;,.!?/\\()[\]「」『』【】〜~：'"’‘“”＝=]+/g, "");
}

function getFilteredMovies() {
  const decade = document.getElementById("filter-decade").value;
  const year = document.getElementById("filter-year").value;
  const provider = document.getElementById("filter-provider").value;
  const slot = document.getElementById("filter-slot").value;
  const genre = document.getElementById("filter-genre").value;
  const runtimeMaxRaw = document.getElementById("filter-runtime").value;
  const runtimeMax = runtimeMaxRaw ? Number(runtimeMaxRaw) : null;
  const watch = document.getElementById("filter-watch").value;
  const countryFilter = document.getElementById("filter-country")?.value || "";
  const excludeIndia = Boolean(document.getElementById("filter-exclude-india")?.checked);
  const flatrateOnly = document.getElementById("filter-flatrate-only").checked;
  const rawQuery = document.getElementById("filter-query").value.trim();
  const normalizedQuery = normalizeSearchText(rawQuery);
  const sort = document.getElementById("filter-sort").value;

  const newlyEligibleIds = state.newlyFlatrateFilterActive
    ? new Set(getEligibleNewlyFlatrateItems().map((x) => x.movie.imdb_id))
    : null;

  const userSignals = buildUserPreferenceSignals();
  const allMatchMap = new Map();
  for (const m of state.movies) {
    if (!m || !m.imdb_id) continue;
    const ms = computeMatchScore(m, state.tasteProfile, userSignals);
    m._matchScore = ms;
    allMatchMap.set(m.imdb_id, ms);
  }

  const hiddenGemBadgeMovies =
    typeof V7.selectHiddenGems === "function"
      ? V7.selectHiddenGems(state.movies, {
          watchMap: state.watchMap,
          tasteProfile: state.tasteProfile,
          userSignals,
          matchScoreMap: allMatchMap,
          unwatchedOnly: false,
        })
      : [];
  state._hiddenGemBadgeSet = new Set(hiddenGemBadgeMovies.map((m) => m.imdb_id));

  const hiddenGemFilterIds =
    state.activePreset === "hidden_gems" && typeof V7.selectHiddenGems === "function"
      ? new Set(
          V7.selectHiddenGems(state.movies, {
            watchMap: state.watchMap,
            tasteProfile: state.tasteProfile,
            userSignals,
            matchScoreMap: allMatchMap,
            unwatchedOnly: true,
          }).map((m) => m.imdb_id)
        )
      : null;

  const filtered = state.movies.filter((m) => {
    if (newlyEligibleIds && !newlyEligibleIds.has(m.imdb_id)) return false;
    if (hiddenGemFilterIds && !hiddenGemFilterIds.has(m.imdb_id)) return false;

    if (state.activeDirector && !movieMatchesDirector(m, state.activeDirector)) return false;
    if (state.activeMoodTag) {
      const tags = Array.isArray(m.mood_tags) ? m.mood_tags : [];
      if (!tags.includes(state.activeMoodTag)) return false;
    }

    if (decade !== "all") {
      const start = parseInt(decade.slice(0, 4), 10);
      if (m.release_year < start || m.release_year > start + 9) return false;
    }
    if (year !== "all" && String(m.release_year) !== year) return false;
    if (slot !== "all") {
      if (slot.startsWith("cat:")) {
        if (m.selection_category !== slot.slice(4)) return false;
      } else if (m.selection_slot !== slot) {
        return false;
      }
    }

    if (excludeIndia && isIndianMovieClient(m)) return false;
    if (countryFilter && !matchesCountryFilter(m, countryFilter)) return false;

    const genres = m.genres || [];
    if (genre !== "all") {
      if (genre.includes("|")) {
        const multi = genre.split("|").map((s) => s.trim()).filter(Boolean);
        if (!multi.some((g) => genres.includes(g))) return false;
      } else if (!genres.includes(genre)) {
        return false;
      }
    }
    if (Array.isArray(state.presetGenres) && state.presetGenres.length > 0) {
      if (!state.presetGenres.some((pg) => genres.includes(pg))) return false;
    }

    if (runtimeMax != null) {
      if (m.runtime_minutes == null || Number(m.runtime_minutes) > runtimeMax) return false;
    }

    const jp = m.jp_providers || { flatrate: [], rent: [], buy: [] };
    const flatrate = normalizeProviderList(jp.flatrate);
    const allProv = normalizeProviderList([...flatrate, ...(jp.rent || []), ...(jp.buy || [])]);
    if (flatrateOnly && flatrate.length === 0) return false;
    if (provider === "__my_subs__") {
      if (state.mySubscriptions.length > 0) {
        const targetList = flatrateOnly ? flatrate : allProv;
        const mySubsLower = state.mySubscriptions.map((s) => normalizeProviderName(s).toLowerCase());
        const matched = targetList.some((p) => {
          const pl = String(p || "").toLowerCase();
          return mySubsLower.some((sub) => pl.includes(sub));
        });
        if (!matched) return false;
      }
    } else if (provider !== "all") {
      const targetList = flatrateOnly ? flatrate : allProv;
      const provNorm = normalizeProviderName(provider).toLowerCase();
      if (!targetList.some((p) => p.toLowerCase().includes(provNorm))) return false;
    }

    if (watch === "family_all_unwatched" || watch === "family_any_watchlist") {
      const activeUid = state.activeProfileUserId || state.user?.id || "__local__";
      const memberIds =
        state.profiles.length > 0
          ? state.profiles.map((p) => p?.user_id).filter(Boolean)
          : [activeUid];
      const effectiveMapByUser = { ...state.watchMapByUser, [activeUid]: state.watchMap };
      if (typeof V7.matchesFamilyWatchFilter === "function") {
        if (!V7.matchesFamilyWatchFilter(m.imdb_id, watch, effectiveMapByUser, memberIds)) {
          return false;
        }
      }
    } else {
      const wStatus = state.watchMap[m.imdb_id]?.status || "unwatched";
      if (watch !== "all" && wStatus !== watch) return false;
    }

    if (V7.matchesVibeFilter && !V7.matchesVibeFilter(m, state.vibeFilter)) {
      return false;
    }

    if (normalizedQuery) {
      const countryStr = getMovieCountryString(m);
      if (typeof V7.matchesMovieSearchQuery === "function") {
        if (!V7.matchesMovieSearchQuery(m, rawQuery, countryStr)) return false;
      } else {
        const haystack = normalizeSearchText(
          [
            m.title_ja,
            m.title_en,
            m.original_title,
            m.director,
            m.ai_catchcopy,
            countryStr,
            ...(m.genres || []),
            ...(m.mood_tags || []),
          ].join(" ")
        );
        if (!haystack.includes(normalizedQuery)) return false;
      }
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (sort === "match_desc") {
      if ((b._matchScore ?? 0) !== (a._matchScore ?? 0)) {
        return (b._matchScore ?? 0) - (a._matchScore ?? 0);
      }
      return (b.composite_score || 0) - (a.composite_score || 0);
    }
    if (sort === "score_desc") return (b.composite_score || 0) - (a.composite_score || 0);
    if (sort === "imdb_desc") return (b.imdb_rating || 0) - (a.imdb_rating || 0);
    if (sort === "meta_desc") return (b.metascore || 0) - (a.metascore || 0);
    if (b.release_year !== a.release_year) return b.release_year - a.release_year;
    return (a.year_rank || 99) - (b.year_rank || 99);
  });

  state.filteredMovies = filtered;
  return filtered;
}

function renderMoodTags(tags, limit = null, { compact = false } = {}) {
  const list = Array.isArray(tags) ? tags.filter(Boolean) : [];
  if (list.length === 0) return "";
  const shown = limit ? list.slice(0, limit) : list;
  const activeTag = state.activeMoodTag;
  return `<div class="mood-tags-row ${compact ? "is-compact" : ""}">${shown
    .map(
      (tag) =>
        `<button type="button" class="mood-tag ${activeTag === tag ? "is-active" : ""}" data-mood-tag="${escapeHtml(tag)}" title="「${escapeHtml(tag)}」で絞り込む">#${escapeHtml(tag)}</button>`
    )
    .join("")}</div>`;
}

function renderQuickBar(movie, watchEntry, { compact = false } = {}) {
  const status = watchEntry?.status || "unwatched";
  const myRating = watchEntry?.my_rating != null ? Number(watchEntry.my_rating) : 0;
  const isWatchlist = status === "watchlist";
  const isWatched = status === "watched";
  const readOnly = isCurrentViewReadOnly();
  const disabledAttr = readOnly ? "disabled aria-disabled=\"true\"" : "";

  const starsHtml = [1, 2, 3, 4, 5]
    .map((n) => {
      const filled = myRating >= n;
      return `<button type="button" class="quick-star-btn ${filled ? "filled" : ""}" data-quick-action="rate" data-rating="${n}" data-imdb-id="${escapeHtml(movie.imdb_id)}" aria-label="★${n}を付ける" title="${readOnly ? "閲覧専用モード" : `★${n}（視聴済み）`}" ${disabledAttr}>★</button>`;
    })
    .join("");

  return `
    <div class="card-quick-bar ${compact ? "is-compact" : ""} ${readOnly ? "is-readonly" : ""}" data-quick-bar="true">
      <div class="quick-status-group">
        <button type="button" class="quick-btn ${isWatchlist ? "active-watchlist" : ""}" data-quick-action="watchlist" data-imdb-id="${escapeHtml(movie.imdb_id)}" title="${readOnly ? "閲覧専用モード" : "観たいリストをトグル"}" ${disabledAttr}>🔖${compact ? "" : " 観たい"}</button>
        <button type="button" class="quick-btn ${isWatched ? "active-watched" : ""}" data-quick-action="watched" data-imdb-id="${escapeHtml(movie.imdb_id)}" title="${readOnly ? "閲覧専用モード" : "視聴済みをトグル"}" ${disabledAttr}>👁${compact ? "" : " 観た"}</button>
      </div>
      <div class="quick-stars-group" role="group" aria-label="ワンタッチ星評価">
        ${starsHtml}
      </div>
    </div>
  `;
}

function renderYearTabsBar() {
  const bar = document.getElementById("year-tabs-bar");
  if (!bar) return;

  const yearStats = new Map();
  let totalMovies = 0;
  let totalWatched = 0;

  for (const m of state.movies) {
    const yr = m.release_year;
    if (!yr) continue;
    totalMovies += 1;
    const w = state.watchMap[m.imdb_id];
    const isWatched = Boolean(w && (w.status === "watched" || w.my_rating != null));
    if (isWatched) totalWatched += 1;

    if (!yearStats.has(yr)) {
      yearStats.set(yr, { total: 0, watched: 0 });
    }
    const st = yearStats.get(yr);
    st.total += 1;
    if (isWatched) st.watched += 1;
  }

  const years = [...yearStats.keys()].sort((a, b) => b - a);
  const activeYear = document.getElementById("filter-year")?.value || "all";

  const tabsHtml = [
    `<button type="button" class="year-tab ${activeYear === "all" ? "active" : ""}" data-year-tab="all" aria-pressed="${activeYear === "all"}">すべて <span class="year-tab-count">(${totalWatched}/${totalMovies})</span></button>`,
    ...years.map((yr) => {
      const st = yearStats.get(yr);
      const isActive = activeYear === String(yr);
      return `<button type="button" class="year-tab ${isActive ? "active" : ""}" data-year-tab="${yr}" aria-pressed="${isActive}">${yr} <span class="year-tab-count">(${st.watched}/${st.total})</span></button>`;
    }),
  ].join("");

  bar.innerHTML = tabsHtml;
}

function getRankedMoviesList({ excludeImdbId = null } = {}) {
  const movieMap = new Map(state.movies.map((m) => [m.imdb_id, m]));
  const items = [];
  for (const [imdbId, rawEntry] of Object.entries(state.watchMap)) {
    if (excludeImdbId && imdbId === excludeImdbId) continue;
    const entry = normalizeWatchEntry(rawEntry);
    if (entry.personal_rank == null) continue;
    const movie = movieMap.get(imdbId);
    if (!movie) continue;
    items.push({ movie, watch: entry, rank: entry.personal_rank });
  }
  items.sort((a, b) => a.rank - b.rank || (b.movie.release_year || 0) - (a.movie.release_year || 0));
  return items;
}

function getUnrankedFiveStarMovies() {
  const movieMap = new Map(state.movies.map((m) => [m.imdb_id, m]));
  const items = [];
  for (const [imdbId, rawEntry] of Object.entries(state.watchMap)) {
    const entry = normalizeWatchEntry(rawEntry);
    if (Number(entry.my_rating) === 5 && entry.personal_rank == null) {
      const movie = movieMap.get(imdbId);
      if (movie) items.push(movie);
    }
  }
  items.sort((a, b) => (b.release_year || 0) - (a.release_year || 0) || (b.composite_score || 0) - (a.composite_score || 0));
  return items;
}

function updateRankingNavBadges() {
  const rankedCount = getRankedMoviesList().length;
  const resultsBadge = document.getElementById("results-ranking-count");
  if (resultsBadge) resultsBadge.textContent = String(rankedCount);

  const listSwitchBtn = document.getElementById("main-view-list-btn");
  const resultsRankBtn = document.getElementById("results-ranking-btn");
  const resultsConstBtn = document.getElementById("results-constellation-btn");

  const isBrowse = state.activeMainView === "browse";
  const isRanking = state.activeMainView === "ranking";
  const isConst = state.activeMainView === "constellation";

  if (listSwitchBtn) {
    listSwitchBtn.classList.toggle("active", isBrowse);
    listSwitchBtn.setAttribute("aria-pressed", String(isBrowse));
  }
  if (resultsRankBtn) {
    resultsRankBtn.classList.toggle("active", isRanking);
    resultsRankBtn.setAttribute("aria-pressed", String(isRanking));
  }
  if (resultsConstBtn) {
    resultsConstBtn.classList.toggle("active", isConst);
    resultsConstBtn.setAttribute("aria-pressed", String(isConst));
  }
}

function setActiveMainView(viewName) {
  if (viewName === "ranking" || viewName === "constellation") {
    state.activeMainView = viewName;
  } else {
    state.activeMainView = "browse";
  }
  const browseView = document.getElementById("browse-view");
  const rankingView = document.getElementById("ranking-view");
  const constView = document.getElementById("constellation-view");
  if (browseView) browseView.classList.toggle("hidden", state.activeMainView !== "browse");
  if (rankingView) rankingView.classList.toggle("hidden", state.activeMainView !== "ranking");
  if (constView) constView.classList.toggle("hidden", state.activeMainView !== "constellation");

  updateRankingNavBadges();
  if (state.activeMainView === "ranking") {
    renderRankingView();
  } else if (state.activeMainView === "constellation") {
    renderConstellationView();
  } else {
    renderMovies();
  }
}

function updateLastUpdatedLabel() {
  const el = document.getElementById("last-updated-label");
  if (!el) return;

  let maxTs = -Infinity;
  for (const m of state.movies) {
    if (!m || !m.updated_at) continue;
    const ts = Date.parse(m.updated_at);
    if (!Number.isNaN(ts) && ts > maxTs) {
      maxTs = ts;
    }
  }

  if (!Number.isFinite(maxTs)) {
    el.textContent = "";
    el.classList.add("hidden");
    return;
  }

  const d = new Date(maxTs);
  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(d);
  const y = parts.find((p) => p.type === "year")?.value || String(d.getFullYear());
  const mo = parts.find((p) => p.type === "month")?.value || String(d.getMonth() + 1).padStart(2, "0");
  const day = parts.find((p) => p.type === "day")?.value || String(d.getDate()).padStart(2, "0");

  el.textContent = `最終更新: ${y}/${mo}/${day}`;
  el.title = `最新同期日時: ${d.toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}`;
  el.classList.remove("hidden");
}

function updateWatchStatsSummary() {
  const el = document.getElementById("watch-stats-pill");
  if (!el) return;
  let watchedCount = 0;
  let watchlistCount = 0;
  for (const entry of Object.values(state.watchMap)) {
    if (!entry) continue;
    if (entry.status === "watched" || entry.my_rating != null) {
      watchedCount += 1;
    } else if (entry.status === "watchlist") {
      watchlistCount += 1;
    }
  }
  el.innerHTML = `
    <span class="watch-stat-chip watched">✓ 観た ${watchedCount}</span>
    <span class="watch-stat-chip watchlist">🔖 観たい ${watchlistCount}</span>
  `;
}

function renderListRow(m) {
  const w = state.watchMap[m.imdb_id];
  const isWatched = w?.status === "watched";
  const isWatchlist = w?.status === "watchlist";
  const personalRank = normalizePersonalRank(w?.personal_rank);
  const flatrate = normalizeProviderList(m.jp_providers?.flatrate).slice(0, 2);
  const displayTitle = getDisplayTitle(m);
  const matchScore = m._matchScore != null ? m._matchScore : computeMatchScore(m);
  const isHighMatch = matchScore >= 85;
  const isHiddenGem = Boolean(state._hiddenGemBadgeSet?.has(m.imdb_id));
  const voteText = typeof V7.formatVoteCountJa === "function" ? V7.formatVoteCountJa(m.imdb_votes) : "";
  const catchcopyText = m.ai_catchcopy ? String(m.ai_catchcopy).trim() : "";
  const rowClasses = [
    "movie-list-row",
    isWatched ? "is-watched" : "",
    isWatchlist ? "is-watchlist" : "",
    isHighMatch ? "is-high-match" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return `
    <article class="${rowClasses}" data-imdb-id="${escapeHtml(m.imdb_id)}">
      <div class="list-thumb-wrap">
        ${renderPosterImageOrFallback(m, { variant: "thumb" })}
      </div>
      <div class="list-main">
        <div class="list-meta-line">
          <span class="list-year-rank">${m.release_year} · #${m.year_rank}</span>
          <span class="list-match-chip">マッチ ${matchScore}%</span>
          ${isHiddenGem ? `<span class="badge badge-hidden-gem">💎隠れた名作</span>` : ""}
          ${personalRank != null ? `<span class="badge badge-personal-rank">🏆 歴代${personalRank}位</span>` : ""}
          ${flatrate.map((p) => `<span class="badge badge-flatrate">${escapeHtml(p)}</span>`).join("")}
        </div>
        <h2 class="list-title">${escapeHtml(displayTitle)}</h2>
        ${catchcopyText ? `<div class="card-catchcopy">${escapeHtml(catchcopyText)}</div>` : ""}
        <div class="list-sub">${escapeHtml(m.title_en)}${m.runtime_minutes ? ` · ${m.runtime_minutes}分` : ""} · 総合 ${Number(m.composite_score).toFixed(1)}${voteText ? ` · 👥 ${escapeHtml(voteText)}` : ""}</div>
        ${renderMoodTags(m.mood_tags, 2, { compact: true })}
      </div>
      <div class="list-quick-col">
        ${renderQuickBar(m, w, { compact: true })}
      </div>
    </article>
  `;
}

function renderMovies() {
  const list = getFilteredMovies();
  const grid = document.getElementById("movies-grid");
  const rcEl = document.getElementById("results-count");
  if (rcEl) {
    rcEl.innerHTML = `<span class="rc-num">${list.length}</span><span class="rc-full">本表示中（全${state.movies.length}本）</span><span class="rc-short">/${state.movies.length}本</span>`;
  }
  renderNewlyFlatrateBanner();
  renderDirectorDigBanner();
  renderMoodTagBanner(list.length);
  updateWatchStatsSummary();
  updateLastUpdatedLabel();
  updateRankingNavBadges();
  updateActiveFiltersBadge();
  renderYearTabsBar();
  renderTasteAnalyticsDashboard();
  if (state.activeMainView === "ranking") {
    renderRankingView();
  } else if (state.activeMainView === "constellation") {
    renderConstellationView();
  }

  grid.classList.toggle("is-list-mode", state.viewMode === "list");

  if (list.length === 0) {
    grid.innerHTML = `<p class="empty-state">条件に一致する映画がありません。フィルタを緩めてお試しください。</p>`;
    return;
  }

  if (state.viewMode === "list") {
    grid.innerHTML = list.map(renderListRow).join("");
    attachPosterErrorHandlers(grid);
    return;
  }

  grid.innerHTML = list
    .map((m) => {
      const w = state.watchMap[m.imdb_id];
      const isWatched = w?.status === "watched";
      const isWatchlist = w?.status === "watchlist";
      const personalRank = normalizePersonalRank(w?.personal_rank);
      const flatrate = normalizeProviderList(m.jp_providers?.flatrate).slice(0, 2);
      const displayTitle = getDisplayTitle(m);
      const slotClass =
        m.selection_slot === "top12"
          ? "slot-top12"
          : m.selection_category === "観客カルト枠"
            ? "slot-cult"
            : m.selection_category === "邦画実写枠" || m.selection_category === "日本映画枠" || m.selection_category === "邦画・非英語圏クラシック枠"
              ? "slot-japan"
              : m.selection_category === "日本アニメ枠"
                ? "slot-jp-anime"
                : m.selection_category === "オスカー作品賞枠"
                  ? "slot-oscar"
                  : m.selection_category === "推し監督枠"
                    ? "slot-favdir"
                    : "slot-genre";
      const slotLabel =
        m.selection_category === "観客カルト枠"
          ? "🔥 観客カルト枠"
          : m.selection_category === "邦画実写枠"
            ? "🇯🇵 邦画実写枠"
            : m.selection_category === "日本アニメ枠"
              ? "🎌 日本アニメ枠"
              : m.selection_category === "日本映画枠"
                ? "🇯🇵 日本映画枠"
                : m.selection_category === "邦画・非英語圏クラシック枠"
                  ? "🌏 クラシック名作枠"
                  : m.selection_category === "オスカー作品賞枠"
                    ? "🏆 オスカー作品賞枠"
                    : m.selection_category === "推し監督枠"
                      ? "⭐ 推し監督枠"
                      : m.selection_category;
      const matchScore = m._matchScore != null ? m._matchScore : computeMatchScore(m);
      const isHighMatch = matchScore >= 85;
      const isHiddenGem = Boolean(state._hiddenGemBadgeSet?.has(m.imdb_id));
      const voteText = typeof V7.formatVoteCountJa === "function" ? V7.formatVoteCountJa(m.imdb_votes) : "";
      const catchcopyText = m.ai_catchcopy ? String(m.ai_catchcopy).trim() : "";

      const ribbonHtml = isWatched
        ? `<span class="watched-ribbon">✓ WATCHED${w?.my_rating ? ` ★${w.my_rating}` : ""}</span>`
        : isWatchlist
          ? `<span class="watchlist-ribbon">🔖 観たい</span>`
          : "";

      const statusBadge = isWatched
        ? `<span class="badge badge-status">視聴済み${w.my_rating ? ` ★${w.my_rating}` : ""}</span>`
        : isWatchlist
          ? `<span class="badge badge-status-watchlist">観たい</span>`
          : "";

      const rankBadge = personalRank != null ? `<span class="badge badge-personal-rank">🏆 ${personalRank}位</span>` : "";
      const gemBadge = isHiddenGem ? `<span class="badge badge-hidden-gem" title="投票数少なめ×高評価×高マッチ">💎隠れた名作</span>` : "";

      const cardClasses = [
        "movie-card",
        isWatched ? "is-watched" : "",
        isWatchlist ? "is-watchlist" : "",
        isHighMatch ? "is-high-match" : "",
      ]
        .filter(Boolean)
        .join(" ");

      return `
        <article class="${cardClasses}" data-imdb-id="${escapeHtml(m.imdb_id)}">
          <div class="poster-wrap">
            ${renderPosterImageOrFallback(m, { variant: "card", imgClass: "card-poster" })}
            <span class="score-pill">${Number(m.composite_score).toFixed(1)}</span>
            <span class="slot-pill ${slotClass}">${escapeHtml(slotLabel)}</span>
            <div class="poster-bottom-badges">
              <span class="match-pill" title="あなたへのマッチ度">マッチ ${matchScore}%</span>
              ${ribbonHtml}
            </div>
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span>${m.release_year}年 · #${m.year_rank}</span>
              <span>${m.runtime_minutes ? `${m.runtime_minutes}分` : ""}</span>
            </div>
            <h2 class="card-title">${escapeHtml(displayTitle)}</h2>
            ${catchcopyText ? `<div class="card-catchcopy" title="${escapeHtml(catchcopyText)}">${escapeHtml(catchcopyText)}</div>` : ""}
            <div class="card-en">${escapeHtml(m.title_en)}</div>
            <div class="metrics-row">
              <span class="metric-chip">IMDb ${m.imdb_rating ?? "-"}</span>
              ${m.metascore != null ? `<span class="metric-chip">Meta ${m.metascore}</span>` : ""}
              ${m.rt_score != null ? `<span class="metric-chip">RT ${m.rt_score}%</span>` : ""}
              ${voteText ? `<span class="metric-chip metric-votes" title="IMDb投票数">👥 ${escapeHtml(voteText)}</span>` : ""}
            </div>
            ${renderMoodTags(m.mood_tags, 2)}
            <div class="providers-row">
              ${gemBadge}
              ${rankBadge}
              ${flatrate.map((p) => `<span class="badge badge-flatrate">${escapeHtml(p)}</span>`).join("")}
              ${statusBadge}
            </div>
          </div>
          ${renderQuickBar(m, w)}
        </article>
      `;
    })
    .join("");
  attachPosterErrorHandlers(grid);
}

function isMissingColumnError(error, columnName) {
  if (!error) return false;
  const code = String(error.code || "");
  const msg = String(error.message || "").toLowerCase();
  const details = String(error.details || "").toLowerCase();
  const target = columnName.toLowerCase();
  if (code === "PGRST204" || code === "42703") {
    return msg.includes(target) || details.includes(target);
  }
  return msg.includes(target) && (msg.includes("column") || msg.includes("schema cache"));
}

function notifyMissingColumnHintOnce(omittedColumns) {
  if (!Array.isArray(omittedColumns) || omittedColumns.length === 0) return;
  if (state.hasShownMissingColumnHint) return;
  state.hasShownMissingColumnHint = true;
  showToast(
    "※DBに新カラム未追加のため順位/視聴日はブラウザに保存しました（schema.sqlのALTER文でDB同期可）",
    { durationMs: 5200 }
  );
}

function requireLoginForRankingAction() {
  if (!state.isDemo && !state.user?.id) {
    showToast("順位を保存するにはログインしてください", {
      actionLabel: "ログイン",
      onAction: openAuthModal,
      durationMs: 4200,
    });
    openAuthModal();
    return false;
  }
  if (isCurrentViewReadOnly()) {
    showToast("他のメンバーのリスト閲覧中は編集できません");
    return false;
  }
  return true;
}

function buildPerUserUpsertRow(userId, imdbId, normalized) {
  const fields = {
    status: normalized.status,
    my_rating: normalized.my_rating,
    personal_rank: normalized.personal_rank,
    watched_at: normalized.watched_at,
    impression_tags: normalized.impression_tags,
    memo: normalized.memo ? String(normalized.memo) : null,
    updated_at: normalized.updated_at || new Date().toISOString(),
  };
  if (typeof V7.buildWatchStatusUpsertPayload === "function") {
    return V7.buildWatchStatusUpsertPayload(userId, imdbId, fields);
  }
  if (!userId || !imdbId) {
    throw new Error("user_id and imdb_id are required");
  }
  return { ...fields, user_id: userId, imdb_id: imdbId };
}

async function upsertWatchStatus(payload) {
  if (isCurrentViewReadOnly()) {
    return { error: new Error("他のメンバーのリスト閲覧中は編集できません"), mode: "readonly", omittedColumns: [] };
  }

  const normalized = normalizeWatchEntry(payload);

  if (state.isDemo) {
    saveImpressionTagsCache(payload.imdb_id, normalized.impression_tags);
    savePersonalRankCacheEntry(payload.imdb_id, normalized.personal_rank);
    saveWatchedAtCacheEntry(payload.imdb_id, normalized.watched_at);
    state.watchMap[payload.imdb_id] = normalized;
    saveLocalWatchMap(state.watchMap);
    return { error: null, mode: "local", omittedColumns: [] };
  }

  // 未ログイン（かつデフォルトメンバー閲覧）時のみブラウザ(localStorage)へ一時保存
  if (!state.user?.id) {
    saveImpressionTagsCache(payload.imdb_id, normalized.impression_tags);
    savePersonalRankCacheEntry(payload.imdb_id, normalized.personal_rank);
    saveWatchedAtCacheEntry(payload.imdb_id, normalized.watched_at);
    state.watchMap[payload.imdb_id] = normalized;
    saveLocalWatchEntry(payload.imdb_id, normalized);
    return { error: null, mode: "local", omittedColumns: [] };
  }

  const uid = state.user.id;
  if (!state.watchMapByUser[uid]) state.watchMapByUser[uid] = {};
  state.watchMapByUser[uid][payload.imdb_id] = normalized;
  state.watchMap[payload.imdb_id] = normalized;

  const rowPayload = buildPerUserUpsertRow(uid, payload.imdb_id, normalized);
  const { error, omittedColumns } = await upsertWatchRowsWithColumnFallback([rowPayload]);

  if (error) {
    console.error("user_watch_status保存エラー:", error);
    return { error, mode: "error", omittedColumns: omittedColumns || [] };
  }

  return { error: null, mode: "cloud", omittedColumns: omittedColumns || [] };
}

async function persistWatchEntriesBatch(entries) {
  if (!Array.isArray(entries) || entries.length === 0) {
    return { error: null, mode: "local", omittedColumns: [] };
  }
  if (isCurrentViewReadOnly()) {
    return { error: new Error("他のメンバーのリスト閲覧中は編集できません"), mode: "readonly", omittedColumns: [] };
  }

  const nowIso = new Date().toISOString();
  const normalizedList = entries.map((item) => {
    const norm = normalizeWatchEntry({ ...item, updated_at: item.updated_at || nowIso });
    state.watchMap[norm.imdb_id] = norm;
    return norm;
  });

  if (state.isDemo) {
    for (const norm of normalizedList) {
      saveImpressionTagsCache(norm.imdb_id, norm.impression_tags);
      savePersonalRankCacheEntry(norm.imdb_id, norm.personal_rank);
      saveWatchedAtCacheEntry(norm.imdb_id, norm.watched_at);
    }
    saveLocalWatchMap(state.watchMap);
    return { error: null, mode: "local", omittedColumns: [] };
  }

  if (!state.user?.id) {
    const localMap = loadLocalWatchMap();
    for (const norm of normalizedList) {
      saveImpressionTagsCache(norm.imdb_id, norm.impression_tags);
      savePersonalRankCacheEntry(norm.imdb_id, norm.personal_rank);
      saveWatchedAtCacheEntry(norm.imdb_id, norm.watched_at);
      localMap[norm.imdb_id] = norm;
    }
    saveLocalWatchMap(localMap);
    return { error: null, mode: "local", omittedColumns: [] };
  }

  const uid = state.user.id;
  if (!state.watchMapByUser[uid]) state.watchMapByUser[uid] = {};
  for (const norm of normalizedList) {
    state.watchMapByUser[uid][norm.imdb_id] = norm;
  }

  const payloads = normalizedList.map((norm) => buildPerUserUpsertRow(uid, norm.imdb_id, norm));
  const { error, omittedColumns } = await upsertWatchRowsWithColumnFallback(payloads);
  if (error) {
    console.error("user_watch_status一括保存エラー:", error);
    return { error, mode: "error", omittedColumns: omittedColumns || [] };
  }

  return { error: null, mode: "cloud", omittedColumns: omittedColumns || [] };
}

async function applyRankedOrder(orderedImdbIds, removedImdbIds = []) {
  if (isCurrentViewReadOnly()) {
    return { error: new Error("閲覧専用モードです"), mode: "readonly", omittedColumns: [] };
  }
  const movieMap = new Map(state.movies.map((m) => [m.imdb_id, m]));
  const updatedEntries = [];
  const nowIso = new Date().toISOString();
  const todayStr = getTodayDateString();

  orderedImdbIds.forEach((imdbId, idx) => {
    if (!movieMap.has(imdbId)) return;
    const prev = normalizeWatchEntry(state.watchMap[imdbId]);
    const nextStatus = "watched";
    const nextRank = idx + 1;
    const nextWatchedAt = prev.watched_at || (state.unknownWatchedDate ? null : todayStr);
    updatedEntries.push({
      ...prev,
      imdb_id: imdbId,
      status: nextStatus,
      personal_rank: nextRank,
      watched_at: nextWatchedAt,
      updated_at: nowIso,
    });
  });

  for (const imdbId of removedImdbIds) {
    const prev = normalizeWatchEntry(state.watchMap[imdbId]);
    updatedEntries.push({
      ...prev,
      imdb_id: imdbId,
      personal_rank: null,
      updated_at: nowIso,
    });
  }

  for (const entry of updatedEntries) {
    const norm = normalizeWatchEntry(entry);
    state.watchMap[entry.imdb_id] = norm;
    if (state.user?.id) {
      if (!state.watchMapByUser[state.user.id]) state.watchMapByUser[state.user.id] = {};
      state.watchMapByUser[state.user.id][entry.imdb_id] = norm;
    } else {
      savePersonalRankCacheEntry(entry.imdb_id, entry.personal_rank);
      saveWatchedAtCacheEntry(entry.imdb_id, entry.watched_at);
    }
  }

  renderMovies();
  return persistWatchEntriesBatch(updatedEntries);
}

function notifyLocalSaveOnce() {
  if (state.isDemo) {
    if (!state.hasShownOfflineSaveHint) {
      state.hasShownOfflineSaveHint = true;
      showToast("ブラウザに保存しました");
    }
    return;
  }
  showToast("ブラウザに一時保存しました（クラウド同期するにはログイン）", {
    actionLabel: "ログイン",
    onAction: openAuthModal,
    durationMs: 3600,
  });
}

async function handleQuickAction(action, imdbId, ratingValue = null) {
  if (isCurrentViewReadOnly()) {
    showToast("他のメンバーのリスト閲覧中は編集できません");
    return;
  }

  const prev = normalizeWatchEntry(state.watchMap[imdbId]);
  let nextStatus = prev.status;
  let nextRating = prev.my_rating;
  let nextWatchedAt = prev.watched_at;

  if (action === "watchlist") {
    nextStatus = prev.status === "watchlist" ? "unwatched" : "watchlist";
    if (nextStatus === "unwatched") {
      nextRating = prev.my_rating;
    }
  } else if (action === "watched") {
    if (prev.status === "watched") {
      nextStatus = "unwatched";
      nextRating = null;
      nextWatchedAt = null;
    } else {
      nextStatus = "watched";
      if (state.unknownWatchedDate) {
        nextWatchedAt = prev.watched_at || null;
      } else {
        nextWatchedAt = prev.watched_at || getTodayDateString();
      }
    }
  } else if (action === "rate") {
    nextStatus = "watched";
    nextRating = Number(ratingValue);
    if (state.unknownWatchedDate) {
      nextWatchedAt = prev.watched_at || null;
    } else {
      nextWatchedAt = prev.watched_at || getTodayDateString();
    }
  }

  const payload = {
    imdb_id: imdbId,
    status: nextStatus,
    my_rating: nextRating,
    personal_rank: prev.personal_rank,
    watched_at: nextWatchedAt,
    impression_tags: prev.impression_tags || [],
    memo: prev.memo ? prev.memo : null,
    updated_at: new Date().toISOString(),
  };

  // Optimistic UI: 先に状態を更新して即座に再描画
  const norm = normalizeWatchEntry(payload);
  state.watchMap[imdbId] = norm;
  if (state.user?.id) {
    if (!state.watchMapByUser[state.user.id]) state.watchMapByUser[state.user.id] = {};
    state.watchMapByUser[state.user.id][imdbId] = norm;
  } else {
    saveLocalWatchEntry(imdbId, payload);
    savePersonalRankCacheEntry(imdbId, payload.personal_rank);
    saveWatchedAtCacheEntry(imdbId, payload.watched_at, { explicitClear: payload.watched_at == null });
  }
  renderMovies();

  const { error, mode } = await upsertWatchStatus(payload);
  if (error) {
    showToast(`クラウド保存エラー: ${error.message || "RLS権限/通信エラー"}`, {
      actionLabel: state.user?.id ? null : "ログイン",
      onAction: state.user?.id ? null : openAuthModal,
      durationMs: 4800,
    });
    return;
  }

  // ★5ワンタッチ評価時は控えめなアクション付きトーストで2択バトルへの導線を表示
  if (action === "rate" && nextRating === 5) {
    const movie = state.movies.find((m) => m.imdb_id === imdbId);
    const title = movie ? getDisplayTitle(movie) : "この作品";
    showToast(`『${title}』を★5にしました`, {
      actionLabel: "⚔️ 順位を決める",
      onAction: () => startBattleForMovie(imdbId),
      durationMs: 6000,
    });
    return;
  }

  if (mode === "local") {
    notifyLocalSaveOnce();
  }
}

/* ============================================================================
   ⚔️ 2択バトル（二分探索）ランキングモーダル
   ============================================================================ */

function buildBattleCardHtml(movie, roleLabel, roleSub, sideKey, rankBadgeText = null) {
  const posterHtml = renderPosterImageOrFallback(movie, { variant: "battle", imgClass: "battle-poster" });

  const w = normalizeWatchEntry(state.watchMap[movie.imdb_id]);
  const ratingChip = w.my_rating != null ? `<span class="battle-star-chip">★${w.my_rating}</span>` : "";

  return `
    <div class="battle-card ${sideKey === "challenger" ? "battle-card-challenger" : "battle-card-opponent"}">
      <div class="battle-card-role-row">
        <span class="battle-role-badge">${escapeHtml(roleLabel)}</span>
        ${rankBadgeText ? `<span class="battle-rank-pill">${escapeHtml(rankBadgeText)}</span>` : ""}
      </div>
      <div class="battle-poster-box">${posterHtml}</div>
      <div class="battle-card-info">
        <h3 class="battle-card-title">${escapeHtml(getDisplayTitle(movie))}</h3>
        <div class="battle-card-meta">${movie.release_year || ""}年${movie.director ? ` / ${escapeHtml(movie.director)}` : ""}</div>
        <div class="battle-card-sub">
          ${ratingChip}
          ${roleSub ? `<span class="battle-role-sub">${escapeHtml(roleSub)}</span>` : ""}
        </div>
      </div>
      <button type="button" class="btn btn-primary battle-pick-btn" data-battle-pick="${sideKey}">👆 こっちが上！</button>
    </div>
  `;
}

function renderBattleModal() {
  const b = state.battle;
  const body = document.getElementById("battle-modal-body");
  if (!b || !body) return;

  const target = b.targetMovie;
  const queueRemaining = b.queue.length;

  if (b.phase === "result") {
    const nextMovie = queueRemaining > 0 ? b.queue[0] : null;
    const posterHtml = renderPosterImageOrFallback(target, { variant: "battle", imgClass: "battle-result-poster" });

    body.innerHTML = `
      <div class="modal-header battle-modal-header">
        <div>
          <h2>⚔️ 2択バトル結果</h2>
          <p class="battle-subtitle">歴代マイランキングを更新しました</p>
        </div>
        <button type="button" class="icon-close" data-close-modal="battle-modal" aria-label="閉じる">&times;</button>
      </div>
      <div class="battle-result-box">
        <div class="battle-result-crown">🏆 歴代 ${b.decidedRank}位 に決定！</div>
        <div class="battle-result-movie">
          <div class="battle-result-poster-wrap">${posterHtml}</div>
          <div class="battle-result-info">
            <h3>${escapeHtml(getDisplayTitle(target))}</h3>
            <p>${target.release_year}年 / 監督: ${escapeHtml(target.director || "不明")}</p>
            <p class="battle-result-total">現在 ${getRankedMoviesList().length}作品がランクイン中</p>
          </div>
        </div>
        <div class="battle-result-actions">
          ${
            nextMovie
              ? `<button type="button" class="btn btn-primary" data-battle-next="true">⚔️ 次の作品の順位を決める (残り${queueRemaining}本)</button>`
              : ""
          }
          <button type="button" class="btn btn-secondary" data-battle-open-ranking="true">🏆 マイランキングを見る</button>
          <button type="button" class="btn btn-ghost" data-close-modal="battle-modal">閉じる</button>
        </div>
      </div>
    `;
    attachPosterErrorHandlers(body);
    return;
  }

  const mid = Math.floor((b.low + b.high) / 2);
  const opponentEntry = b.ranked[mid];
  const opponent = opponentEntry.movie;
  const estRemaining = Math.max(1, Math.ceil(Math.log2(b.high - b.low + 1)));

  body.innerHTML = `
    <div class="modal-header battle-modal-header">
      <div>
        <h2>⚔️ 2択バトル（どっちが上？）</h2>
        <div class="battle-progress-bar">
          <span class="battle-progress-chip">第 ${b.step} 戦</span>
          <span class="battle-progress-chip battle-progress-remain">あと最大 ${estRemaining} 回で決定</span>
          ${queueRemaining > 0 ? `<span class="battle-progress-chip battle-progress-queue">連続待機 残り${queueRemaining}本</span>` : ""}
        </div>
      </div>
      <button type="button" class="icon-close" data-close-modal="battle-modal" aria-label="閉じる">&times;</button>
    </div>

    <div class="battle-arena">
      ${buildBattleCardHtml(target, "挑戦者", "今回順位を決める", "challenger", `現在 ${b.low + 1}〜${b.high + 1}位 付近`)}
      <div class="battle-vs-divider" aria-hidden="true"><span>VS</span></div>
      ${buildBattleCardHtml(opponent, "対戦相手", "ランク済み作品", "opponent", `暫定 ${mid + 1}位`)}
    </div>

    <div class="battle-modal-footer">
      <span class="battle-hint">※ 選んだ方がより上位（1位側）になります</span>
      <button type="button" class="btn btn-ghost" data-close-modal="battle-modal">中断して閉じる</button>
    </div>
  `;
  attachPosterErrorHandlers(body);
}

async function finalizeBattlePlacement(insertIndex) {
  const b = state.battle;
  if (!b || b.isSaving) return;
  b.isSaving = true;

  const newOrderIds = b.ranked.map((item) => item.movie.imdb_id);
  newOrderIds.splice(insertIndex, 0, b.targetMovie.imdb_id);

  b.decidedRank = insertIndex + 1;
  b.phase = "result";

  // 参加時にwatchedでなければ自動でwatched & watched_atをセット（視聴日不明モード時はnullのまま）
  const prevTarget = normalizeWatchEntry(state.watchMap[b.targetMovie.imdb_id]);
  const nextWatchedAt = prevTarget.watched_at || (state.unknownWatchedDate ? null : getTodayDateString());
  state.watchMap[b.targetMovie.imdb_id] = normalizeWatchEntry({
    ...prevTarget,
    imdb_id: b.targetMovie.imdb_id,
    status: "watched",
    personal_rank: b.decidedRank,
    watched_at: nextWatchedAt,
  });

  renderBattleModal();
  const { error } = await applyRankedOrder(newOrderIds);
  b.isSaving = false;
  if (error) {
    showToast(`クラウド保存エラー（ブラウザに保存済み）: ${error.message || "RLS権限/通信エラー"}`, {
      durationMs: 4500,
    });
  }
}

async function handleBattleChoice(sideKey) {
  const b = state.battle;
  if (!b || b.phase !== "compare" || b.isSaving) return;

  const mid = Math.floor((b.low + b.high) / 2);
  if (sideKey === "challenger") {
    b.high = mid;
  } else if (sideKey === "opponent") {
    b.low = mid + 1;
  } else {
    return;
  }

  if (b.low >= b.high) {
    await finalizeBattlePlacement(b.low);
  } else {
    b.step += 1;
    renderBattleModal();
  }
}

function startBattleForMovie(imdbId, queueIds = []) {
  if (!requireLoginForRankingAction()) return;

  const targetMovie = state.movies.find((m) => m.imdb_id === imdbId);
  if (!targetMovie) return;

  // 既存のランク済み作品（対象映画自身を除く）を昇順取得し、1..Nとして扱う
  const ranked = getRankedMoviesList({ excludeImdbId: imdbId });
  const remainingQueue = (Array.isArray(queueIds) ? queueIds : [])
    .filter((id) => id && id !== imdbId)
    .map((id) => state.movies.find((m) => m.imdb_id === id))
    .filter(Boolean);

  const n = ranked.length;
  state.battle = {
    targetMovie,
    ranked,
    low: 0,
    high: n,
    step: 1,
    totalEstimatedSteps: n > 0 ? Math.max(1, Math.ceil(Math.log2(n + 1))) : 0,
    queue: remainingQueue,
    phase: n === 0 ? "result" : "compare",
    decidedRank: 1,
    isSaving: false,
  };

  const modal = document.getElementById("battle-modal");
  if (modal && !modal.open) {
    modal.showModal();
  }

  if (n === 0) {
    finalizeBattlePlacement(0);
  } else {
    renderBattleModal();
  }
}

function startBatchFiveStarBattle() {
  if (!requireLoginForRankingAction()) return;

  const unranked = getUnrankedFiveStarMovies();
  if (unranked.length === 0) {
    showToast("未ランクの★5作品はありません。");
    return;
  }
  const [first, ...rest] = unranked;
  startBattleForMovie(
    first.imdb_id,
    rest.map((m) => m.imdb_id)
  );
}

/* ============================================================================
   🏆 マイランキング & 📅 年間鑑賞ログ ビュー
   ============================================================================ */

function getEffectiveWatchedDate(watchEntry) {
  if (!watchEntry) return null;
  return normalizeWatchedAt(watchEntry.watched_at);
}

function renderAnnualLogView() {
  const container = document.getElementById("annual-log-content");
  if (!container) return;

  const movieMap = new Map(state.movies.map((m) => [m.imdb_id, m]));
  const watchedLogs = [];

  for (const [imdbId, rawEntry] of Object.entries(state.watchMap)) {
    const entry = normalizeWatchEntry(rawEntry);
    if (entry.status !== "watched" && entry.my_rating == null) continue;
    const movie = movieMap.get(imdbId);
    if (!movie) continue;
    const effectiveDate = getEffectiveWatchedDate(entry);
    const logYear = effectiveDate ? effectiveDate.slice(0, 4) : "不明";
    watchedLogs.push({
      movie,
      watch: entry,
      effectiveDate,
      logYear,
    });
  }

  // 年ごとの集計
  const yearCounts = new Map();
  for (const item of watchedLogs) {
    yearCounts.set(item.logYear, (yearCounts.get(item.logYear) || 0) + 1);
  }
  const sortedYears = [...yearCounts.keys()].sort((a, b) => {
    if (a === "不明") return 1;
    if (b === "不明") return -1;
    return Number(b) - Number(a);
  });

  if (
    state.selectedLogYear !== "all" &&
    !yearCounts.has(state.selectedLogYear)
  ) {
    state.selectedLogYear = "all";
  }

  const targetLogs = watchedLogs
    .filter((item) => state.selectedLogYear === "all" || item.logYear === state.selectedLogYear)
    .sort((a, b) => {
      const da = a.effectiveDate || "0000-00-00";
      const db = b.effectiveDate || "0000-00-00";
      if (db !== da) return db.localeCompare(da);
      return (b.watch.my_rating || 0) - (a.watch.my_rating || 0);
    });

  // サマリー集計
  const totalWatched = targetLogs.length;
  const ratedItems = targetLogs.filter((x) => x.watch.my_rating != null);
  const avgStar =
    ratedItems.length > 0
      ? (ratedItems.reduce((acc, x) => acc + Number(x.watch.my_rating), 0) / ratedItems.length).toFixed(2)
      : "-";
  const fiveStarCount = ratedItems.filter((x) => Number(x.watch.my_rating) === 5).length;

  const genreCounts = new Map();
  for (const item of targetLogs) {
    for (const g of item.movie.genres || []) {
      genreCounts.set(g, (genreCounts.get(g) || 0) + 1);
    }
  }
  const topGenres = [...genreCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3);

  const yearTabsHtml = [
    `<button type="button" class="log-year-tab ${state.selectedLogYear === "all" ? "active" : ""}" data-log-year="all">すべて <span>(${watchedLogs.length}本)</span></button>`,
    ...sortedYears.map((yr) => {
      const cnt = yearCounts.get(yr) || 0;
      const label = yr === "不明" ? "日付未設定" : `${yr}年`;
      const active = state.selectedLogYear === yr;
      return `<button type="button" class="log-year-tab ${active ? "active" : ""}" data-log-year="${escapeHtml(yr)}">${escapeHtml(label)} <span>(${cnt}本)</span></button>`;
    }),
  ].join("");

  const topGenresHtml =
    topGenres.length > 0
      ? topGenres.map(([g, c]) => `<span class="log-genre-chip">${escapeHtml(g)} (${c})</span>`).join("")
      : `<span class="tg-empty-hint">-</span>`;

  const logsListHtml =
    targetLogs.length > 0
      ? targetLogs
          .map(({ movie: m, watch: w, effectiveDate }) => {
            const dateBadge = effectiveDate ? effectiveDate.replaceAll("-", "/") : "📅 日付未設定";
            const isUnset = !effectiveDate;
            const tags = w.impression_tags || [];
            const memoPreview = w.memo ? String(w.memo).trim() : "";
            const displayTitle = getDisplayTitle(m);
            return `
              <article class="annual-log-row" data-ranking-detail="${escapeHtml(m.imdb_id)}">
                <div class="log-date-col">
                  <span class="log-date-badge ${isUnset ? "is-unset" : ""}" title="${isUnset ? "視聴日未設定（タップして日付を設定できます）" : "視聴日"}">${escapeHtml(dateBadge)}</span>
                </div>
                <div class="log-thumb-wrap">
                  ${renderPosterImageOrFallback(m, { variant: "thumb" })}
                </div>
                <div class="log-row-main">
                  <div class="log-row-title-line">
                    <h3 class="log-row-title">${escapeHtml(displayTitle)}</h3>
                    <span class="log-release-year">(${m.release_year})</span>
                    ${w.my_rating != null ? `<span class="ranking-star-pill">★${w.my_rating}</span>` : ""}
                    ${w.personal_rank != null ? `<span class="badge badge-personal-rank">🏆 ${w.personal_rank}位</span>` : ""}
                  </div>
                  ${
                    tags.length > 0
                      ? `<div class="log-row-chips">${tags.map((t) => `<span class="ranking-imp-chip">${escapeHtml(t)}</span>`).join("")}</div>`
                      : ""
                  }
                  ${memoPreview ? `<p class="log-row-memo">${escapeHtml(memoPreview)}</p>` : ""}
                </div>
              </article>
            `;
          })
          .join("")
      : `
        <div class="ranking-empty-card">
          <div class="ranking-empty-icon">📅</div>
          <h3>この期間の鑑賞ログはまだありません</h3>
          <p>映画を「👁 観た」や「★1〜5」で記録すると、視聴日が自動で記録されてここに時系列で並びます。</p>
        </div>
      `;

  container.innerHTML = `
    <div class="log-filter-bar">
      <div class="log-year-tabs">${yearTabsHtml}</div>
    </div>
    <div class="log-summary-grid">
      <div class="log-stat-card">
        <div class="log-stat-label">視聴本数</div>
        <div class="log-stat-value">${totalWatched}<span>本</span></div>
      </div>
      <div class="log-stat-card">
        <div class="log-stat-label">平均★評価</div>
        <div class="log-stat-value">${avgStar === "-" ? "-" : `★${avgStar}`}</div>
      </div>
      <div class="log-stat-card">
        <div class="log-stat-label">★5 傑作</div>
        <div class="log-stat-value">${fiveStarCount}<span>本</span></div>
      </div>
      <div class="log-stat-card log-stat-genres">
        <div class="log-stat-label">よく観たジャンル TOP3</div>
        <div class="log-top-genres">${topGenresHtml}</div>
      </div>
    </div>
    <div class="annual-log-list">${logsListHtml}</div>
  `;
  attachPosterErrorHandlers(container);
}

function switchRankingTab(tabName) {
  state.activeRankingTab = tabName === "log" ? "log" : "best";
  document.querySelectorAll(".ranking-subtab[data-ranking-tab]").forEach((btn) => {
    const active = btn.dataset.rankingTab === state.activeRankingTab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  const bestPanel = document.getElementById("ranking-best-panel");
  const logPanel = document.getElementById("ranking-log-panel");
  if (bestPanel) bestPanel.classList.toggle("hidden", state.activeRankingTab !== "best");
  if (logPanel) logPanel.classList.toggle("hidden", state.activeRankingTab !== "log");

  const titleEl = document.getElementById("ranking-page-title");
  if (titleEl) {
    titleEl.textContent =
      state.activeRankingTab === "log" ? "📅 年間鑑賞ログ" : "🏆 マイランキング（歴代ベスト）";
  }
  renderRankingView();
}

function renderRankingView() {
  const rankedList = getRankedMoviesList();
  const unrankedFiveStars = getUnrankedFiveStarMovies();

  const subtitleEl = document.getElementById("ranking-subtitle");
  if (subtitleEl) {
    if (state.activeRankingTab === "log") {
      subtitleEl.textContent = "視聴日ごとの鑑賞履歴・サマリー（行をタップして視聴日やメモを編集できます）";
    } else {
      subtitleEl.textContent =
        rankedList.length > 0
          ? `現在 ${rankedList.length}作品を順位付け済み（↑↓で微調整・⚔️ 再戦で順位を決め直せます）`
          : "まだランクインした作品がありません。★5評価や詳細画面から2択バトルで順位を決めましょう！";
    }
  }

  if (state.activeRankingTab === "log") {
    renderAnnualLogView();
    return;
  }

  const readOnly = isCurrentViewReadOnly();
  const bannerEl = document.getElementById("ranking-unranked-banner");
  if (bannerEl) {
    if (unrankedFiveStars.length > 0 && !readOnly) {
      bannerEl.classList.remove("hidden");
      bannerEl.innerHTML = `
        <div class="ranking-banner-text">
          <span class="ranking-banner-badge">★5</span>
          <span>★5なのに未ランク <strong>${unrankedFiveStars.length}本</strong></span>
        </div>
        <button id="start-batch-battle-btn" type="button" class="btn btn-primary">⚔️ バトルで順位を決める</button>
      `;
    } else {
      bannerEl.classList.add("hidden");
      bannerEl.innerHTML = "";
    }
  }

  const decadeTabsEl = document.getElementById("ranking-decade-tabs");
  const decadeDefs = [
    { key: "all", label: "全期間" },
    { key: "2020s", label: "2020s" },
    { key: "2010s", label: "2010s" },
    { key: "2000s", label: "2000s" },
    { key: "1990s", label: "1990s" },
    { key: "1980s", label: "1980s" },
    { key: "pre1980", label: "〜1979" },
  ];
  const filterByDec = (list, key) =>
    typeof V7.filterRankingByDecade === "function" ? V7.filterRankingByDecade(list, key) : list;

  if (decadeTabsEl) {
    if (rankedList.length === 0) {
      decadeTabsEl.innerHTML = "";
      decadeTabsEl.classList.add("hidden");
    } else {
      decadeTabsEl.classList.remove("hidden");
      decadeTabsEl.innerHTML = decadeDefs
        .map((d) => {
          const cnt = d.key === "all" ? rankedList.length : filterByDec(rankedList, d.key).length;
          const active = state.rankingDecadeFilter === d.key;
          return `<button type="button" class="ranking-decade-tab ${active ? "active" : ""}" data-ranking-decade="${escapeHtml(d.key)}" role="tab" aria-selected="${active}">${escapeHtml(d.label)} <span class="ranking-decade-cnt">(${cnt})</span></button>`;
        })
        .join("");
    }
  }

  const listEl = document.getElementById("ranking-list");
  if (!listEl) return;

  if (rankedList.length === 0) {
    listEl.innerHTML = `
      <div class="ranking-empty-card">
        <div class="ranking-empty-icon">🏆</div>
        <h3>マイランキングはまだ空です</h3>
        <p>映画カードで <strong>★5</strong> をタップしてトーストの <code>⚔️ 順位を決める</code> を押すか、詳細モーダルから任意の映画をランキングに参加させられます。</p>
        <button type="button" class="btn btn-secondary" data-ranking-go-browse="true">← 映画一覧で★5を付ける</button>
      </div>
    `;
    return;
  }

  const displayedList = filterByDec(rankedList, state.rankingDecadeFilter);
  const isAllPeriod = state.rankingDecadeFilter === "all";

  if (displayedList.length === 0) {
    listEl.innerHTML = `
      <div class="ranking-empty-card">
        <div class="ranking-empty-icon">🗓️</div>
        <h3>この年代にランクインした作品はまだありません</h3>
        <p>他の年代タブを選ぶか、「全期間」に戻して順位付けを行ってください。</p>
        <button type="button" class="btn btn-secondary" data-ranking-decade="all">全期間を表示</button>
      </div>
    `;
    return;
  }

  const top3 = displayedList.slice(0, 3);
  const restList = displayedList.slice(3);

  const buildActionButtons = (m, globalIdx) => {
    const isFirstGlobal = globalIdx <= 0;
    const isLastGlobal = globalIdx < 0 || globalIdx >= rankedList.length - 1;
    const disableMove = readOnly || !isAllPeriod;
    const disableEdit = readOnly ? "disabled" : "";
    return `
      <div class="ranking-move-btns">
        <button type="button" class="btn btn-secondary ranking-act-btn" data-rank-action="up" data-imdb-id="${escapeHtml(m.imdb_id)}" ${disableMove || isFirstGlobal ? "disabled" : ""} title="${readOnly ? "閲覧専用モード" : disableMove ? "全期間表示で上下入替可" : "1つ上へ"}">↑</button>
        <button type="button" class="btn btn-secondary ranking-act-btn" data-rank-action="down" data-imdb-id="${escapeHtml(m.imdb_id)}" ${disableMove || isLastGlobal ? "disabled" : ""} title="${readOnly ? "閲覧専用モード" : disableMove ? "全期間表示で上下入替可" : "1つ下へ"}">↓</button>
      </div>
      <button type="button" class="btn btn-secondary ranking-act-btn" data-rank-action="rebattle" data-imdb-id="${escapeHtml(m.imdb_id)}" ${disableEdit} title="${readOnly ? "閲覧専用モード" : "2択バトルで順位を決め直す"}">⚔️ 再戦</button>
      <button type="button" class="btn btn-ghost ranking-act-btn ranking-remove-btn" data-rank-action="remove" data-imdb-id="${escapeHtml(m.imdb_id)}" ${disableEdit} title="${readOnly ? "閲覧専用モード" : "ランキングから外す（★評価は保持）"}">外す</button>
    `;
  };

  const renderPodiumHtml = () => {
    const heroItem = top3[0];
    const m1 = heroItem.movie;
    const w1 = heroItem.watch;
    const globalIdx1 = rankedList.findIndex((x) => x.movie.imdb_id === m1.imdb_id);
    const title1 = getDisplayTitle(m1);
    const catch1 = m1.ai_catchcopy ? String(m1.ai_catchcopy).trim() : "";
    const bgUrl1 = m1.backdrop_url ? String(m1.backdrop_url).trim() : (m1.poster_url ? String(m1.poster_url).trim() : "");
    const flatrate1 = normalizeProviderList(m1.jp_providers?.flatrate).slice(0, 2);
    const rank1Label = isAllPeriod ? "👑 歴代 1位" : `👑 年代1位（歴代${heroItem.rank}位）`;

    const heroHtml = `
      <article class="podium-card podium-gold ranking-hero-card" data-imdb-id="${escapeHtml(m1.imdb_id)}">
        ${bgUrl1 ? `<img class="ranking-hero-backdrop" src="${escapeHtml(bgUrl1)}" alt="" loading="eager" onerror="this.style.display='none'" />` : ""}
        <div class="ranking-hero-overlay"></div>
        <div class="ranking-hero-inner">
          <div class="ranking-hero-top-row">
            <span class="podium-medal-badge podium-medal-gold">${escapeHtml(rank1Label)}</span>
            ${w1.my_rating != null ? `<span class="ranking-star-pill">★${w1.my_rating}</span>` : ""}
          </div>
          <div class="ranking-hero-main">
            <button type="button" class="ranking-hero-poster-btn" data-ranking-detail="${escapeHtml(m1.imdb_id)}" aria-label="${escapeHtml(title1)}の詳細を開く">
              ${renderPosterImageOrFallback(m1, { variant: "thumb", loading: "eager" })}
            </button>
            <div class="ranking-hero-info" data-ranking-detail="${escapeHtml(m1.imdb_id)}">
              <h3 class="ranking-hero-title">${escapeHtml(title1)}</h3>
              ${catch1 ? `<p class="ranking-hero-catchcopy">${escapeHtml(catch1)}</p>` : ""}
              <div class="ranking-hero-meta">${m1.release_year}年${m1.director ? ` · 監督: ${escapeHtml(m1.director)}` : ""}${m1.runtime_minutes ? ` · ${m1.runtime_minutes}分` : ""}</div>
              <div class="ranking-row-chips">
                ${(w1.impression_tags || []).map((t) => `<span class="ranking-imp-chip">${escapeHtml(t)}</span>`).join("")}
                ${flatrate1.map((p) => `<span class="badge badge-flatrate">${escapeHtml(p)}</span>`).join("")}
              </div>
            </div>
          </div>
          <div class="ranking-hero-actions">
            ${buildActionButtons(m1, globalIdx1)}
          </div>
        </div>
      </article>
    `;

    const subPodiumHtml = top3
      .slice(1)
      .map((item, subIdx) => {
        const displayRank = subIdx + 2;
        const m = item.movie;
        const w = item.watch;
        const globalIdx = rankedList.findIndex((x) => x.movie.imdb_id === m.imdb_id);
        const tierCls = displayRank === 2 ? "podium-silver" : "podium-bronze";
        const medalCls = displayRank === 2 ? "podium-medal-silver" : "podium-medal-bronze";
        const medalText = displayRank === 2
          ? (isAllPeriod ? "🥈 2位" : `🥈 年代2位（歴代${item.rank}位）`)
          : (isAllPeriod ? "🥉 3位" : `🥉 年代3位（歴代${item.rank}位）`);
        const displayTitle = getDisplayTitle(m);
        const catchText = m.ai_catchcopy ? String(m.ai_catchcopy).trim() : "";
        const flatrate = normalizeProviderList(m.jp_providers?.flatrate).slice(0, 2);
        return `
          <article class="podium-card ${tierCls}" data-imdb-id="${escapeHtml(m.imdb_id)}">
            <div class="podium-card-head">
              <span class="podium-medal-badge ${medalCls}">${escapeHtml(medalText)}</span>
              ${w.my_rating != null ? `<span class="ranking-star-pill">★${w.my_rating}</span>` : ""}
            </div>
            <div class="podium-card-body">
              <button type="button" class="ranking-thumb-btn" data-ranking-detail="${escapeHtml(m.imdb_id)}" aria-label="${escapeHtml(displayTitle)}の詳細を開く">
                ${renderPosterImageOrFallback(m, { variant: "thumb" })}
              </button>
              <div class="podium-card-info" data-ranking-detail="${escapeHtml(m.imdb_id)}">
                <h3 class="podium-card-title">${escapeHtml(displayTitle)}</h3>
                ${catchText ? `<div class="podium-card-catch">${escapeHtml(catchText)}</div>` : ""}
                <div class="ranking-row-meta">${m.release_year}年${m.director ? ` / ${escapeHtml(m.director)}` : ""}</div>
                <div class="ranking-row-chips">
                  ${flatrate.map((p) => `<span class="badge badge-flatrate">${escapeHtml(p)}</span>`).join("")}
                </div>
              </div>
            </div>
            <div class="podium-card-actions">
              ${buildActionButtons(m, globalIdx)}
            </div>
          </article>
        `;
      })
      .join("");

    return `<div class="ranking-podium">${heroHtml}${subPodiumHtml}</div>`;
  };

  const restHtml = restList
    .map((item, idx) => {
      const displayRank = idx + 4;
      const m = item.movie;
      const w = item.watch;
      const globalIdx = rankedList.findIndex((x) => x.movie.imdb_id === m.imdb_id);
      const rankText = isAllPeriod ? `${displayRank}位` : `${displayRank}位 (歴代${item.rank})`;
      const flatrate = normalizeProviderList(m.jp_providers?.flatrate).slice(0, 2);
      const displayTitle = getDisplayTitle(m);
      const tags = w.impression_tags || [];

      return `
        <article class="ranking-row rank-tier-other" data-imdb-id="${escapeHtml(m.imdb_id)}">
          <div class="ranking-rank-badge rank-tier-other">${escapeHtml(rankText)}</div>
          <button type="button" class="ranking-thumb-btn" data-ranking-detail="${escapeHtml(m.imdb_id)}" aria-label="${escapeHtml(displayTitle)}の詳細を開く">
            ${renderPosterImageOrFallback(m, { variant: "thumb" })}
          </button>
          <div class="ranking-row-main" data-ranking-detail="${escapeHtml(m.imdb_id)}">
            <div class="ranking-row-title-line">
              <h3 class="ranking-row-title">${escapeHtml(displayTitle)}</h3>
              ${w.my_rating != null ? `<span class="ranking-star-pill">★${w.my_rating}</span>` : ""}
            </div>
            <div class="ranking-row-meta">${m.release_year}年${m.director ? ` / 監督: ${escapeHtml(m.director)}` : ""}${m.runtime_minutes ? ` / ${m.runtime_minutes}分` : ""}</div>
            <div class="ranking-row-chips">
              ${tags.map((t) => `<span class="ranking-imp-chip">${escapeHtml(t)}</span>`).join("")}
              ${flatrate.map((p) => `<span class="badge badge-flatrate">${escapeHtml(p)}</span>`).join("")}
            </div>
          </div>
          <div class="ranking-row-actions">
            ${buildActionButtons(m, globalIdx)}
          </div>
        </article>
      `;
    })
    .join("");

  listEl.innerHTML = `${renderPodiumHtml()}${restHtml}`;
  attachPosterErrorHandlers(listEl);
}

async function handleRankingRowAction(action, imdbId) {
  if (!requireLoginForRankingAction()) return;

  const rankedList = getRankedMoviesList();
  const orderedIds = rankedList.map((item) => item.movie.imdb_id);
  const idx = orderedIds.indexOf(imdbId);

  if (action === "up") {
    if (idx <= 0) return;
    [orderedIds[idx - 1], orderedIds[idx]] = [orderedIds[idx], orderedIds[idx - 1]];
    const { error } = await applyRankedOrder(orderedIds);
    if (error) {
      showToast(`クラウド保存エラー（ブラウザに保存済み）: ${error.message || "RLS権限/通信エラー"}`);
    }
    return;
  }

  if (action === "down") {
    if (idx < 0 || idx >= orderedIds.length - 1) return;
    [orderedIds[idx], orderedIds[idx + 1]] = [orderedIds[idx + 1], orderedIds[idx]];
    const { error } = await applyRankedOrder(orderedIds);
    if (error) {
      showToast(`クラウド保存エラー（ブラウザに保存済み）: ${error.message || "RLS権限/通信エラー"}`);
    }
    return;
  }

  if (action === "rebattle") {
    startBattleForMovie(imdbId);
    return;
  }

  if (action === "remove") {
    if (idx < 0) return;
    orderedIds.splice(idx, 1);
    const { error } = await applyRankedOrder(orderedIds, [imdbId]);
    if (error) {
      showToast(`クラウド保存エラー（ブラウザに保存済み）: ${error.message || "RLS権限/通信エラー"}`);
    } else {
      showToast("マイランキングから外しました（★評価と視聴済みステータスは保持）");
    }
  }
}

/* ============================================================================
   🎭 似ている未視聴映画3本レコメンド
   ============================================================================ */

function getRuleBasedSimilarUnwatchedMovies(
  targetMovie,
  allMovies = state.movies,
  watchMap = state.watchMap,
  tasteProfile = state.tasteProfile,
  limit = 3
) {
  if (!targetMovie) return [];
  const targetGenres = Array.isArray(targetMovie.genres) ? targetMovie.genres.filter(Boolean) : [];
  const targetLang = String(targetMovie.original_language || "").trim().toLowerCase();
  const targetMainCountry = getMovieCountryString(targetMovie)
    .split(",")[0]
    ?.trim()
    .toLowerCase();
  const userSignals = buildUserPreferenceSignals();

  const sharedCandidates = [];
  const otherCandidates = [];

  for (const cand of allMovies || []) {
    if (!cand || cand.imdb_id === targetMovie.imdb_id) continue;
    const w = watchMap?.[cand.imdb_id];
    if (w && (w.status === "watched" || w.my_rating != null)) continue;

    const sim = typeof V7.scoreContentSimilarity === "function"
      ? V7.scoreContentSimilarity(targetMovie, cand)
      : { score: 0, sharedGenres: [], sharedMoods: [], sameDirector: false, vibeDistance: null };

    let simScore = sim.score;
    const commonPoints = [];

    if (sim.sameDirector) {
      commonPoints.push("同監督");
    }
    if (sim.sharedGenres.length > 0) {
      commonPoints.push(sim.sharedGenres.slice(0, 2).join("・"));
    }
    if (sim.sharedMoods.length > 0 && commonPoints.length < 2) {
      commonPoints.push(`#${sim.sharedMoods[0]}`);
    }
    if (sim.vibeDistance != null && sim.vibeDistance <= 3 && commonPoints.length < 2) {
      commonPoints.push("体感バランス近接");
    }

    const candLang = String(cand.original_language || "").trim().toLowerCase();
    if (targetLang && candLang && targetLang === candLang) {
      simScore += 3;
    }
    const candMainCountry = getMovieCountryString(cand).split(",")[0]?.trim().toLowerCase();
    if (targetMainCountry && candMainCountry && targetMainCountry === candMainCountry) {
      simScore += 2;
    }

    const matchScore = computeMatchScore(cand, tasteProfile, userSignals);
    simScore += matchScore * 0.05;

    const flatrate = cand.jp_providers?.flatrate || [];
    if (flatrate.length > 0 && commonPoints.length < 2) {
      commonPoints.push("見放題あり");
    }

    const entry = {
      movie: cand,
      simScore,
      matchScore,
      reasonLabel: commonPoints.slice(0, 2).join(" / ") || `${cand.release_year}年作品`,
    };

    if (targetGenres.length > 0 && sim.sharedGenres.length > 0) {
      sharedCandidates.push(entry);
    } else {
      otherCandidates.push(entry);
    }
  }

  const sortFn = (a, b) =>
    b.simScore - a.simScore ||
    b.matchScore - a.matchScore ||
    (b.movie.composite_score || 0) - (a.movie.composite_score || 0);

  sharedCandidates.sort(sortFn);
  otherCandidates.sort(sortFn);

  const combined =
    sharedCandidates.length > 0
      ? [...sharedCandidates, ...otherCandidates]
      : otherCandidates;

  return combined.slice(0, limit);
}

function getSimilarUnwatchedMovies(
  targetMovie,
  allMovies = state.movies,
  watchMap = state.watchMap,
  tasteProfile = state.tasteProfile,
  limit = 3
) {
  if (!targetMovie) return [];
  const userSignals = buildUserPreferenceSignals();
  const merged = V7.mergeSimilarUnwatchedMovies
    ? V7.mergeSimilarUnwatchedMovies(
        targetMovie,
        allMovies,
        watchMap,
        (tMovie, moviesList, wMap, lim) =>
          getRuleBasedSimilarUnwatchedMovies(tMovie, moviesList, wMap, tasteProfile, lim),
        limit
      )
    : getRuleBasedSimilarUnwatchedMovies(targetMovie, allMovies, watchMap, tasteProfile, limit);

  return merged.map((item) => ({
    ...item,
    matchScore:
      item.matchScore != null
        ? item.matchScore
        : computeMatchScore(item.movie, tasteProfile, userSignals),
  }));
}

function renderModalVibeBarsHtml(movie) {
  const scores = V7.normalizeVibeScores ? V7.normalizeVibeScores(movie?.vibe_scores) : null;
  if (!scores) return "";
  const axes = [
    { key: "pace", label: "テンポ" },
    { key: "mind", label: "頭脳度" },
    { key: "immersion", label: "映像没入" },
    { key: "heaviness", label: "重厚・重さ" },
    { key: "family", label: "家族OK" },
  ];
  const rowsHtml = axes
    .map((ax) => {
      const val = scores[ax.key];
      const starText = V7.renderVibeStarText ? V7.renderVibeStarText(val) : "★".repeat(val) + "☆".repeat(5 - val);
      return `<div class="modal-vibe-row"><span class="modal-vibe-label">${escapeHtml(ax.label)}</span><span class="modal-vibe-stars" aria-label="${escapeHtml(ax.label)} 5点満点中${val}点">${escapeHtml(starText)}</span></div>`;
    })
    .join("");
  return `<div class="detail-section"><h3>作品の体感バランス</h3><div class="modal-vibe-grid">${rowsHtml}</div></div>`;
}

function renderClickableDirectorLinks(directorStr) {
  const raw = String(directorStr || "").trim();
  if (!raw || raw === "不明") return escapeHtml("不明");
  const names = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (names.length === 0) return escapeHtml("不明");
  return names
    .map(
      (name) =>
        `<button type="button" class="director-link" data-director-dig="${escapeHtml(name)}" title="${escapeHtml(name)}の監督作品で絞り込む">${escapeHtml(name)}</button>`
    )
    .join('<span class="director-sep">, </span>');
}

function openMovieModal(imdbId) {
  const m = state.movies.find((x) => x.imdb_id === imdbId);
  if (!m) return;
  const w = normalizeWatchEntry(state.watchMap[imdbId]);
  const jp = m.jp_providers || { flatrate: [], rent: [], buy: [], link: null };
  const isCloudLoggedIn = !state.isDemo && Boolean(state.user?.id);
  const readOnly = isCurrentViewReadOnly();
  const canWrite = !readOnly;
  const activeProfile = getActiveProfile();
  const activeMemberLabel = activeProfile
    ? `${activeProfile.avatar_emoji || "🎬"} ${activeProfile.display_name || "メンバー"}`
    : "あなた";
  const userSignals = buildUserPreferenceSignals();
  const matchScore = computeMatchScore(m, state.tasteProfile, userSignals);
  const currentRank = normalizePersonalRank(w.personal_rank);
  const countryDisplay = getMovieCountryString(m);

  const modal = document.getElementById("movie-modal");
  const backdropUrl = m.backdrop_url ? String(m.backdrop_url).trim() : "";
  const hasBackdrop = Boolean(backdropUrl);
  const backdropBanner = hasBackdrop
    ? `<div id="modal-backdrop-banner" class="modal-backdrop-banner"><img id="modal-backdrop-img" class="modal-backdrop-img" src="${escapeHtml(backdropUrl)}" alt="" /><button type="button" class="icon-close" data-close-modal="movie-modal" aria-label="閉じる">&times;</button></div>`
    : "";

  const selectedImpressionSet = new Set(w.impression_tags || []);
  const impressionGroupsHtml = IMPRESSION_TAG_GROUPS.map((group) => {
    const chips = group.tags
      .map((tag) => {
        const isSelected = selectedImpressionSet.has(tag);
        return `<button type="button" class="impression-chip impression-${group.key} ${isSelected ? "selected" : ""}" data-impression-tag="${escapeHtml(tag)}" ${canWrite ? "" : "disabled"}>${escapeHtml(tag)}</button>`;
      })
      .join("");
    return `
      <div class="impression-group">
        <span class="impression-group-label impression-label-${group.key}">${escapeHtml(group.label)}</span>
        <div class="impression-chips-row">${chips}</div>
      </div>
    `;
  }).join("");

  const syncHintHtml = readOnly
    ? `<span class="watch-sync-hint is-readonly">👀 ${escapeHtml(activeMemberLabel)} の記録を閲覧中（編集不可）</span>`
    : isCloudLoggedIn
      ? `<span class="watch-sync-hint">☁️ クラウド同期ON</span>`
      : `<span class="watch-sync-hint">💾 ブラウザ一時保存（ログインでクラウド同期）</span>`;

  const battleBtnLabel =
    currentRank != null ? `🏆 現在 ${currentRank}位（⚔️ 再戦する）` : "⚔️ 順位を決める";

  const currentProfileUid = state.activeProfileUserId || state.user?.id || activeProfile?.user_id || "";
  const familyReactions =
    !state.isDemo && typeof V7.getOtherFamilyReactions === "function"
      ? V7.getOtherFamilyReactions(imdbId, currentProfileUid, state.profiles, state.watchMapByUser)
      : [];

  const familyReactionsHtml =
    familyReactions.length > 0
      ? `
      <div id="modal-family-reactions" class="modal-family-reactions">
        <h3 class="family-reactions-title">👥 家族の反応</h3>
        <div class="family-reactions-list">
          ${familyReactions
            .map((r) => {
              const statusPart =
                r.rating != null
                  ? `★${r.rating}`
                  : r.status === "watched"
                    ? "✓ 視聴済み"
                    : "🔖 観たい";
              const tagsPart =
                r.impression_tags && r.impression_tags.length > 0
                  ? ` <span class="family-reaction-tags">[${escapeHtml(r.impression_tags.join("・"))}]</span>`
                  : "";
              const memoPart = r.memo ? `「${escapeHtml(r.memo)}」` : "";
              return `<div class="family-reaction-item"><span class="family-reaction-member">${escapeHtml(r.avatar_emoji)} ${escapeHtml(r.display_name)}</span>：<span class="family-reaction-score">${escapeHtml(statusPart)}</span>${tagsPart}${memoPart ? `<span class="family-reaction-memo">${memoPart}</span>` : ""}</div>`;
            })
            .join("")}
        </div>
      </div>
    `
      : "";

  const similarPicks = getSimilarUnwatchedMovies(m, state.movies, state.watchMap, state.tasteProfile, 3);
  const similarSectionHtml =
    similarPicks.length > 0
      ? `
      <div class="similar-movies-section">
        <h3 class="similar-section-title">🎭 この映画に似ている未視聴のおすすめ（${similarPicks.length}本）</h3>
        <div class="similar-movies-grid">
          ${similarPicks
            .map(({ movie: sim, matchScore: simMatch, reasonLabel }) => {
              return `
                <button type="button" class="similar-movie-card" data-open-similar="${escapeHtml(sim.imdb_id)}">
                  <div class="similar-poster-wrap">
                    ${renderPosterImageOrFallback(sim, { variant: "similar", imgClass: "similar-card-poster" })}
                    <span class="similar-match-badge">マッチ ${simMatch}%</span>
                  </div>
                  <div class="similar-card-body">
                    <div class="similar-card-title">${escapeHtml(getDisplayTitle(sim))}</div>
                    <div class="similar-card-meta">${sim.release_year}年</div>
                    <div class="similar-card-reason">${escapeHtml(reasonLabel)}</div>
                  </div>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `
      : "";

  const catchcopyLeadHtml = m.ai_catchcopy
    ? `<p class="modal-catchcopy-lead">${escapeHtml(m.ai_catchcopy)}</p>`
    : "";
  const vibeBarsHtml = renderModalVibeBarsHtml(m);
  const displayTitle = getDisplayTitle(m);
  const modalFlatrate = normalizeProviderList(jp.flatrate);
  const modalRent = normalizeProviderList(jp.rent);
  const voteText = typeof V7.formatVoteCountJa === "function" ? V7.formatVoteCountJa(m.imdb_votes) : "";
  const isHiddenGem = Boolean(state._hiddenGemBadgeSet?.has(m.imdb_id));
  const disabledAttr = canWrite ? "" : "disabled";

  const modalBody = document.getElementById("modal-body");
  modalBody.innerHTML = `
    ${backdropBanner}
    <div id="modal-content-inner" class="modal-content-inner ${hasBackdrop ? "has-backdrop" : "is-compact-header"}">
      <div class="modal-header">
        <div>
          <h2>${escapeHtml(displayTitle)} <span style="color:var(--text-secondary);font-size:0.9rem">(${m.release_year})</span></h2>
          <div class="card-en">${escapeHtml(m.title_en)} ｜ 監督: ${renderClickableDirectorLinks(m.director)}${m.runtime_minutes ? ` ｜ ${m.runtime_minutes}分` : ""}${countryDisplay ? ` ｜ ${escapeHtml(countryDisplay)}` : ""}</div>
        </div>
        <button id="modal-header-close-btn" type="button" class="icon-close ${hasBackdrop ? "hidden" : ""}" data-close-modal="movie-modal" aria-label="閉じる">&times;</button>
      </div>
      ${catchcopyLeadHtml}

      <div class="modal-grid">
        <div>
          ${renderPosterImageOrFallback(m, { variant: "modal", imgClass: "modal-poster" })}
        </div>
        <div>
          <div class="metrics-row">
            <span class="metric-chip metric-match">自分マッチ度 ${matchScore}%</span>
            ${isHiddenGem ? `<span class="metric-chip metric-hidden-gem">💎 隠れた名作</span>` : ""}
            ${currentRank != null ? `<span class="metric-chip metric-rank">🏆 歴代 ${currentRank}位</span>` : ""}
            <span class="metric-chip">総合 ${Number(m.composite_score).toFixed(1)}点</span>
            <span class="metric-chip">IMDb ${m.imdb_rating ?? "-"}${voteText ? ` (👥 ${escapeHtml(voteText)})` : ""}</span>
            <span class="metric-chip">Metascore ${m.metascore ?? "-"}</span>
            <span class="metric-chip">RT ${m.rt_score != null ? `${m.rt_score}%` : "-"}</span>
            <span class="metric-chip">${escapeHtml(m.selection_category)}</span>
          </div>

          ${(m.genres || []).length ? `<div class="detail-section"><h3>ジャンル</h3><div class="metrics-row">${m.genres.map((g) => `<span class="metric-chip">${escapeHtml(g)}</span>`).join("")}</div></div>` : ""}
          ${(m.mood_tags || []).length ? `<div class="detail-section"><h3>ムードタグ（タップで絞り込み）</h3>${renderMoodTags(m.mood_tags)}</div>` : ""}
          ${vibeBarsHtml}
          ${m.awards_text ? `<div class="detail-section"><h3>受賞・ノミネート</h3><p style="margin:0;font-size:0.88rem">${escapeHtml(m.awards_text)}</p></div>` : ""}
          ${m.ai_summary ? `<div class="detail-section"><h3>観るべき理由（AI解説）</h3><p style="margin:0;font-size:0.9rem">${escapeHtml(m.ai_summary)}</p></div>` : ""}
          <div class="detail-section">
            <h3>あらすじ</h3>
            <p style="margin:0;font-size:0.88rem;color:var(--text-secondary)">${escapeHtml(m.overview_ja || "日本語あらすじ未登録")}</p>
          </div>

          <div class="detail-section">
            <h3>日本の配信状況</h3>
            <div class="providers-row">
              ${modalFlatrate.map((p) => `<span class="badge badge-flatrate">見放題: ${escapeHtml(p)}</span>`).join("")}
              ${modalRent.map((p) => `<span class="badge badge-rent">レンタル: ${escapeHtml(p)}</span>`).join("")}
              ${!modalFlatrate.length && !modalRent.length ? `<span class="badge badge-muted">現在配信情報なし</span>` : ""}
            </div>
          </div>

          <div class="detail-section">
            <h3>外部リンク（新規タブ）</h3>
            <div class="external-links-row">
              <a class="ext-link-btn ext-link-yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent(`${displayTitle} 映画 予告`)}" target="_blank" rel="noopener noreferrer">▶ 予告編（YouTube検索）</a>
              <a class="ext-link-btn ext-link-filmarks" href="https://filmarks.com/search/movies?q=${encodeURIComponent(displayTitle)}" target="_blank" rel="noopener noreferrer">📝 Filmarksで評判を見る</a>
              ${
                jp.link
                  ? `<a class="ext-link-btn ext-link-stream" href="${escapeHtml(jp.link)}" target="_blank" rel="noopener noreferrer">🎬 配信先を開く</a>`
                  : ""
              }
            </div>
          </div>
        </div>
      </div>

      <div class="watch-controls ${readOnly ? "is-readonly" : ""}">
        <div class="watch-controls-header">
          <strong>${readOnly ? `${escapeHtml(activeMemberLabel)} の視聴記録` : "あなたの視聴記録"}</strong>
          ${syncHintHtml}
        </div>
        <div class="status-buttons">
          <button type="button" class="btn btn-secondary ${w.status === "unwatched" ? "active" : ""}" data-status="unwatched" ${disabledAttr}>未視聴</button>
          <button type="button" class="btn btn-secondary ${w.status === "watchlist" ? "active" : ""}" data-status="watchlist" ${disabledAttr}>観たい</button>
          <button type="button" class="btn btn-secondary ${w.status === "watched" ? "active" : ""}" data-status="watched" ${disabledAttr}>視聴済み</button>
          <select id="modal-rating" style="width:auto" ${disabledAttr}>
            <option value="">自分評価なし</option>
            ${[5, 4, 3, 2, 1].map((n) => `<option value="${n}" ${Number(w.my_rating) === n ? "selected" : ""}>★${n}</option>`).join("")}
          </select>
          <button id="modal-battle-btn" type="button" class="btn btn-secondary modal-battle-btn" data-imdb-id="${escapeHtml(imdbId)}" ${disabledAttr}>${escapeHtml(battleBtnLabel)}</button>
        </div>

        <div class="modal-watched-at-row">
          <label for="modal-watched-at">📅 視聴日</label>
          <div class="modal-watched-at-inputs">
            <input id="modal-watched-at" type="date" value="${escapeHtml(w.watched_at || "")}" ${disabledAttr} />
            <button id="modal-clear-watched-at-btn" type="button" class="btn btn-ghost btn-sm" ${disabledAttr}>クリア</button>
          </div>
        </div>

        <div class="impression-section">
          <div class="impression-title">印象チップ（複数選択可・任意）</div>
          ${impressionGroupsHtml}
        </div>

        <textarea id="modal-memo" rows="2" placeholder="感想やメモ..." ${disabledAttr}>${escapeHtml(w.memo || "")}</textarea>
        <div><button id="save-watch-btn" type="button" class="btn btn-primary" data-imdb-id="${escapeHtml(imdbId)}" ${disabledAttr}>記録を保存</button></div>
      </div>

      ${familyReactionsHtml}

      ${similarSectionHtml}
    </div>
  `;

  modalBody.style.padding = hasBackdrop ? "0" : "20px";
  attachPosterErrorHandlers(modalBody);

  const backdropImg = document.getElementById("modal-backdrop-img");
  const backdropBannerEl = document.getElementById("modal-backdrop-banner");
  const modalInnerEl = document.getElementById("modal-content-inner");
  const modalHeaderCloseBtn = document.getElementById("modal-header-close-btn");
  const switchToCompactHeader = () => {
    if (backdropBannerEl) backdropBannerEl.classList.add("hidden");
    if (modalInnerEl) {
      modalInnerEl.classList.remove("has-backdrop");
      modalInnerEl.classList.add("is-compact-header");
    }
    if (modalHeaderCloseBtn) modalHeaderCloseBtn.classList.remove("hidden");
    modalBody.style.padding = "20px";
  };
  if (backdropImg) {
    backdropImg.addEventListener("error", switchToCompactHeader, { once: true });
    if (backdropImg.complete && backdropImg.naturalWidth === 0) {
      switchToCompactHeader();
    }
  }

  let selectedStatus = w.status || "unwatched";
  const watchedAtInput = document.getElementById("modal-watched-at");
  let watchedAtExplicitlyCleared = false;

  if (canWrite) {
    modal.querySelectorAll("[data-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedStatus = btn.dataset.status;
        modal.querySelectorAll("[data-status]").forEach((b) => b.classList.toggle("active", b === btn));
        if (selectedStatus === "watched" && watchedAtInput && !watchedAtInput.value && !watchedAtExplicitlyCleared && !state.unknownWatchedDate) {
          watchedAtInput.value = getTodayDateString();
        }
      });
    });

    const ratingSelect = document.getElementById("modal-rating");
    if (ratingSelect) {
      ratingSelect.addEventListener("change", () => {
        if (ratingSelect.value && selectedStatus !== "watched") {
          selectedStatus = "watched";
          modal.querySelectorAll("[data-status]").forEach((b) => b.classList.toggle("active", b.dataset.status === "watched"));
          if (watchedAtInput && !watchedAtInput.value && !watchedAtExplicitlyCleared && !state.unknownWatchedDate) {
            watchedAtInput.value = getTodayDateString();
          }
        }
      });
    }

    watchedAtInput?.addEventListener("input", () => {
      if (watchedAtInput.value) {
        watchedAtExplicitlyCleared = false;
      }
    });

    document.getElementById("modal-clear-watched-at-btn")?.addEventListener("click", () => {
      watchedAtExplicitlyCleared = true;
      if (watchedAtInput) watchedAtInput.value = "";
    });

    modal.querySelectorAll("[data-impression-tag]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const tag = chip.dataset.impressionTag;
        if (selectedImpressionSet.has(tag)) {
          selectedImpressionSet.delete(tag);
          chip.classList.remove("selected");
        } else {
          selectedImpressionSet.add(tag);
          chip.classList.add("selected");
        }
      });
    });
  }

  modal.querySelectorAll("[data-open-similar]").forEach((simBtn) => {
    simBtn.addEventListener("click", () => {
      const targetId = simBtn.dataset.openSimilar;
      if (targetId) {
        openMovieModal(targetId);
      }
    });
  });

  const battleBtn = document.getElementById("modal-battle-btn");
  if (battleBtn && canWrite) {
    battleBtn.addEventListener("click", async () => {
      if (!requireLoginForRankingAction()) return;

      const ratingVal = document.getElementById("modal-rating").value;
      const ensuredStatus = "watched";
      const inputDate = normalizeWatchedAt(watchedAtInput?.value);
      const watchedAtVal = watchedAtExplicitlyCleared
        ? null
        : inputDate || (state.unknownWatchedDate ? w.watched_at || null : w.watched_at || getTodayDateString());
      const payload = {
        imdb_id: imdbId,
        status: ensuredStatus,
        my_rating: ratingVal ? Number(ratingVal) : w.my_rating,
        personal_rank: currentRank,
        watched_at: watchedAtVal,
        impression_tags: [...selectedImpressionSet],
        memo: document.getElementById("modal-memo").value.trim() || null,
        updated_at: new Date().toISOString(),
      };
      const { error } = await upsertWatchStatus(payload);
      if (error) {
        showToast(`クラウド保存エラー: ${error.message || "RLS権限/通信エラー"}`, { durationMs: 4500 });
        return;
      }
      modal.close();
      renderMovies();
      startBattleForMovie(imdbId);
    });
  }

  const saveBtn = document.getElementById("save-watch-btn");
  if (saveBtn && canWrite) {
    saveBtn.addEventListener("click", async () => {
      const ratingVal = document.getElementById("modal-rating").value;
      const latestEntry = normalizeWatchEntry(state.watchMap[imdbId]);
      const inputDate = normalizeWatchedAt(watchedAtInput?.value);
      const resolvedWatchedAt = inputDate || null;
      const payload = {
        imdb_id: imdbId,
        status: selectedStatus,
        my_rating: ratingVal ? Number(ratingVal) : null,
        personal_rank: latestEntry.personal_rank,
        watched_at: resolvedWatchedAt,
        impression_tags: [...selectedImpressionSet],
        memo: document.getElementById("modal-memo").value.trim() || null,
        updated_at: new Date().toISOString(),
      };

      if (!state.user?.id) {
        saveWatchedAtCacheEntry(imdbId, resolvedWatchedAt, { explicitClear: resolvedWatchedAt == null });
      }
      const { error, mode } = await upsertWatchStatus(payload);
      if (error) {
        showToast(`クラウド保存エラー: ${error.message || "RLS権限/通信エラー"}`, {
          durationMs: 4500,
        });
      } else if (mode === "local") {
        notifyLocalSaveOnce();
      } else {
        showToast("視聴記録をクラウドに保存しました");
      }
      modal.close();
      renderMovies();
    });
  }

  if (!modal.open) {
    modal.showModal();
  } else {
    modal.scrollTop = 0;
  }
}

function drawGachaPicks() {
  const sourceList = getFilteredMovies();
  const pool = sourceList.slice(0, 20);
  const subtitle = document.getElementById("gacha-subtitle");
  const container = document.getElementById("gacha-results");

  if (pool.length === 0) {
    subtitle.textContent = "現在の絞り込み条件に一致する作品がありません。";
    container.innerHTML = `<p style="color:var(--text-muted);margin:0">フィルタ条件を緩めてから再度お試しください。</p>`;
    return;
  }

  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picks = shuffled.slice(0, Math.min(3, shuffled.length));
  const userSignals = buildUserPreferenceSignals();

  subtitle.textContent = `現在の絞り込み上位${pool.length}本（全${sourceList.length}本中）からランダムに${picks.length}本を提案します`;

  container.innerHTML = picks
    .map((m) => {
      const matchScore = m._matchScore != null ? m._matchScore : computeMatchScore(m, state.tasteProfile, userSignals);
      const flatrate = normalizeProviderList(m.jp_providers?.flatrate);
      const displayTitle = getDisplayTitle(m);
      const summaryText = m.ai_summary || m.overview_ja || "あらすじ情報はありません。";
      return `
        <article class="gacha-card">
          <div class="gacha-poster-col">
            ${renderPosterImageOrFallback(m, { variant: "gacha", imgClass: "gacha-poster" })}
          </div>
          <div class="gacha-info-col">
            <div class="gacha-card-top">
              <h3 class="gacha-title">${escapeHtml(displayTitle)}</h3>
              <div class="gacha-meta">
                <span>${m.release_year}年</span>
                ${m.runtime_minutes ? `<span>${m.runtime_minutes}分</span>` : ""}
              </div>
            </div>
            <div class="metrics-row">
              <span class="metric-chip metric-match">自分マッチ ${matchScore}%</span>
              <span class="metric-chip">総合 ${Number(m.composite_score).toFixed(1)}点</span>
              <span class="metric-chip">IMDb ${m.imdb_rating ?? "-"}</span>
            </div>
            <div class="providers-row">
              ${
                flatrate.length > 0
                  ? flatrate.map((p) => `<span class="badge badge-flatrate">見放題: ${escapeHtml(p)}</span>`).join("")
                  : `<span class="badge badge-muted">見放題情報なし</span>`
              }
            </div>
            <p class="gacha-summary">${escapeHtml(summaryText)}</p>
            <div class="gacha-actions">
              <button type="button" class="btn btn-secondary gacha-open-detail" data-gacha-detail="${escapeHtml(m.imdb_id)}">詳細を開く</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
  attachPosterErrorHandlers(container);
}

function openGachaModal() {
  drawGachaPicks();
  const modal = document.getElementById("gacha-modal");
  if (modal && !modal.open) {
    modal.showModal();
  }
}

function buildTasteExportText() {
  const movieMap = new Map(state.movies.map((m) => [m.imdb_id, m]));
  const watchedItems = [];
  const watchlistItems = [];
  const rankedItems = getRankedMoviesList();

  for (const [imdbId, rawEntry] of Object.entries(state.watchMap)) {
    const entry = normalizeWatchEntry(rawEntry);
    const m = movieMap.get(imdbId);
    if (!m) continue;
    if (entry.status === "watched" || entry.my_rating != null) {
      watchedItems.push({ movie: m, watch: entry });
    } else if (entry.status === "watchlist") {
      watchlistItems.push({ movie: m, watch: entry });
    }
  }

  watchedItems.sort((a, b) => (b.watch.my_rating || 0) - (a.watch.my_rating || 0));

  const formatLine = ({ movie, watch }) => {
    const ratingStr = watch.my_rating != null ? `★${watch.my_rating}` : "未評価";
    const genresStr = (movie.genres || []).join(", ") || "不明";
    const tagsStr = watch.impression_tags?.length ? ` | 印象: ${watch.impression_tags.join("・")}` : "";
    const memoStr = watch.memo ? ` | メモ: ${watch.memo}` : "";
    return `- ${getDisplayTitle(movie)} (${movie.release_year}) / 監督: ${movie.director || "不明"} / ジャンル: ${genresStr} / ${ratingStr}${tagsStr}${memoStr}`;
  };

  const formatRankLine = ({ movie, watch }, idx) => {
    const rankNum = idx + 1;
    const ratingStr = watch.my_rating != null ? `★${watch.my_rating}` : "未評価";
    const tagsStr = watch.impression_tags?.length ? ` [${watch.impression_tags.join("・")}]` : "";
    return `${rankNum}位: 『${getDisplayTitle(movie)}』 (${movie.release_year} / ${movie.director || "不明"}) ${ratingStr}${tagsStr}`;
  };

  const activeProfile = getActiveProfile();
  const memberDisplay = activeProfile
    ? `${activeProfile.avatar_emoji || "🎬"} ${activeProfile.display_name || "メンバー"}`
    : "メンバー";

  const lines = [
    `対象メンバー: ${memberDisplay}`,
    "",
    "あなたは私の映画の好みを深く理解するパーソナル映画キュレーターです。",
    "以下の「マイランキング」「現在の視聴・評価履歴」「現在の taste_profile.json」を分析し、",
    "1) 私の好みの傾向（刺さる演出・ジャンル・監督・避けがちな要素）の言語化",
    "2) 次に観るべきおすすめ作品の提案",
    "3) 更新版 taste_profile JSON の提案（そのまま「🧬 好みプロファイル進化」に貼り付けられるJSON形式）",
    "を出力してください。",
    "",
    `## 🏆 マイランキング（歴代ベスト順位 / ${rankedItems.length}件）`,
    rankedItems.length > 0 ? rankedItems.map(formatRankLine).join("\n") : "- （まだ順位付けされた作品はありません）",
    "",
    `## 視聴済み・評価済み作品（${watchedItems.length}件）`,
    watchedItems.length > 0 ? watchedItems.map(formatLine).join("\n") : "- （まだ記録がありません）",
    "",
    `## 観たいリスト（${watchlistItems.length}件）`,
    watchlistItems.length > 0 ? watchlistItems.map(formatLine).join("\n") : "- （まだ登録がありません）",
    "",
    "## 現在の taste_profile.json",
    "```json",
    JSON.stringify(state.tasteProfile || state.fallbackTasteProfile || DEFAULT_TASTE_PROFILE, null, 2),
    "```",
  ];

  return lines.join("\n");
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // フォールバックへ
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

async function handleCopyTasteData() {
  const btn = document.getElementById("copy-taste-btn");
  const text = buildTasteExportText();
  const ok = await copyTextToClipboard(text);
  if (ok) {
    const origHtml = btn.innerHTML;
    btn.innerHTML = `<span class="btn-label-full">✅ コピーしました！</span><span class="btn-label-short">✅</span>`;
    showToast("好みデータ（AI相談用プロンプト）をクリップボードにコピーしました！");
    setTimeout(() => {
      btn.innerHTML = origHtml;
    }, 2000);
  } else {
    alert("クリップボードへのコピーに失敗しました。ブラウザの権限を確認してください。");
  }
}

function bindEvents() {
  [
    "filter-decade",
    "filter-year",
    "filter-provider",
    "filter-slot",
    "filter-genre",
    "filter-runtime",
    "filter-watch",
    "filter-country",
    "filter-flatrate-only",
    "filter-exclude-india",
    "filter-sort",
  ].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", () => {
      if (id === "filter-genre" && document.getElementById(id)?.value === "Horror|Thriller") {
        // ジャンルドロップダウンでホラー・スリラーを選んだ場合も状態を整合させる
        clearActivePreset();
      } else {
        clearActivePreset();
      }
      if (id === "filter-provider" && document.getElementById(id)?.value === "__my_subs__" && state.mySubscriptions.length === 0) {
        showToast("マイサブスクが未登録のため全サービスを表示中（「📺 マイサブスク」から登録できます）", {
          actionLabel: "登録する",
          onAction: openSubscriptionsModal,
          durationMs: 4200,
        });
      }
      if (
        id === "filter-provider" ||
        id === "filter-flatrate-only" ||
        id === "filter-country" ||
        id === "filter-exclude-india"
      ) {
        saveFilterPrefs();
      }
      renderMovies();
    });
  });

  document.getElementById("filter-query").addEventListener("input", () => {
    clearActivePreset();
    renderMovies();
  });

  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    clearFilterPrefs();
    resetAllFilterControls();
    renderMovies();
  });

  document.getElementById("my-subs-btn")?.addEventListener("click", openSubscriptionsModal);

  document.getElementById("subs-save-btn")?.addEventListener("click", () => {
    const checked = [
      ...document.querySelectorAll('#subs-checkbox-list input[type="checkbox"]:checked'),
    ].map((cb) => cb.value);
    saveMySubscriptions(checked);
    document.getElementById("subscriptions-modal")?.close();
    if (checked.length > 0) {
      showToast(`マイサブスクを ${checked.length} 件保存しました`);
    } else {
      showToast("マイサブスク登録をクリアしました");
    }
    renderMovies();
  });

  document.getElementById("subs-clear-btn")?.addEventListener("click", () => {
    document.querySelectorAll('#subs-checkbox-list input[type="checkbox"]').forEach((cb) => {
      cb.checked = false;
      cb.closest(".subs-option-item")?.classList.remove("is-checked");
    });
  });

  document.getElementById("director-dig-banner")?.addEventListener("click", (e) => {
    if (e.target.closest("#clear-director-dig-btn")) {
      clearDirectorDig();
    }
  });

  document.getElementById("mood-tag-banner")?.addEventListener("click", (e) => {
    if (e.target.closest("#clear-mood-tag-btn")) {
      clearMoodTagFilter();
    }
  });

  document.getElementById("monthly-top5-strip")?.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-monthly-toggle]");
    if (toggleBtn) {
      const cur =
        state.isMonthlyTop5Expanded != null
          ? Boolean(state.isMonthlyTop5Expanded)
          : (typeof window !== "undefined" ? window.innerWidth > 640 : false);
      state.isMonthlyTop5Expanded = !cur;
      renderMonthlyTop5Strip();
      return;
    }
    const newlyBtn = e.target.closest("[data-newly-action]");
    if (newlyBtn && newlyBtn.dataset.newlyAction === "filter") {
      state.newlyFlatrateFilterActive = !state.newlyFlatrateFilterActive;
      if (state.newlyFlatrateFilterActive) {
        clearActivePreset();
        setActiveMainView("browse");
      }
      renderMovies();
      return;
    }
    const openBtn = e.target.closest("[data-monthly-open]");
    if (openBtn) {
      openMovieModal(openBtn.dataset.monthlyOpen);
    }
  });

  const toggleFiltersBtn = document.getElementById("toggle-filters-btn");
  if (toggleFiltersBtn) {
    toggleFiltersBtn.addEventListener("click", () => {
      setMobileFiltersOpen(!state.isMobileFiltersOpen);
    });
  }

  const toggleRankingView = () => {
    setActiveMainView(state.activeMainView === "ranking" ? "browse" : "ranking");
  };
  document.getElementById("results-ranking-btn")?.addEventListener("click", toggleRankingView);
  document.getElementById("ranking-back-btn")?.addEventListener("click", () => setActiveMainView("browse"));

  const rankingView = document.getElementById("ranking-view");
  if (rankingView) {
    rankingView.addEventListener("click", (e) => {
      if (e.target.closest("#open-dna-modal-ranking-btn")) {
        openDnaCardModal();
        return;
      }
      const subTab = e.target.closest(".ranking-subtab[data-ranking-tab]");
      if (subTab) {
        switchRankingTab(subTab.dataset.rankingTab);
        return;
      }
      const decadeTab = e.target.closest("[data-ranking-decade]");
      if (decadeTab) {
        state.rankingDecadeFilter = decadeTab.dataset.rankingDecade || "all";
        renderRankingView();
        return;
      }
      const logYearBtn = e.target.closest("[data-log-year]");
      if (logYearBtn) {
        state.selectedLogYear = logYearBtn.dataset.logYear;
        state._logYearUserChosen = true;
        renderAnnualLogView();
        return;
      }
      if (e.target.closest("#start-batch-battle-btn")) {
        startBatchFiveStarBattle();
        return;
      }
      if (e.target.closest("[data-ranking-go-browse]")) {
        setActiveMainView("browse");
        return;
      }
      const actionBtn = e.target.closest("[data-rank-action]");
      if (actionBtn) {
        e.stopPropagation();
        handleRankingRowAction(actionBtn.dataset.rankAction, actionBtn.dataset.imdbId);
        return;
      }
      const detailTarget = e.target.closest("[data-ranking-detail]");
      if (detailTarget) {
        openMovieModal(detailTarget.dataset.rankingDetail);
      }
    });
  }

  document.getElementById("toggle-unknown-watched-date")?.addEventListener("change", (e) => {
    setUnknownWatchedDatePref(Boolean(e.target.checked), { persist: true });
  });
  document.getElementById("toggle-unknown-watched-date-mobile")?.addEventListener("change", (e) => {
    setUnknownWatchedDatePref(Boolean(e.target.checked), { persist: true });
  });

  document.getElementById("dna-download-btn")?.addEventListener("click", downloadDnaCanvasPng);

  const battleModalBody = document.getElementById("battle-modal-body");
  if (battleModalBody) {
    battleModalBody.addEventListener("click", (e) => {
      const pickBtn = e.target.closest("[data-battle-pick]");
      if (pickBtn) {
        handleBattleChoice(pickBtn.dataset.battlePick);
        return;
      }
      const nextBtn = e.target.closest("[data-battle-next]");
      if (nextBtn && state.battle?.queue?.length > 0) {
        const [nextMovie, ...rest] = state.battle.queue;
        startBattleForMovie(
          nextMovie.imdb_id,
          rest.map((m) => m.imdb_id)
        );
        return;
      }
      const openRankingBtn = e.target.closest("[data-battle-open-ranking]");
      if (openRankingBtn) {
        document.getElementById("battle-modal")?.close();
        state.activeRankingTab = "best";
        setActiveMainView("ranking");
      }
    });
  }

  const yearTabsBar = document.getElementById("year-tabs-bar");
  if (yearTabsBar) {
    yearTabsBar.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-year-tab]");
      if (!tab) return;
      const yearVal = tab.dataset.yearTab;
      clearActivePreset();
      document.getElementById("filter-decade").value = "all";
      document.getElementById("filter-year").value = yearVal;
      renderMovies();
      const activeBtn = yearTabsBar.querySelector(`[data-year-tab="${CSS.escape(yearVal)}"]`);
      if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
        activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  document.querySelectorAll(".view-mode-btn[data-view-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setViewMode(btn.dataset.viewMode, { persist: true, rerender: true });
    });
  });

  document.querySelectorAll(".preset-btn[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyPreset(btn.dataset.preset);
    });
  });

  document.getElementById("gacha-btn").addEventListener("click", openGachaModal);
  document.getElementById("gacha-reroll-btn").addEventListener("click", drawGachaPicks);
  document.getElementById("copy-taste-btn").addEventListener("click", handleCopyTasteData);

  const toggleTasteBtn = document.getElementById("toggle-taste-panel-btn");
  if (toggleTasteBtn) {
    toggleTasteBtn.addEventListener("click", () => {
      setTastePanelOpen(!state.isTastePanelOpen);
    });
  }

  const collapseBtn = document.getElementById("tg-collapse-btn");
  if (collapseBtn) {
    collapseBtn.addEventListener("click", () => {
      setTastePanelOpen(false);
    });
  }

  document.querySelectorAll(".tg-tab[data-tg-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      if (!state.isTastePanelOpen) {
        setTastePanelOpen(true);
      }
      switchTasteTab(tabBtn.dataset.tgTab);
    });
  });

  const tastePanel = document.getElementById("taste-guide-panel");
  if (tastePanel) {
    tastePanel.addEventListener("click", async (e) => {
      if (e.target.closest("#open-dna-modal-taste-btn")) {
        openDnaCardModal();
        return;
      }

      if (e.target.closest("#taste-json-load-current-btn")) {
        const ta = document.getElementById("taste-profile-json-input");
        const statusEl = document.getElementById("taste-json-status");
        if (ta) {
          ta.value = JSON.stringify(state.tasteProfile || state.fallbackTasteProfile || DEFAULT_TASTE_PROFILE, null, 2);
        }
        if (statusEl) statusEl.textContent = "現在のプロファイルを読み込みました。";
        return;
      }

      if (e.target.closest("#taste-json-save-btn")) {
        if (!state.supabase || !state.user?.id || isCurrentViewReadOnly()) {
          showToast("自分のアカウントでログイン中のみ更新できます");
          return;
        }
        const ta = document.getElementById("taste-profile-json-input");
        const statusEl = document.getElementById("taste-json-status");
        const rawText = ta ? ta.value : "";
        const validation =
          typeof V7.validateTasteProfileJson === "function"
            ? V7.validateTasteProfileJson(rawText)
            : { ok: false, profile: null, error: "バリデータが利用できません" };
        if (!validation.ok) {
          if (statusEl) statusEl.textContent = `❌ ${validation.error}`;
          showToast(validation.error);
          return;
        }
        const saveBtn = e.target.closest("#taste-json-save-btn");
        if (saveBtn) saveBtn.disabled = true;
        if (statusEl) statusEl.textContent = "保存中...";
        const nowIso = new Date().toISOString();
        const { error } = await state.supabase
          .from("user_profiles")
          .update({
            taste_profile: validation.profile,
            updated_at: nowIso,
          })
          .eq("user_id", state.user.id);
        if (saveBtn) saveBtn.disabled = false;
        if (error) {
          if (statusEl) statusEl.textContent = `❌ 保存エラー: ${error.message || "権限エラー"}`;
          showToast(`好みプロファイル保存エラー: ${error.message || "権限エラー"}`, { durationMs: 4800 });
          return;
        }
        const ownIdx = state.profiles.findIndex((p) => p && p.user_id === state.user.id);
        if (ownIdx >= 0) {
          state.profiles[ownIdx] = {
            ...state.profiles[ownIdx],
            taste_profile: validation.profile,
            updated_at: nowIso,
          };
        }
        syncActiveProfileState();
        renderMovies();
        showToast("好みプロファイルを保存し、マッチ度を更新しました！");
        return;
      }

      const recBtn = e.target.closest("[data-open-movie]");
      if (recBtn) {
        openMovieModal(recBtn.dataset.openMovie);
        return;
      }

      const dirBtn = e.target.closest("[data-director-dig]");
      if (dirBtn) {
        activateDirectorDig(dirBtn.dataset.directorDig);
        return;
      }

      const genreBtn = e.target.closest("[data-filter-genre]");
      if (genreBtn) {
        setActiveMainView("browse");
        resetAllFilterControls({ preserveSavedPrefs: true });
        document.getElementById("filter-genre").value = genreBtn.dataset.filterGenre;
        document.getElementById("filter-sort").value = "match_desc";
        renderMovies();
        return;
      }

      const queryBtn = e.target.closest("[data-filter-query]");
      if (queryBtn) {
        setActiveMainView("browse");
        resetAllFilterControls({ preserveSavedPrefs: true });
        document.getElementById("filter-query").value = queryBtn.dataset.filterQuery;
        renderMovies();
        return;
      }

      const presetLinkBtn = e.target.closest("[data-apply-preset]");
      if (presetLinkBtn) {
        setActiveMainView("browse");
        const preset = presetLinkBtn.dataset.applyPreset;
        if (state.activePreset !== preset) {
          applyPreset(preset);
        } else {
          renderMovies();
        }
      }
    });
  }

  document.getElementById("member-switcher-bar")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-member-uid]");
    if (chip && chip.dataset.memberUid) {
      switchActiveMember(chip.dataset.memberUid);
    }
  });

  document.getElementById("readonly-member-banner")?.addEventListener("click", (e) => {
    if (e.target.closest("#switch-back-self-btn")) {
      const targetUid = state.user?.id || getDefaultProfile()?.user_id;
      if (targetUid) {
        switchActiveMember(targetUid);
      }
    }
  });

  document.getElementById("profile-settings-btn")?.addEventListener("click", () => {
    openProfileModal({ isFirstLogin: false });
  });

  document.getElementById("profile-emoji-presets")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-emoji]");
    const input = document.getElementById("profile-avatar-emoji");
    if (btn && input) {
      input.value = btn.dataset.emoji || "🎬";
    }
  });

  document.getElementById("profile-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.supabase || !state.user?.id) return;
    const displayName = (document.getElementById("profile-display-name")?.value || "").trim();
    const avatarEmoji = (document.getElementById("profile-avatar-emoji")?.value || "").trim() || "🎬";
    const msgEl = document.getElementById("profile-message");
    if (!displayName) {
      if (msgEl) msgEl.textContent = "ニックネームを入力してください。";
      return;
    }
    if (msgEl) msgEl.textContent = "保存中...";
    const nowIso = new Date().toISOString();
    const { error } = await state.supabase
      .from("user_profiles")
      .update({
        display_name: displayName,
        avatar_emoji: avatarEmoji,
        updated_at: nowIso,
      })
      .eq("user_id", state.user.id);
    if (error) {
      if (msgEl) msgEl.textContent = `エラー: ${error.message || "保存に失敗しました"}`;
      showToast(`プロフィール保存エラー: ${error.message || "権限エラー"}`);
      return;
    }
    const idx = state.profiles.findIndex((p) => p && p.user_id === state.user.id);
    if (idx >= 0) {
      state.profiles[idx] = {
        ...state.profiles[idx],
        display_name: displayName,
        avatar_emoji: avatarEmoji,
        updated_at: nowIso,
      };
    }
    updateAuthUI();
    renderMemberSwitcher();
    renderMovies();
    document.getElementById("profile-modal")?.close();
    showToast(`プロフィールを「${avatarEmoji} ${displayName}」に更新しました`);
  });

  document.getElementById("movies-grid").addEventListener("click", (e) => {
    // ワンタッチ評価バー内部のクリックはモーダルを開かない
    const quickBar = e.target.closest("[data-quick-bar]");
    if (quickBar) {
      e.stopPropagation();
      const actionBtn = e.target.closest("[data-quick-action]");
      if (actionBtn) {
        const action = actionBtn.dataset.quickAction;
        const imdbId = actionBtn.dataset.imdbId;
        const rating = actionBtn.dataset.rating ? Number(actionBtn.dataset.rating) : null;
        handleQuickAction(action, imdbId, rating);
      }
      return;
    }

    const tagBtn = e.target.closest("[data-mood-tag]");
    if (tagBtn) {
      e.stopPropagation();
      activateMoodTagFilter(tagBtn.dataset.moodTag);
      return;
    }

    const card = e.target.closest(".movie-card, .movie-list-row");
    if (card) openMovieModal(card.dataset.imdbId);
  });

  document.body.addEventListener("click", (e) => {
    const dirBtn = e.target.closest("#movie-modal [data-director-dig]");
    if (dirBtn) {
      activateDirectorDig(dirBtn.dataset.directorDig);
      return;
    }

    const tagBtn = e.target.closest("#movie-modal [data-mood-tag]");
    if (tagBtn) {
      activateMoodTagFilter(tagBtn.dataset.moodTag);
      return;
    }

    const gachaDetailBtn = e.target.closest("[data-gacha-detail]");
    if (gachaDetailBtn) {
      const imdbId = gachaDetailBtn.dataset.gachaDetail;
      document.getElementById("gacha-modal").close();
      openMovieModal(imdbId);
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      document.getElementById(closeBtn.dataset.closeModal).close();
    }
  });

  // v7: 気分スライダー トグル & リアルタイム絞り込み
  document.getElementById("toggle-vibe-panel-btn")?.addEventListener("click", () => {
    setVibePanelOpen(!state.isVibePanelOpen);
  });
  document.getElementById("reset-vibe-btn")?.addEventListener("click", () => {
    resetVibeFilter();
    renderMovies();
  });
  const bindVibeRange = (elId, key) => {
    document.getElementById(elId)?.addEventListener("input", (e) => {
      state.vibeFilter[key] = Number(e.target.value);
      updateVibeSliderUI();
      renderMovies();
    });
  };
  bindVibeRange("vibe-pace", "paceMin");
  bindVibeRange("vibe-mind", "mindMin");
  bindVibeRange("vibe-immersion", "immersionMin");
  bindVibeRange("vibe-heaviness", "heavinessMax");
  document.getElementById("vibe-family-ok")?.addEventListener("change", (e) => {
    state.vibeFilter.familyOk = Boolean(e.target.checked);
    updateVibeSliderUI();
    renderMovies();
  });

  // v7: 星座マップ トグル & 戻る & ズーム
  document.getElementById("main-view-list-btn")?.addEventListener("click", () => setActiveMainView("browse"));
  document.getElementById("results-constellation-btn")?.addEventListener("click", () => {
    setActiveMainView("constellation");
  });
  document.getElementById("constellation-back-btn")?.addEventListener("click", () => {
    setActiveMainView("browse");
  });
  document.getElementById("constellation-my-subs-only")?.addEventListener("change", (e) => {
    const checked = Boolean(e.target.checked);
    if (checked && state.mySubscriptions.length === 0) {
      e.target.checked = false;
      state.constellation.mySubsOnly = false;
      showToast("マイサブスクが未登録です（「📺 マイサブスク」から登録できます）", {
        actionLabel: "登録する",
        onAction: openSubscriptionsModal,
        durationMs: 4200,
      });
      return;
    }
    state.constellation.mySubsOnly = checked;
    renderConstellationView();
  });
  document.getElementById("constellation-highlight-85")?.addEventListener("change", (e) => {
    state.constellation.highlight85Only = Boolean(e.target.checked);
    refreshConstellationDiscoveryAndNearby();
    drawConstellationCanvas();
  });
  document.getElementById("constellation-zoom-in")?.addEventListener("click", () => zoomConstellationBy(1.32));
  document.getElementById("constellation-zoom-out")?.addEventListener("click", () => zoomConstellationBy(1 / 1.32));
  document.getElementById("constellation-zoom-reset")?.addEventListener("click", () => {
    animateConstellationViewport(1, 0, 0);
  });

  document.getElementById("auth-btn").addEventListener("click", async () => {
    if (state.isDemo) return;
    if (state.user) {
      await state.supabase.auth.signOut();
      return;
    }
    openAuthModal();
  });

  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    const msg = document.getElementById("auth-message");
    msg.textContent = "送信中...";
    const { error } = await state.supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.href },
    });
    msg.textContent = error
      ? `エラー: ${error.message}`
      : "ログイン用リンクをメール送信しました。受信箱のリンクをクリックしてください。";
  });
}

/* ============================================================================
   🌌 v7+: 映画星座マップ（夜空スターフィールド + 3x2星雲圏 + 連鎖ディスカバリー）
   ============================================================================ */

function buildConstellationMySubIdSet() {
  if (!state.mySubscriptions || state.mySubscriptions.length === 0) {
    return new Set();
  }
  const mySubsLower = state.mySubscriptions.map((s) => normalizeProviderName(s).toLowerCase());
  const matchedSet = new Set();
  for (const m of state.movies) {
    const flatrate = normalizeProviderList(m.jp_providers?.flatrate);
    if (flatrate.some((p) => mySubsLower.some((sub) => String(p || "").toLowerCase().includes(sub)))) {
      matchedSet.add(m.imdb_id);
    }
  }
  return matchedSet;
}

function buildConstellationFilteredIdSet(mySubIdSet = null) {
  const baseList = getFilteredMovies();
  const baseSet = new Set(baseList.map((m) => m.imdb_id));
  if (!state.constellation.mySubsOnly || state.mySubscriptions.length === 0) {
    return baseSet;
  }
  const subSet = mySubIdSet || buildConstellationMySubIdSet();
  const narrowed = new Set();
  for (const id of baseSet) {
    if (subSet.has(id)) narrowed.add(id);
  }
  return narrowed;
}

function getConstellationCanvasMetrics() {
  const canvas = document.getElementById("constellation-canvas");
  const stage = document.getElementById("constellation-stage");
  if (!canvas || !stage) return null;
  const rect = stage.getBoundingClientRect();
  const width = Math.max(280, Math.round(rect.width || stage.clientWidth || 640));
  const height = Math.max(280, Math.round(rect.height || stage.clientHeight || 420));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  return { canvas, width, height, dpr };
}

function projectMapCoordToBase(mapX, mapY, width, height) {
  const padX = 28;
  const padY = 28;
  const usableW = Math.max(40, width - padX * 2);
  const usableH = Math.max(40, height - padY * 2);
  const normX = (mapX - 5) / 90;
  const normY = (mapY - 5) / 90;
  return {
    x: padX + normX * usableW,
    y: padY + normY * usableH,
  };
}

function projectMapCoordToScreen(mapX, mapY, width, height) {
  const c = state.constellation;
  const base = projectMapCoordToBase(mapX, mapY, width, height);
  const cx = width / 2;
  const cy = height / 2;
  return {
    x: cx + (base.x - cx) * c.zoom + c.panX,
    y: cy + (base.y - cy) * c.zoom + c.panY,
  };
}

function projectStarToScreen(star, width, height) {
  return projectMapCoordToScreen(star.mapX, star.mapY, width, height);
}

function animateConstellationViewport(targetZoom, targetPanX, targetPanY, durationMs = 420) {
  const c = state.constellation;
  if (c.animFrameId != null) {
    cancelAnimationFrame(c.animFrameId);
    c.animFrameId = null;
  }
  const startZoom = c.zoom;
  const startPanX = c.panX;
  const startPanY = c.panY;
  const startTime = performance.now();

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / Math.max(1, durationMs));
    const eased = easeOutCubic(progress);
    c.zoom = startZoom + (targetZoom - startZoom) * eased;
    c.panX = startPanX + (targetPanX - startPanX) * eased;
    c.panY = startPanY + (targetPanY - startPanY) * eased;
    drawConstellationCanvas();
    if (progress < 1) {
      c.animFrameId = requestAnimationFrame(step);
    } else {
      c.animFrameId = null;
    }
  };

  c.animFrameId = requestAnimationFrame(step);
}

function focusConstellationOnStar(star, { targetZoom = null, animate = true } = {}) {
  if (!star) return;
  const metrics = getConstellationCanvasMetrics();
  if (!metrics) return;
  const { width, height } = metrics;
  const base = projectMapCoordToBase(star.mapX, star.mapY, width, height);
  const cx = width / 2;
  const cy = height / 2;
  const nextZoom = Math.max(0.8, Math.min(6.0, targetZoom != null ? targetZoom : Math.max(state.constellation.zoom, 2.15)));
  const nextPanX = -(base.x - cx) * nextZoom;
  const nextPanY = -(base.y - cy) * nextZoom;
  if (animate) {
    animateConstellationViewport(nextZoom, nextPanX, nextPanY, 440);
  } else {
    state.constellation.zoom = nextZoom;
    state.constellation.panX = nextPanX;
    state.constellation.panY = nextPanY;
    drawConstellationCanvas();
  }
}

function zoomConstellationBy(factor, anchorX = null, anchorY = null) {
  const metrics = getConstellationCanvasMetrics();
  if (!metrics) return;
  const c = state.constellation;
  if (c.animFrameId != null) {
    cancelAnimationFrame(c.animFrameId);
    c.animFrameId = null;
  }
  const oldZoom = c.zoom;
  const nextZoom = Math.max(0.7, Math.min(8.0, oldZoom * factor));
  if (Math.abs(nextZoom - oldZoom) < 1e-4) return;
  const cx = metrics.width / 2;
  const cy = metrics.height / 2;
  const ax = anchorX != null ? anchorX : cx;
  const ay = anchorY != null ? anchorY : cy;
  const ratio = nextZoom / oldZoom;
  c.panX = ax - cx - (ax - cx - c.panX) * ratio;
  c.panY = ay - cy - (ay - cy - c.panY) * ratio;
  c.zoom = nextZoom;
  drawConstellationCanvas();
}

function updateConstellationTooltip(star) {
  const el = document.getElementById("constellation-tooltip");
  if (!el) return;
  if (!star || !star.movie) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  const m = star.movie;
  const flatrate = normalizeProviderList(m.jp_providers?.flatrate).slice(0, 2);
  const streamText = flatrate.length > 0 ? flatrate.join("・") : "見放題情報なし";
  const catchText = m.ai_catchcopy ? String(m.ai_catchcopy).trim() : "";
  const statusTag =
    star.rating != null
      ? `★${star.rating}`
      : star.isWatchlist
        ? "🔖 観たい"
        : "未視聴";

  el.innerHTML = `
    <div class="const-tt-title">${escapeHtml(getDisplayTitle(m))} <span style="color:var(--text-secondary);font-weight:600">(${m.release_year})</span></div>
    ${catchText ? `<div class="const-tt-catch">${escapeHtml(catchText)}</div>` : ""}
    <div class="const-tt-meta">
      <span class="metric-chip metric-match">マッチ ${star.matchScore}%</span>
      <span class="metric-chip">${escapeHtml(statusTag)}</span>
      <span class="metric-chip">📺 ${escapeHtml(streamText)}</span>
    </div>
    <button type="button" class="btn btn-primary btn-sm const-tt-open-btn" data-const-open="${escapeHtml(m.imdb_id)}">詳細を開く</button>
  `;
  el.classList.remove("hidden");
}

function refreshConstellationDiscoveryAndNearby() {
  const stars = state.constellation.stars || [];
  const originStar = state.constellation.selectedId
    ? stars.find((s) => s.imdb_id === state.constellation.selectedId) || null
    : null;

  const filteredSet = buildConstellationFilteredIdSet();
  const hasFilterConstraints =
    state.constellation.mySubsOnly ||
    (filteredSet && filteredSet.size < state.movies.length);
  const nearbyAllowedSet = hasFilterConstraints ? filteredSet : null;
  const highlight85Only = Boolean(state.constellation.highlight85Only);
  const matchScoreMap = new Map(stars.map((s) => [s.imdb_id, s.matchScore]));

  let nearbyPicks = [];
  if (originStar && originStar.movie && typeof V7.selectConstellationNearbyUnwatched === "function") {
    nearbyPicks = V7.selectConstellationNearbyUnwatched(originStar.movie, state.movies, state.watchMap, {
      limit: 5,
      allowedIdSet: nearbyAllowedSet,
      minMatchScore: highlight85Only ? 85 : null,
      matchScoreMap,
    });
    if (nearbyPicks.length < 5 && nearbyAllowedSet) {
      const relaxed = V7.selectConstellationNearbyUnwatched(originStar.movie, state.movies, state.watchMap, {
        limit: 5,
        allowedIdSet: null,
        minMatchScore: highlight85Only ? 85 : null,
        matchScoreMap,
      });
      const existing = new Set(nearbyPicks.map((p) => p.movie.imdb_id));
      for (const item of relaxed) {
        if (nearbyPicks.length >= 5) break;
        if (!existing.has(item.movie.imdb_id)) {
          nearbyPicks.push(item);
          existing.add(item.movie.imdb_id);
        }
      }
    }
  }
  state.constellation.nearbyPicks = nearbyPicks;

  renderConstellationJumpChips();
  renderConstellationDiscoveryPanel(originStar, nearbyPicks);
}

function selectConstellationOrigin(imdbId, { focus = true, animate = true } = {}) {
  const star = (state.constellation.stars || []).find((s) => s.imdb_id === imdbId) || null;
  if (!star) return;
  state.constellation.selectedId = star.imdb_id;
  state.constellation.initializedOrigin = true;
  refreshConstellationDiscoveryAndNearby();
  updateConstellationTooltip(star);
  if (focus) {
    focusConstellationOnStar(star, { animate });
  } else {
    drawConstellationCanvas();
  }
}

function renderConstellationJumpChips() {
  const container = document.getElementById("constellation-jump-chips");
  if (!container) return;
  const stars = state.constellation.stars || [];
  const chips = typeof V7.getConstellationOriginChips === "function"
    ? V7.getConstellationOriginChips(stars, state.watchMap, 8)
    : [];

  if (chips.length === 0) {
    container.innerHTML = `<span class="const-jump-chip-empty">星をタップして探索開始</span>`;
    return;
  }

  container.innerHTML = chips
    .map((s) => {
      const m = s.movie;
      const isActive = state.constellation.selectedId === s.imdb_id;
      const rankLabel = s.personalRank != null ? `#${s.personalRank}` : s.rating === 5 ? "★5" : "注目";
      const displayTitle = getDisplayTitle(m);
      return `
        <button type="button" class="const-jump-chip ${isActive ? "is-active" : ""}" data-const-jump="${escapeHtml(s.imdb_id)}" role="listitem" title="${escapeHtml(displayTitle)} (${m.release_year})">
          <span class="const-jump-chip-rank">${escapeHtml(rankLabel)}</span>
          <span>${escapeHtml(displayTitle)}</span>
        </button>
      `;
    })
    .join("");
}

function renderConstellationConquestSection() {
  const container = document.getElementById("constellation-conquest-section");
  if (!container) return;
  const areas = state.constellation.gridAreas || [];
  const stars = state.constellation.stars || [];
  if (areas.length === 0 || stars.length === 0 || typeof V7.computeConstellationConquest !== "function") {
    container.innerHTML = "";
    return;
  }

  const conquest = V7.computeConstellationConquest(areas, stars, state.watchMap);
  const rowsHtml = conquest.areas
    .filter((a) => a.totalCount > 0)
    .map((area) => {
      return `
        <button type="button" class="const-conq-row" data-const-area-index="${area.index}" title="${escapeHtml(area.label)} (${area.watchedCount}/${area.totalCount})">
          <div class="const-conq-row-top">
            <span class="const-conq-label">${escapeHtml(area.label)}</span>
            <span class="const-conq-pct">${area.conquestPct}%制覇</span>
          </div>
          <div class="const-conq-track">
            <div class="const-conq-fill" style="width:${area.conquestPct}%;background:rgb(${escapeHtml(area.nebulaRgb || "56, 189, 248")})"></div>
          </div>
        </button>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="const-conq-header">
      <div class="const-conq-title-wrap">
        <h3 class="const-conq-title">🗺️ 星座エリア制覇率</h3>
        <span class="const-conq-overall">全体 ${conquest.overallPct}% (${conquest.overallWatched}/${conquest.overallTotal})</span>
      </div>
      <button id="constellation-unexplored-btn" type="button" class="btn btn-secondary btn-sm const-unexplored-btn">🧭 未踏エリアから一本</button>
    </div>
    <div class="const-conq-grid">${rowsHtml}</div>
  `;
}

function jumpToUnexploredConstellationArea() {
  if (typeof V7.pickUnexploredAreaMovie !== "function") return;
  const filteredSet = buildConstellationFilteredIdSet();
  const hasFilterConstraints =
    state.constellation.mySubsOnly ||
    (filteredSet && filteredSet.size < state.movies.length);
  const allowedIdSet = hasFilterConstraints ? filteredSet : null;

  const pick = V7.pickUnexploredAreaMovie(
    state.constellation.gridAreas,
    state.constellation.stars,
    state.watchMap,
    { allowedIdSet }
  );
  if (!pick || !pick.star) {
    showToast("すべての星座エリアを制覇済みです！🎉");
    return;
  }
  selectConstellationOrigin(pick.star.imdb_id, { focus: true, animate: true });
  showToast(`🧭 ${pick.area.label}（${pick.area.conquestPct}%制覇）から『${getDisplayTitle(pick.movie)}』を選択`);
}

function renderConstellationDiscoveryPanel(originStar, nearbyPicks) {
  const originEl = document.getElementById("constellation-origin-card");
  const nearbyEl = document.getElementById("constellation-nearby-list");
  if (!originEl || !nearbyEl) return;

  const nearbyTitleEl = document.querySelector(".const-nearby-title");
  if (nearbyTitleEl) {
    nearbyTitleEl.textContent = state.constellation.highlight85Only
      ? "✨ すぐ隣のマッチ85%以上・未視聴おすすめ（5本）"
      : "✨ すぐ隣にある未視聴の激似おすすめ（5本）";
  }

  renderConstellationConquestSection();

  if (!originStar || !originStar.movie) {
    originEl.innerHTML = `<div class="const-origin-empty">夜空の星または上の「★5 周辺ジャンプ」から映画を選ぶと、すぐ隣にある未視聴の激似おすすめ5本と星座ラインが表示されます。</div>`;
    nearbyEl.innerHTML = `<div class="const-nearby-empty">起点となる星を選択してください</div>`;
    return;
  }

  const om = originStar.movie;
  const originRankBadge = originStar.personalRank != null
    ? `<span class="badge badge-personal-rank">🏆 ${originStar.personalRank}位</span>`
    : originStar.rating != null
      ? `<span class="badge badge-status">★${originStar.rating}</span>`
      : `<span class="metric-chip metric-match">マッチ ${originStar.matchScore}%</span>`;

  originEl.innerHTML = `
    <div class="const-origin-poster">
      ${renderPosterImageOrFallback(om, { variant: "thumb", loading: "eager" })}
    </div>
    <div class="const-origin-info">
      <div class="const-origin-eyebrow">起点の星</div>
      <h3 class="const-origin-title">${escapeHtml(getDisplayTitle(om))}</h3>
      <div class="const-origin-meta">
        <span>${om.release_year}年</span>
        ${originRankBadge}
      </div>
    </div>
    <div class="const-origin-actions">
      <button type="button" class="btn btn-secondary btn-sm" data-const-detail="${escapeHtml(om.imdb_id)}">詳細</button>
    </div>
  `;

  if (!nearbyPicks || nearbyPicks.length === 0) {
    nearbyEl.innerHTML = state.constellation.highlight85Only
      ? `<div class="const-nearby-empty">この条件でマッチ85%以上の未視聴候補が見つかりませんでした。</div>`
      : `<div class="const-nearby-empty">近傍に未視聴の候補が見つかりませんでした。</div>`;
    attachPosterErrorHandlers(originEl);
    return;
  }

  const starById = new Map((state.constellation.stars || []).map((s) => [s.imdb_id, s]));
  const userSignals = buildUserPreferenceSignals();

  nearbyEl.innerHTML = nearbyPicks
    .map((item) => {
      const m = item.movie;
      const star = starById.get(m.imdb_id);
      const matchScore = star ? star.matchScore : computeMatchScore(m, state.tasteProfile, userSignals);
      const flatrate = normalizeProviderList(m.jp_providers?.flatrate).slice(0, 2);
      const catchText = m.ai_catchcopy ? String(m.ai_catchcopy).trim() : "";
      const flatrateHtml = flatrate.length > 0
        ? flatrate.map((p) => `<span class="badge badge-flatrate">${escapeHtml(p)}</span>`).join("")
        : "";

      return `
        <article class="const-nearby-item" data-const-detail="${escapeHtml(m.imdb_id)}">
          <div class="const-nearby-poster">
            ${renderPosterImageOrFallback(m, { variant: "thumb", loading: "eager" })}
          </div>
          <div class="const-nearby-main">
            <div class="const-nearby-title-row">
              <span class="const-nearby-name">${escapeHtml(getDisplayTitle(m))}</span>
              <span class="const-nearby-year">(${m.release_year})</span>
            </div>
            ${catchText ? `<div class="const-nearby-catch">${escapeHtml(catchText)}</div>` : ""}
            <div class="const-nearby-badges">
              <span class="metric-chip metric-match">マッチ ${matchScore}%</span>
              ${flatrateHtml}
            </div>
          </div>
          <button type="button" class="const-nearby-chain-btn" data-const-chain="${escapeHtml(m.imdb_id)}" title="この映画を起点にしてさらに隣を探索">🎯</button>
        </article>
      `;
    })
    .join("");

  attachPosterErrorHandlers(originEl);
  attachPosterErrorHandlers(nearbyEl);
}

function findStarAtCanvasPoint(px, py) {
  const metrics = getConstellationCanvasMetrics();
  if (!metrics) return null;
  let best = null;
  let bestDist = Infinity;
  const hitThreshold = 16;
  for (const star of state.constellation.stars) {
    const pos = projectStarToScreen(star, metrics.width, metrics.height);
    const dist = Math.hypot(pos.x - px, pos.y - py);
    const r = star.baseRadius * Math.min(1.5, Math.sqrt(state.constellation.zoom)) + 7;
    if (dist <= Math.max(hitThreshold, r) && dist < bestDist) {
      bestDist = dist;
      best = star;
    }
  }
  return best;
}

function drawConstellationCanvas() {
  const metrics = getConstellationCanvasMetrics();
  if (!metrics) return;
  const { canvas, width, height, dpr } = metrics;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  // 1. 夜空の深い放射グラデーション (#080d1a -> #03050a)
  const bgGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    12,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.78
  );
  bgGrad.addColorStop(0, "#080d1a");
  bgGrad.addColorStop(1, "#03050a");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. 繊細な同心円＆方位の天体グリッド
  const gridCenterX = width * 0.5 + state.constellation.panX * 0.12;
  const gridCenterY = height * 0.5 + state.constellation.panY * 0.12;
  const maxGridR = Math.hypot(width, height) * 0.55;
  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.055)";
  ctx.lineWidth = 1;
  for (const frac of [0.24, 0.48, 0.72, 0.96]) {
    ctx.beginPath();
    ctx.arc(gridCenterX, gridCenterY, maxGridR * frac, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.moveTo(gridCenterX - maxGridR, gridCenterY);
  ctx.lineTo(gridCenterX + maxGridR, gridCenterY);
  ctx.moveTo(gridCenterX, gridCenterY - maxGridR);
  ctx.lineTo(gridCenterX, gridCenterY + maxGridR);
  ctx.stroke();
  ctx.restore();

  // 3. 微細背景スターダスト
  for (let i = 0; i < 64; i += 1) {
    const bx = ((i * 197 + 31) % 997) / 997 * width;
    const by = ((i * 313 + 73) % 991) / 991 * height;
    const alpha = 0.06 + (i % 5) * 0.03;
    ctx.fillStyle = `rgba(186, 214, 255, ${alpha})`;
    ctx.fillRect(bx, by, 1.1, 1.1);
  }

  // 4. 3x2 空間グリッドの星雲グラデーション & 透かしエリア名ラベル（凡例・上下左右端との重なり/見切れ防止）
  const stageEl = document.getElementById("constellation-stage");
  const legendEl = stageEl?.querySelector(".constellation-legend-overlay");
  let legendSafeBottom = 72;
  let legendSafeRight = Math.min(width * 0.72, 480);
  if (stageEl && legendEl) {
    const sRect = stageEl.getBoundingClientRect();
    const lRect = legendEl.getBoundingClientRect();
    if (lRect.width > 0 && lRect.height > 0 && sRect.width > 0) {
      legendSafeBottom = Math.max(72, Math.ceil(lRect.bottom - sRect.top + 28));
      legendSafeRight = Math.max(200, Math.ceil(lRect.right - sRect.left + 20));
    }
  }
  const isCompactStage = width < 560;
  const safeLeftMargin = isCompactStage ? 16 : 22;
  const safeRightMargin = isCompactStage ? 16 : 22;
  const safeTopMargin = isCompactStage ? 26 : 28;
  const safeBottomMargin = isCompactStage ? 52 : 52;
  const tooltipEl = stageEl?.querySelector("#constellation-tooltip");
  let tooltipSafeTop = height - safeBottomMargin;
  let tooltipSafeRight = 0;
  if (stageEl && tooltipEl && !tooltipEl.classList.contains("hidden")) {
    const sRect = stageEl.getBoundingClientRect();
    const tRect = tooltipEl.getBoundingClientRect();
    if (tRect.width > 0 && tRect.height > 0 && sRect.width > 0) {
      tooltipSafeTop = Math.min(tooltipSafeTop, Math.max(height * 0.42, tRect.top - sRect.top - 16));
      tooltipSafeRight = Math.max(0, tRect.right - sRect.left + 16);
    }
  }

  const areas = state.constellation.gridAreas || [];
  const baseFontSize = isCompactStage ? 11 : 12;
  const labelCandidatesToLayout = [];

  for (const area of areas) {
    const centerPt = projectMapCoordToScreen(area.centerX, area.centerY, width, height);
    const tl = projectMapCoordToScreen(area.xMin, area.yMin, width, height);
    const br = projectMapCoordToScreen(area.xMax, area.yMax, width, height);
    const cellW = Math.abs(br.x - tl.x);
    const cellH = Math.abs(br.y - tl.y);
    const nebR = Math.max(85, Math.min(cellW, cellH) * 0.68);

    const nebGrad = ctx.createRadialGradient(centerPt.x, centerPt.y, 4, centerPt.x, centerPt.y, nebR);
    nebGrad.addColorStop(0, `rgba(${area.nebulaRgb}, 0.09)`);
    nebGrad.addColorStop(0.55, `rgba(${area.nebulaRgb}, 0.035)`);
    nebGrad.addColorStop(1, `rgba(${area.nebulaRgb}, 0)`);
    ctx.fillStyle = nebGrad;
    ctx.beginPath();
    ctx.arc(centerPt.x, centerPt.y, nebR, 0, Math.PI * 2);
    ctx.fill();

    if (area.label && centerPt.x > -140 && centerPt.x < width + 140 && centerPt.y > -80 && centerPt.y < height + 80) {
      ctx.font = `700 ${baseFontSize}px 'Noto Sans JP', sans-serif`;
      const labelWidth = ctx.measureText(area.label).width;
      labelCandidatesToLayout.push({
        id: area.index,
        rawX: centerPt.x,
        rawY: centerPt.y,
        label: area.label,
        labelWidth,
        labelHeight: baseFontSize + 4,
      });
    }
  }

  const labelOpts = {
    safeLeft: safeLeftMargin,
    safeRight: safeRightMargin,
    safeTop: safeTopMargin,
    safeBottom: safeBottomMargin,
    legendRight: legendSafeRight,
    legendBottom: legendSafeBottom,
    tooltipRight: tooltipSafeRight,
    tooltipTop: tooltipSafeTop,
  };
  const placedNebulaLabels =
    typeof V7.layoutNebulaAreaLabels === "function"
      ? V7.layoutNebulaAreaLabels(labelCandidatesToLayout, width, height, labelOpts)
      : labelCandidatesToLayout.map((item) => {
          const pos =
            typeof V7.computeNebulaAreaLabelPosition === "function"
              ? V7.computeNebulaAreaLabelPosition(item.rawX, item.rawY, item.labelWidth, width, height, labelOpts)
              : { x: item.rawX, y: item.rawY };
          return { ...item, x: pos.x, y: pos.y, text: item.label, fontScale: 1 };
        });

  for (const placed of placedNebulaLabels) {
    ctx.save();
    const scaledSize = Math.max(9, Math.round(baseFontSize * (placed.fontScale || 1)));
    ctx.font = `700 ${scaledSize}px 'Noto Sans JP', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(210, 230, 255, 0.30)";
    ctx.fillText(placed.text || placed.label, placed.x, placed.y);
    ctx.restore();
  }

  const stars = state.constellation.stars || [];
  if (stars.length === 0) {
    ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
    ctx.font = "600 13px 'Noto Sans JP', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("星座座標（map_x, map_y）が設定された映画がありません", width / 2, height / 2);
    ctx.restore();
    return;
  }

  const zoomScale = Math.min(1.55, 0.85 + 0.2 * state.constellation.zoom);
  const drawOrder = {
    unwatched_dim: 0,
    watched: 1,
    unwatched_bright: 2,
    watchlist: 3,
    rating5: 4,
  };
  const sorted = [...stars].sort((a, b) => (drawOrder[a.category] || 0) - (drawOrder[b.category] || 0));

  const activeId = state.constellation.selectedId || state.constellation.hoveredId;
  const activeStar = activeId ? stars.find((s) => s.imdb_id === activeId) || null : null;

  const connectedIdSet = new Set();
  if (state.constellation.selectedId && Array.isArray(state.constellation.nearbyPicks)) {
    for (const item of state.constellation.nearbyPicks) {
      if (item?.movie?.imdb_id) connectedIdSet.add(item.movie.imdb_id);
    }
  } else if (activeStar && Array.isArray(activeStar.movie?.similar_ids)) {
    for (const id of activeStar.movie.similar_ids.slice(0, 5)) {
      connectedIdSet.add(id);
    }
  }

  // 5. 起点と近傍5本の輝く星座ライン
  if (activeStar) {
    const p1 = projectStarToScreen(activeStar, width, height);
    for (const other of stars) {
      if (!connectedIdSet.has(other.imdb_id)) continue;
      const p2 = projectStarToScreen(other, width, height);
      ctx.save();
      ctx.shadowColor = "rgba(56, 189, 248, 0.7)";
      ctx.shadowBlur = 8;
      const lineGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
      lineGrad.addColorStop(0, "rgba(245, 196, 81, 0.78)");
      lineGrad.addColorStop(1, "rgba(56, 189, 248, 0.65)");
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 6. 星の描画
  const highlight85Only = Boolean(state.constellation.highlight85Only);
  const mySubsOnly = Boolean(state.constellation.mySubsOnly);
  const screenPts = new Map();

  for (const s of sorted) {
    const pos = projectStarToScreen(s, width, height);
    screenPts.set(s.imdb_id, pos);
    if (pos.x < -30 || pos.x > width + 30 || pos.y < -30 || pos.y > height + 30) continue;

    const isOrigin = s.imdb_id === activeId;
    const isNeighbor = connectedIdSet.has(s.imdb_id);
    const is85Unwatched = !s.isWatched && s.matchScore >= 85;
    let dimMultiplier = 1.0;

    if (highlight85Only && !isOrigin && !isNeighbor) {
      if (!is85Unwatched) {
        dimMultiplier = s.category === "rating5" ? 0.22 : 0.08;
      }
    } else if (mySubsOnly && !s.isMatchesFilter && !isOrigin && !isNeighbor && s.category !== "rating5") {
      dimMultiplier = 0.22;
    }

    const r = s.baseRadius * (s.category === "unwatched_dim" ? Math.min(1.2, zoomScale) : zoomScale);

    ctx.save();
    ctx.globalAlpha = dimMultiplier;

    if (s.category === "rating5") {
      // 暖かいゴールド + ソフトハロー (r 5.0-6.2px)
      const haloR = r * 2.4;
      const haloGrad = ctx.createRadialGradient(pos.x, pos.y, r * 0.3, pos.x, pos.y, haloR);
      haloGrad.addColorStop(0, "rgba(245, 196, 81, 0.42)");
      haloGrad.addColorStop(1, "rgba(245, 196, 81, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowColor = "rgba(245, 196, 81, 0.85)";
      ctx.shadowBlur = isOrigin ? 18 : 11;
      ctx.fillStyle = "#f5c451";
    } else if (s.category === "watchlist") {
      // 小さなシアンの輝き (#38bdf8)
      ctx.shadowColor = "rgba(56, 189, 248, 0.85)";
      ctx.shadowBlur = isOrigin || isNeighbor ? 14 : 9;
      ctx.fillStyle = "#38bdf8";
    } else if (s.category === "watched") {
      // 既見★4以下: 落ち着いたグレーブルー (r 1.8px)
      ctx.fillStyle = "rgba(125, 145, 175, 0.58)";
    } else if (s.category === "unwatched_bright") {
      // 未視聴有望 (match>=85% or マイサブスク一致): 明るいシアンホワイト (r 2.8-3.4px)
      ctx.shadowColor = "rgba(125, 211, 252, 0.72)";
      ctx.shadowBlur = isNeighbor || isOrigin ? 12 : 7;
      ctx.fillStyle = "#e0f2fe";
    } else {
      // 通常未視聴: 淡い青白スターダスト (r 1.4-2.2px, alpha 0.25-0.42)
      ctx.fillStyle = `rgba(186, 214, 255, ${s.stardustAlpha || 0.32})`;
    }

    const starRadius = isOrigin
      ? r + 1.8
      : isNeighbor
        ? Math.max(r, 3.6)
        : highlight85Only && is85Unwatched
          ? Math.max(r, 3.6)
          : r;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, starRadius, 0, Math.PI * 2);
    ctx.fill();

    if (highlight85Only && is85Unwatched && !isOrigin && !isNeighbor) {
      ctx.strokeStyle = "rgba(125, 211, 252, 0.65)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, starRadius + 2.4, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (isOrigin) {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r + 5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (isNeighbor) {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.9)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, Math.max(r, 3.6) + 3.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 7. ラベル重なり回避: 選択星 + 接続近傍星 + 上位ランク8-10本のみ表示
  const labelCandidates = [];
  const seenLabelIds = new Set();
  const pushCandidate = (star, force = false) => {
    if (!star || seenLabelIds.has(star.imdb_id)) return;
    seenLabelIds.add(star.imdb_id);
    labelCandidates.push({ star, force });
  };

  if (activeStar) pushCandidate(activeStar, true);
  for (const s of stars) {
    if (connectedIdSet.has(s.imdb_id)) pushCandidate(s, true);
  }
  const topRanked = [...stars]
    .filter((s) => s.category === "rating5" || s.personalRank != null)
    .sort((a, b) => b.labelPriority - a.labelPriority)
    .slice(0, 9);
  for (const s of topRanked) pushCandidate(s, false);

  const placedBoxes = [];
  ctx.font = "600 11px 'Noto Sans JP', sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  for (const { star: s, force } of labelCandidates) {
    const pos = screenPts.get(s.imdb_id);
    if (!pos || pos.x < 8 || pos.x > width - 36 || pos.y < 14 || pos.y > height - 14) continue;
    const title = String(getDisplayTitle(s.movie) || "").slice(0, 15);
    const tx = pos.x + s.baseRadius * zoomScale + 6;
    const ty = pos.y;
    const tw = ctx.measureText(title).width;
    const clampedTx = tx + tw + 8 > width ? Math.max(8, pos.x - s.baseRadius * zoomScale - 6 - tw) : tx;
    const box = { x1: clampedTx - 3, y1: ty - 8, x2: clampedTx + tw + 5, y2: ty + 8 };
    const overlaps = placedBoxes.some(
      (b) => !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2)
    );
    if (overlaps && !force) continue;
    if (overlaps && force) {
      // 選択星・接続星のみ重複が避けられない場合も上方向シフトを試す
      const shiftedBox = { x1: box.x1, y1: box.y1 - 16, x2: box.x2, y2: box.y2 - 16 };
      const stillOverlaps = placedBoxes.some(
        (b) => !(shiftedBox.x2 < b.x1 || shiftedBox.x1 > b.x2 || shiftedBox.y2 < b.y1 || shiftedBox.y1 > b.y2)
      );
      if (stillOverlaps) continue;
      placedBoxes.push(shiftedBox);
      ctx.fillStyle = "rgba(3, 5, 10, 0.78)";
      ctx.fillRect(shiftedBox.x1, shiftedBox.y1, shiftedBox.x2 - shiftedBox.x1, shiftedBox.y2 - shiftedBox.y1);
      ctx.fillStyle = s.imdb_id === activeId ? "#fef3c7" : connectedIdSet.has(s.imdb_id) ? "#bae6fd" : "#e2e8f0";
      ctx.fillText(title, clampedTx, ty - 16);
      continue;
    }
    placedBoxes.push(box);

    ctx.fillStyle = "rgba(3, 5, 10, 0.78)";
    ctx.fillRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
    ctx.fillStyle =
      s.imdb_id === activeId
        ? "#fef3c7"
        : connectedIdSet.has(s.imdb_id)
          ? "#bae6fd"
          : s.category === "rating5"
            ? "#fde68a"
            : "#e2e8f0";
    ctx.fillText(title, clampedTx, ty);
  }

  ctx.restore();
}

function bindConstellationCanvasEvents() {
  if (state.constellation.eventsBound) return;
  const canvas = document.getElementById("constellation-canvas");
  const tooltip = document.getElementById("constellation-tooltip");
  const jumpChips = document.getElementById("constellation-jump-chips");
  const discoveryPanel = document.getElementById("constellation-discovery-panel");
  if (!canvas) return;
  state.constellation.eventsBound = true;

  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;
  let pinchStartDist = 0;

  const getLocalXY = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (state.constellation.animFrameId != null) {
      cancelAnimationFrame(state.constellation.animFrameId);
      state.constellation.animFrameId = null;
    }
    dragging = true;
    dragMoved = false;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    const pt = getLocalXY(e.clientX, e.clientY);
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 3) dragMoved = true;
      state.constellation.panX += dx;
      state.constellation.panY += dy;
      lastX = e.clientX;
      lastY = e.clientY;
      drawConstellationCanvas();
      return;
    }
    const hit = findStarAtCanvasPoint(pt.x, pt.y);
    const nextHoverId = hit ? hit.imdb_id : null;
    if (nextHoverId !== state.constellation.hoveredId) {
      state.constellation.hoveredId = nextHoverId;
      canvas.style.cursor = hit ? "pointer" : "grab";
      if (!state.constellation.selectedId) {
        updateConstellationTooltip(hit);
      }
      drawConstellationCanvas();
    }
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    if (!dragMoved) {
      const pt = getLocalXY(e.clientX, e.clientY);
      const hit = findStarAtCanvasPoint(pt.x, pt.y);
      if (hit) {
        if (state.constellation.selectedId === hit.imdb_id) {
          openMovieModal(hit.imdb_id);
        } else {
          selectConstellationOrigin(hit.imdb_id, { focus: true, animate: true });
        }
      } else {
        state.constellation.selectedId = null;
        refreshConstellationDiscoveryAndNearby();
        updateConstellationTooltip(null);
        drawConstellationCanvas();
      }
    }
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", () => {
    dragging = false;
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const pt = getLocalXY(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      zoomConstellationBy(factor, pt.x, pt.y);
    },
    { passive: false }
  );

  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const curDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = curDist / pinchStartDist;
        if (Math.abs(factor - 1) > 0.03) {
          const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
          const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
          const pt = getLocalXY(midX, midY);
          zoomConstellationBy(factor, pt.x, pt.y);
          pinchStartDist = curDist;
        }
      }
    },
    { passive: false }
  );

  if (tooltip) {
    tooltip.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-const-open]");
      if (btn) {
        openMovieModal(btn.dataset.constOpen);
      }
    });
  }

  if (jumpChips) {
    jumpChips.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-const-jump]");
      if (chip) {
        selectConstellationOrigin(chip.dataset.constJump, { focus: true, animate: true });
      }
    });
  }

  if (discoveryPanel) {
    discoveryPanel.addEventListener("click", (e) => {
      if (e.target.closest("#constellation-unexplored-btn")) {
        jumpToUnexploredConstellationArea();
        return;
      }
      const areaBtn = e.target.closest("[data-const-area-index]");
      if (areaBtn) {
        const idx = Number(areaBtn.dataset.constAreaIndex);
        const area = (state.constellation.gridAreas || []).find((a) => a.index === idx);
        if (area) {
          const starById = new Map((state.constellation.stars || []).map((s) => [s.imdb_id, s]));
          const unwatched = (area.starIds || [])
            .map((id) => starById.get(id))
            .filter((s) => s && !s.isWatched)
            .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
          const targetStar = unwatched[0] || (area.starIds || []).map((id) => starById.get(id)).find(Boolean);
          if (targetStar) {
            selectConstellationOrigin(targetStar.imdb_id, { focus: true, animate: true });
          }
        }
        return;
      }
      const chainBtn = e.target.closest("[data-const-chain]");
      if (chainBtn) {
        e.stopPropagation();
        selectConstellationOrigin(chainBtn.dataset.constChain, { focus: true, animate: true });
        return;
      }
      const detailTarget = e.target.closest("[data-const-detail]");
      if (detailTarget) {
        openMovieModal(detailTarget.dataset.constDetail);
      }
    });
  }

  window.addEventListener("resize", () => {
    if (state.activeMainView === "constellation") {
      drawConstellationCanvas();
    }
  });
}

function renderConstellationView() {
  bindConstellationCanvasEvents();

  const userSignals = buildUserPreferenceSignals();
  const matchMap = new Map();
  for (const m of state.movies) {
    matchMap.set(m.imdb_id, computeMatchScore(m, state.tasteProfile, userSignals));
  }
  const mySubIdSet = buildConstellationMySubIdSet();
  const filteredSet = buildConstellationFilteredIdSet(mySubIdSet);
  const model = V7.buildConstellationStarModel
    ? V7.buildConstellationStarModel(state.movies, state.watchMap, filteredSet, matchMap, { mySubIdSet })
    : { stars: [], missingCount: state.movies.length, totalCount: state.movies.length };

  state.constellation.stars = model.stars;
  state.constellation.missingCount = model.missingCount;
  state.constellation.gridAreas = typeof V7.computeConstellationGridAreas === "function"
    ? V7.computeConstellationGridAreas(model.stars, 3, 2)
    : [];

  const hintEl = document.getElementById("constellation-missing-hint");
  if (hintEl) {
    if (model.stars.length === 0) {
      hintEl.textContent =
        "星座マップの座標（map_x / map_y）がまだ生成されていません。自宅PCで `python pipeline/build_constellation.py` を実行すると星空が点灯します。";
      hintEl.classList.remove("hidden");
    } else if (model.missingCount > 0) {
      hintEl.textContent = `${model.stars.length}本を星座に配置中（座標未生成の ${model.missingCount}本はスキップ中）`;
      hintEl.classList.remove("hidden");
    } else {
      hintEl.classList.add("hidden");
      hintEl.textContent = "";
    }
  }

  // 初回表示時は #1 ランクまたは最上位 ★5 を自動で起点に選択
  let shouldAutoFocus = false;
  if (!state.constellation.initializedOrigin && !state.constellation.selectedId && model.stars.length > 0) {
    const defaultOrigin = typeof V7.pickDefaultConstellationOrigin === "function"
      ? V7.pickDefaultConstellationOrigin(model.stars, state.watchMap)
      : model.stars[0];
    if (defaultOrigin) {
      state.constellation.selectedId = defaultOrigin.imdb_id;
      state.constellation.initializedOrigin = true;
      shouldAutoFocus = true;
    }
  } else if (
    state.constellation.selectedId &&
    !model.stars.some((s) => s.imdb_id === state.constellation.selectedId)
  ) {
    state.constellation.selectedId = null;
  }

  refreshConstellationDiscoveryAndNearby();

  const activeStar = state.constellation.selectedId
    ? model.stars.find((s) => s.imdb_id === state.constellation.selectedId) || null
    : null;
  updateConstellationTooltip(activeStar);
  requestAnimationFrame(() => {
    if (shouldAutoFocus && activeStar) {
      focusConstellationOnStar(activeStar, { targetZoom: 1.85, animate: false });
    } else {
      drawConstellationCanvas();
    }
  });
}

initApp();
