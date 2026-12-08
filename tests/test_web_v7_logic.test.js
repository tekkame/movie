const test = require("node:test");
const assert = require("node:assert/strict");
const logic = require("../web/v7_logic.js");

test("vibe filter inactive includes movies with null vibe_scores", () => {
  const movieNoVibe = { imdb_id: "tt1", vibe_scores: null };
  assert.equal(logic.isVibeFilterActive(logic.DEFAULT_VIBE_FILTER), false);
  assert.equal(logic.matchesVibeFilter(movieNoVibe, logic.DEFAULT_VIBE_FILTER), true);
});

test("vibe filter active excludes movies with null vibe_scores and checks thresholds", () => {
  const filter = {
    paceMin: 4,
    mindMin: 1,
    immersionMin: 1,
    heavinessMax: 3,
    familyOk: true,
  };
  assert.equal(logic.isVibeFilterActive(filter), true);
  assert.equal(logic.matchesVibeFilter({ imdb_id: "tt_null", vibe_scores: null }, filter), false);
  assert.equal(
    logic.matchesVibeFilter(
      { imdb_id: "tt_pass", vibe_scores: { pace: 4, mind: 2, immersion: 3, heaviness: 3, family: 4 } },
      filter
    ),
    true
  );
  assert.equal(
    logic.matchesVibeFilter(
      { imdb_id: "tt_fail_family", vibe_scores: { pace: 5, mind: 2, immersion: 5, heaviness: 2, family: 3 } },
      filter
    ),
    false
  );
  assert.equal(
    logic.matchesVibeFilter(
      { imdb_id: "tt_fail_heavy", vibe_scores: { pace: 5, mind: 2, immersion: 5, heaviness: 4, family: 5 } },
      filter
    ),
    false
  );
});

test("renderVibeStarText formats 1-5 stars", () => {
  assert.equal(logic.renderVibeStarText(4), "★★★★☆");
  assert.equal(logic.renderVibeStarText(1), "★☆☆☆☆");
  assert.equal(logic.renderVibeStarText(8), "★★★★★");
});

test("buildConstellationStarModel categorizes stars with stardust/promising radii and skips missing coordinates", () => {
  const movies = [
    { imdb_id: "tt5", title_ja: "最高", map_x: 10, map_y: 20, composite_score: 90 },
    { imdb_id: "tt3", title_ja: "既見", map_x: 30, map_y: 40, composite_score: 80 },
    { imdb_id: "ttwl", title_ja: "観たい", map_x: 50, map_y: 60, composite_score: 85 },
    { imdb_id: "ttub", title_ja: "有望", map_x: 70, map_y: 80, composite_score: 75 },
    { imdb_id: "ttsub", title_ja: "サブスク一致", map_x: 75, map_y: 82, composite_score: 72 },
    { imdb_id: "ttud", title_ja: "通常未視聴", map_x: 85, map_y: 90, composite_score: 70 },
    { imdb_id: "ttnone", title_ja: "座標なし", map_x: null, map_y: null, composite_score: 88 },
  ];
  const watchMap = {
    tt5: { status: "watched", my_rating: 5, personal_rank: 1 },
    tt3: { status: "watched", my_rating: 3 },
    ttwl: { status: "watchlist" },
  };
  const filteredSet = new Set(["tt5", "tt3", "ttwl", "ttub", "ttsub", "ttud"]);
  const matchMap = new Map([
    ["ttub", 94],
    ["ttsub", 78],
    ["ttud", 72],
  ]);
  const mySubIdSet = new Set(["ttsub"]);

  const model = logic.buildConstellationStarModel(movies, watchMap, filteredSet, matchMap, { mySubIdSet });
  assert.equal(model.totalCount, 7);
  assert.equal(model.missingCount, 1);
  assert.equal(model.stars.length, 6);

  const byId = Object.fromEntries(model.stars.map((s) => [s.imdb_id, s]));
  assert.equal(byId.tt5.category, "rating5");
  assert.ok(byId.tt5.baseRadius >= 5.0 && byId.tt5.baseRadius <= 6.2);
  assert.equal(byId.tt3.category, "watched");
  assert.equal(byId.tt3.baseRadius, 1.8);
  assert.equal(byId.ttwl.category, "watchlist");
  assert.equal(byId.ttub.category, "unwatched_bright");
  assert.ok(byId.ttub.baseRadius >= 2.8 && byId.ttub.baseRadius <= 3.4);
  assert.equal(byId.ttsub.category, "unwatched_bright");
  assert.equal(byId.ttud.category, "unwatched_dim");
  assert.ok(byId.ttud.baseRadius >= 1.4 && byId.ttud.baseRadius <= 2.2);
  assert.ok(byId.ttud.stardustAlpha >= 0.25 && byId.ttud.stardustAlpha <= 0.42);
  assert.ok(byId.ttub.baseRadius > byId.ttud.baseRadius);
});

test("computeConstellationGridAreas divides 3x2 grid and produces 6 non-duplicate area labels", () => {
  const stars = [
    { imdb_id: "c00a", mapX: 12, mapY: 18, movie: { genres: ["Drama", "Romance"], mood_tags: ["余韻ドラマ"] } },
    { imdb_id: "c00b", mapX: 18, mapY: 24, movie: { genres: ["Drama", "Romance"], mood_tags: ["欧州シネマ"] } },
    { imdb_id: "c10a", mapX: 48, mapY: 22, movie: { genres: ["Crime", "Thriller"], mood_tags: ["重厚サスペンス"] } },
    { imdb_id: "c10b", mapX: 52, mapY: 26, movie: { genres: ["Crime", "Mystery"], mood_tags: ["頭脳戦・ミステリー"] } },
    { imdb_id: "c20a", mapX: 78, mapY: 20, movie: { genres: ["Sci-Fi", "Action"], mood_tags: ["SF・世界観没入"] } },
    { imdb_id: "c20b", mapX: 84, mapY: 28, movie: { genres: ["Sci-Fi", "Action"], mood_tags: ["爽快アクション"] } },
    { imdb_id: "c01a", mapX: 15, mapY: 68, movie: { genres: ["Drama", "Biography"], mood_tags: ["社会派・実話"] } },
    { imdb_id: "c01b", mapX: 20, mapY: 74, movie: { genres: ["Drama", "History"], mood_tags: ["アジア傑作"] } },
    { imdb_id: "c11a", mapX: 50, mapY: 70, movie: { genres: ["Horror", "Thriller"], mood_tags: ["不穏・ホラー"] } },
    { imdb_id: "c11b", mapX: 55, mapY: 75, movie: { genres: ["Horror", "Mystery"], mood_tags: ["不穏・ホラー"] } },
    { imdb_id: "c21a", mapX: 80, mapY: 72, movie: { genres: ["Animation", "Adventure"], mood_tags: ["本格アニメ"] } },
    { imdb_id: "c21b", mapX: 86, mapY: 80, movie: { genres: ["Animation", "Fantasy"], mood_tags: ["本格アニメ"] } },
  ];

  const areas = logic.computeConstellationGridAreas(stars, 3, 2);
  assert.equal(areas.length, 6);
  const labels = areas.map((a) => a.label);
  assert.equal(new Set(labels).size, 6, `expected 6 unique labels, got ${JSON.stringify(labels)}`);
  for (const area of areas) {
    assert.ok(area.label && area.label.endsWith("圏") || area.label.endsWith("星域"));
  }
  const scifiArea = areas.find((a) => a.col === 2 && a.row === 0);
  assert.ok(scifiArea.label.includes("SF") || scifiArea.label.includes("アクション"), scifiArea.label);
});

test("selectConstellationNearbyUnwatched prioritizes similar_ids and fills up to 5 by Euclidean distance", () => {
  const origin = {
    imdb_id: "tt_origin",
    map_x: 50,
    map_y: 50,
    similar_ids: ["tt_watched_sim", "tt_sim_1", "tt_sim_2"],
  };
  const allMovies = [
    origin,
    { imdb_id: "tt_watched_sim", map_x: 51, map_y: 50, composite_score: 90 },
    { imdb_id: "tt_sim_1", map_x: 75, map_y: 75, composite_score: 85 },
    { imdb_id: "tt_sim_2", map_x: 68, map_y: 55, composite_score: 82 },
    { imdb_id: "tt_near_a", map_x: 51, map_y: 51, composite_score: 79 },
    { imdb_id: "tt_near_b", map_x: 53, map_y: 52, composite_score: 88 },
    { imdb_id: "tt_near_c", map_x: 45, map_y: 47, composite_score: 77 },
    { imdb_id: "tt_far", map_x: 10, map_y: 10, composite_score: 95 },
    { imdb_id: "tt_watched_near", map_x: 50.2, map_y: 50.2, composite_score: 99 },
    { imdb_id: "tt_no_coords", map_x: null, map_y: null, composite_score: 95 },
  ];
  const watchMap = {
    tt_watched_sim: { status: "watched", my_rating: 5 },
    tt_watched_near: { status: "watched", my_rating: 4 },
  };

  const picks = logic.selectConstellationNearbyUnwatched(origin, allMovies, watchMap, { limit: 5 });
  assert.deepEqual(
    picks.map((p) => p.movie.imdb_id),
    ["tt_sim_1", "tt_sim_2", "tt_near_a", "tt_near_b", "tt_near_c"]
  );
  assert.equal(picks[0].source, "similar");
  assert.equal(picks[2].source, "distance");
});

test("getConstellationOriginChips and pickDefaultConstellationOrigin prefer #1 ranked then top ★5", () => {
  const stars = [
    { imdb_id: "tt_r2", personalRank: 2, rating: 5, matchScore: 90, movie: { imdb_id: "tt_r2", composite_score: 92 } },
    { imdb_id: "tt_r5", personalRank: null, rating: 5, matchScore: 95, movie: { imdb_id: "tt_r5", composite_score: 95 } },
    { imdb_id: "tt_r1", personalRank: 1, rating: 5, matchScore: 89, movie: { imdb_id: "tt_r1", composite_score: 88 } },
    { imdb_id: "tt_other", personalRank: null, rating: null, matchScore: 97, movie: { imdb_id: "tt_other", composite_score: 90 } },
  ];
  const chips = logic.getConstellationOriginChips(stars, {}, 8);
  assert.deepEqual(chips.map((c) => c.imdb_id), ["tt_r1", "tt_r2", "tt_r5"]);
  assert.equal(logic.pickDefaultConstellationOrigin(stars, {}).imdb_id, "tt_r1");
});

test("mergeSimilarUnwatchedMovies prioritizes unwatched similar_ids then fills with rule-based", () => {
  const target = {
    imdb_id: "tt0",
    similar_ids: ["tt_watched", "tt_sim1", "tt_sim2"],
  };
  const allMovies = [
    target,
    { imdb_id: "tt_watched", title_ja: "Watched" },
    { imdb_id: "tt_sim1", title_ja: "Sim1" },
    { imdb_id: "tt_sim2", title_ja: "Sim2" },
    { imdb_id: "tt_rule1", title_ja: "Rule1" },
    { imdb_id: "tt_rule2", title_ja: "Rule2" },
  ];
  const watchMap = {
    tt_watched: { status: "watched", my_rating: 4 },
  };
  const ruleScorer = () => [
    { movie: allMovies[2], simScore: 99, matchScore: 80, reasonLabel: "Sci-Fi" }, // duplicate tt_sim1
    { movie: allMovies[4], simScore: 70, matchScore: 85, reasonLabel: "Thriller" },
    { movie: allMovies[5], simScore: 60, matchScore: 75, reasonLabel: "Drama" },
  ];

  const merged = logic.mergeSimilarUnwatchedMovies(target, allMovies, watchMap, ruleScorer, 3);
  assert.deepEqual(
    merged.map((x) => x.movie.imdb_id),
    ["tt_sim1", "tt_sim2", "tt_rule1"]
  );
  assert.equal(merged[0].source, "embedding");
  assert.equal(merged[2].source, "rule");
});

test("normalizeSearchText and matchesMovieSearchQuery reliably match tt0080455 (ブルース・ブラザーズ / ブルース・ブラザース)", () => {
  const bluesBrothers = {
    imdb_id: "tt0080455",
    title_ja: "ブルース・ブラザース",
    title_en: "The Blues Brothers",
    original_title: "The Blues Brothers",
    director: "John Landis",
    genres: ["Adventure", "Comedy", "Crime"],
    mood_tags: ["重厚サスペンス", "痛快・ブラックコメディ"],
    ai_catchcopy: null,
    country: "United States",
  };

  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "ブルース・ブラザーズ"), true);
  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "ブルース・ブラザース"), true);
  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "ブルース･ブラザーズ"), true);
  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "ブルースブラザーズ"), true);
  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "ぶるーす・ぶらざーず"), true);
  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "ﾌﾞﾙｰｽ・ﾌﾞﾗｻﾞｰｽﾞ"), true);
  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "Blues Brothers"), true);
  assert.equal(logic.matchesMovieSearchQuery(bluesBrothers, "存在しない映画"), false);

  assert.equal(
    logic.normalizeSearchText("スパイダーマン：アクロス・ザ・スパイダーバース"),
    logic.normalizeSearchText("スパイダーマン:アクロス･ザ･スパイダーバース")
  );
  assert.equal(logic.normalizeSearchText("Se7en / ｾﾌﾞﾝ"), "se7enせふん");
  assert.equal(logic.normalizeSearchText(null), "");
});

test("computeNebulaAreaLabelPosition keeps area labels clear of top-left legend and bottom/edge clipping", () => {
  const topLeft = logic.computeNebulaAreaLabelPosition(180, 14, 140, 820, 560, {
    safeLeft: 20,
    safeRight: 20,
    safeTop: 24,
    safeBottom: 28,
    legendRight: 400,
    legendBottom: 56,
  });
  assert.ok(topLeft.y >= 56, `expected y >= 56, got ${topLeft.y}`);
  assert.ok(topLeft.x - 70 >= 20, `expected left edge >= 20, got ${topLeft.x - 70}`);

  const bottomClipped = logic.computeNebulaAreaLabelPosition(805, 558, 160, 820, 560, {
    safeLeft: 20,
    safeRight: 20,
    safeTop: 24,
    safeBottom: 46,
    tooltipRight: 310,
    tooltipTop: 400,
  });
  assert.ok(bottomClipped.y <= 560 - 46, `expected bottom y <= 514, got ${bottomClipped.y}`);
  assert.ok(bottomClipped.x + 80 <= 820 - 20, `expected right edge <= 800, got ${bottomClipped.x + 80}`);

  const bottomLeftTooltip = logic.computeNebulaAreaLabelPosition(180, 500, 140, 820, 560, {
    safeLeft: 20,
    safeRight: 20,
    safeTop: 24,
    safeBottom: 46,
    tooltipRight: 310,
    tooltipTop: 400,
  });
  assert.ok(bottomLeftTooltip.y <= 400, `expected y <= 400 above tooltip, got ${bottomLeftTooltip.y}`);
});

test("computeMatchScore applies avoid_directors penalty (-8) to Damien Chazelle (tt3783958) and jp_anime_bonus", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const profile = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "web", "taste_profile.json"), "utf8")
  );
  assert.deepEqual(profile.avoid_directors, ["Damien Chazelle"]);
  assert.equal(profile.avoid_director_penalty, -8.0);

  // 1. Damien Chazelle 減点検証 (tt3783958 La La Land 実データ)
  const laLaLand = {
    imdb_id: "tt3783958",
    release_year: 2016,
    genres: ["Comedy", "Drama", "Music"],
    director: "Damien Chazelle",
    original_language: "en",
    imdb_rating: 8.0,
    metascore: 94,
    rt_score: 91,
    awards_bonus: 10,
    runtime_minutes: 128,
  };
  const sameFilmWithoutPenalty = {
    ...laLaLand,
    director: "Other Director",
  };
  const chazelleScore = logic.computeMatchScore(laLaLand, profile, null);
  const neutralScore = logic.computeMatchScore(sameFilmWithoutPenalty, profile, null);
  assert.equal(chazelleScore, 76);
  assert.equal(neutralScore, 84);
  assert.equal(neutralScore - chazelleScore, 8);

  // 2. 日本アニメ別加点 (jp_anime_bonus) 検証: 同じAnimationでも ja は en より加点される
  const jpAnime = {
    imdb_id: "tt_jp_anime",
    release_year: 2016,
    genres: ["Animation", "Drama"],
    director: "Other Director",
    original_language: "ja",
    imdb_rating: 8.0,
    metascore: 80,
    rt_score: 85,
    awards_bonus: 0,
  };
  const westernAnime = {
    ...jpAnime,
    imdb_id: "tt_en_anime",
    original_language: "en",
  };
  const jpScore = logic.computeMatchScore(jpAnime, profile, null);
  const enScore = logic.computeMatchScore(westernAnime, profile, null);
  assert.ok(jpScore > enScore, `expected JP anime ${jpScore} > EN anime ${enScore}`);
});

test("getDisplayTitle falls back to title_en/original_title when title_ja lacks CJK/Latin script", () => {
  assert.equal(
    logic.getDisplayTitle({ title_ja: "सतलुज", title_en: "Punjab '95", original_title: "Satluj" }),
    "Punjab '95"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "आर्टिकल 370", title_en: "Article 370", original_title: "Article 370" }),
    "Article 370"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "आर्टिकल 370 Part A", title_en: "Article 370", original_title: "Article 370" }),
    "Article 370"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "ਪੰਜਾਬ 95", title_en: "Punjab '95", original_title: "Punjab '95" }),
    "Punjab '95"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "Война и мир", title_en: "War and Peace" }),
    "War and Peace"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "π", title_en: "Pi", original_title: "Pi" }),
    "Pi"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "８ 1／2", title_en: "8½", original_title: "8½" }),
    "8½"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "", title_en: "", original_title: "Original Only" }),
    "Original Only"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "ラ・ラ・ランド", title_en: "La La Land" }),
    "ラ・ラ・ランド"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "PERFECT DAYS", title_en: "Perfect Days" }),
    "PERFECT DAYS"
  );
  assert.equal(
    logic.getDisplayTitle({ title_ja: "シン・エヴァンゲリオン劇場版:||", title_en: "Evangelion" }),
    "シン・エヴァンゲリオン劇場版:||"
  );
});

test("normalizeProviderName and normalizeProviderList strip with Ads suffixes and deduplicate", () => {
  assert.equal(logic.normalizeProviderName("Netflix Standard with Ads"), "Netflix");
  assert.equal(logic.normalizeProviderName("Netflix Basic with Ads"), "Netflix");
  assert.equal(logic.normalizeProviderName("Amazon Prime Video with Ads"), "Amazon Prime Video");
  assert.equal(logic.normalizeProviderName("U-NEXT"), "U-NEXT");
  assert.deepEqual(
    logic.normalizeProviderList([
      "Netflix",
      "Netflix Standard with Ads",
      "Amazon Prime Video with Ads",
      "Amazon Prime Video",
      "U-NEXT",
      "U-NEXT",
    ]),
    ["Netflix", "Amazon Prime Video", "U-NEXT"]
  );
});

test("selectConstellationNearbyUnwatched filters by minMatchScore when highlight85 is active", () => {
  const origin = { imdb_id: "tt_o", map_x: 50, map_y: 50, similar_ids: ["tt_low_sim", "tt_hi_sim"] };
  const movies = [
    origin,
    { imdb_id: "tt_low_sim", map_x: 51, map_y: 51, composite_score: 70 },
    { imdb_id: "tt_hi_sim", map_x: 60, map_y: 60, composite_score: 88 },
    { imdb_id: "tt_low_near", map_x: 50.5, map_y: 50.5, composite_score: 75 },
    { imdb_id: "tt_hi_near", map_x: 52, map_y: 52, composite_score: 90 },
  ];
  const matchMap = new Map([
    ["tt_low_sim", 78],
    ["tt_hi_sim", 89],
    ["tt_low_near", 80],
    ["tt_hi_near", 86],
  ]);
  const picks = logic.selectConstellationNearbyUnwatched(origin, movies, {}, {
    limit: 5,
    minMatchScore: 85,
    matchScoreMap: matchMap,
  });
  assert.deepEqual(picks.map((p) => p.movie.imdb_id), ["tt_hi_sim", "tt_hi_near"]);
});

test("#9 computeMatchScore treats additive decimal weights (Comedy 0.5 / Music 1.5) positively without legacy multiplier bug", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const profile = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "web", "taste_profile.json"), "utf8")
  );

  // Comedy 0.5 単体でベース(ジャンルなし)より +0.5 程度プラスに寄与する（以前の (0.5-1)*15 = -7.5 バグにならない）
  const baseMovie = {
    imdb_id: "tt_base",
    release_year: 2016,
    genres: [],
    director: "Other Director",
    original_language: "en",
    imdb_rating: 8.0,
    metascore: 80,
    rt_score: 80,
    awards_bonus: 0,
  };
  const comedyOnly = { ...baseMovie, genres: ["Comedy"] };
  const baseScore = logic.computeMatchScore(baseMovie, profile, null);
  const comedyScore = logic.computeMatchScore(comedyOnly, profile, null);
  assert.ok(comedyScore >= baseScore, `Comedy 0.5 should contribute positively/small: base=${baseScore}, comedy=${comedyScore}`);
  assert.ok(comedyScore - baseScore <= 1, `Comedy 0.5 contribution should be small (+0.5): diff=${comedyScore - baseScore}`);

  // La La Land (Comedy 0.5, Drama -0.5, Music 1.5) は (0.5 - 0.5 + 1.5)/sqrt(3) = +0.87 のプラス補正
  const laLaLand = {
    imdb_id: "tt3783958",
    release_year: 2016,
    genres: ["Comedy", "Drama", "Music"],
    director: "Damien Chazelle",
    original_language: "en",
    imdb_rating: 8.0,
    metascore: 94,
    rt_score: 91,
    awards_bonus: 10,
    runtime_minutes: 128,
  };
  const laLaNoGenres = { ...laLaLand, genres: [] };
  assert.equal(logic.computeMatchScore(laLaLand, profile, null), 76);
  assert.equal(logic.computeMatchScore({ ...laLaLand, director: "Other Director" }, profile, null), 84);
  assert.ok(
    logic.computeMatchScore(laLaLand, profile, null) > logic.computeMatchScore(laLaNoGenres, profile, null),
    "La La Land additive genre weights (+0.5 -0.5 +1.5) must exceed no-genre baseline"
  );

  // レガシー乗数フォーマット（全重みが0.5〜2.0で<=0なし、または明示指定）は後方互換で変換する
  const legacyImplicit = {
    ...profile,
    genre_weights: { Thriller: 1.5, Comedy: 0.6 },
  };
  const legacyComedy = logic.computeMatchScore(comedyOnly, legacyImplicit, null);
  assert.ok(legacyComedy < baseScore, `implicit legacy multiplier 0.6 should penalize: base=${baseScore}, legacy=${legacyComedy}`);

  const legacyExplicit = {
    ...profile,
    genre_weight_format: "multiplier",
    genre_weights: { Comedy: 0.5, Drama: 1.0, Music: 1.5 },
  };
  assert.equal(logic.computeMatchScore(laLaLand, legacyExplicit, null), 75);
});

test("#2 formatVoteCountJa and selectHiddenGems pick low-vote high-rating high-match unwatched gems by decade", () => {
  assert.equal(logic.formatVoteCountJa(12000), "1.2万票");
  assert.equal(logic.formatVoteCountJa(145000), "14.5万票");
  assert.equal(logic.formatVoteCountJa(980000), "98万票");
  assert.equal(logic.formatVoteCountJa(5400), "5,400票");
  assert.equal(logic.formatVoteCountJa(null), "");

  const movies = [
    // 2010s: 10 movies -> votes 8.5k, 9k, 9.5k, 10k, 12k, 200k..900k (cutoff index floor(9*0.35)=3 -> <=10k)
    { imdb_id: "tt_gem_1", release_year: 2014, imdb_votes: 10000, imdb_rating: 7.5, metascore: 78, _matchScore: 86 },
    { imdb_id: "tt_gem_watched", release_year: 2015, imdb_votes: 9500, imdb_rating: 8.1, metascore: 85, _matchScore: 92 },
    { imdb_id: "tt_gem_low_match", release_year: 2016, imdb_votes: 12000, imdb_rating: 7.8, metascore: 75, _matchScore: 70 },
    { imdb_id: "tt_gem_low_rate", release_year: 2017, imdb_votes: 9000, imdb_rating: 6.5, metascore: 60, _matchScore: 88 },
    { imdb_id: "tt_gem_2", release_year: 2018, imdb_votes: 8500, imdb_rating: 7.0, metascore: 74, _matchScore: 89 },
    { imdb_id: "tt_popular_1", release_year: 2019, imdb_votes: 200000, imdb_rating: 8.5, metascore: 90, _matchScore: 95 },
    { imdb_id: "tt_popular_2", release_year: 2012, imdb_votes: 500000, imdb_rating: 8.3, metascore: 88, _matchScore: 91 },
    { imdb_id: "tt_popular_3", release_year: 2011, imdb_votes: 900000, imdb_rating: 8.7, metascore: 92, _matchScore: 94 },
    { imdb_id: "tt_popular_4", release_year: 2013, imdb_votes: 350000, imdb_rating: 8.1, metascore: 85, _matchScore: 90 },
    { imdb_id: "tt_popular_5", release_year: 2010, imdb_votes: 450000, imdb_rating: 8.2, metascore: 86, _matchScore: 91 },
    // 1990s: votes 8k, 80k, 300k, 600k (cutoff index floor(3*0.35)=1 -> <=80k)
    { imdb_id: "tt_90s_gem", release_year: 1994, imdb_votes: 8000, imdb_rating: 7.9, metascore: 80, _matchScore: 82 },
    { imdb_id: "tt_90s_pop", release_year: 1995, imdb_votes: 600000, imdb_rating: 8.6, metascore: 85, _matchScore: 93 },
  ];
  const watchMap = {
    tt_gem_watched: { status: "watched", my_rating: 5 },
  };
  const gems = logic.selectHiddenGems(movies, { watchMap });
  assert.deepEqual(gems.map((m) => m.imdb_id), ["tt_gem_2", "tt_gem_1", "tt_90s_gem"]);
});

test("#3 selectMonthlyFlatrateTop5 ranks unwatched flatrate movies with 30-day newly_flatrate boost", () => {
  const nowMs = Date.parse("2026-12-04T00:00:00Z");
  const recentIso = "2026-11-20T00:00:00Z"; // 14 days ago (within 30d)
  const oldIso = "2026-09-01T00:00:00Z"; // >30 days ago
  const movies = [
    { imdb_id: "tt_w", jp_providers: { flatrate: ["Netflix"] }, _matchScore: 98, composite_score: 95 },
    { imdb_id: "tt_a", jp_providers: { flatrate: ["Netflix"] }, _matchScore: 90, composite_score: 88 },
    { imdb_id: "tt_new", jp_providers: { flatrate: ["U-NEXT"] }, newly_flatrate_providers: ["U-NEXT"], newly_flatrate_at: recentIso, _matchScore: 88, composite_score: 84 },
    { imdb_id: "tt_old_new", jp_providers: { flatrate: ["Netflix"] }, newly_flatrate_providers: ["Netflix"], newly_flatrate_at: oldIso, _matchScore: 85, composite_score: 83 },
    { imdb_id: "tt_rent", jp_providers: { flatrate: [], rent: ["Netflix"] }, _matchScore: 99, composite_score: 96 },
    { imdb_id: "tt_other_sub", jp_providers: { flatrate: ["Hulu"] }, _matchScore: 94, composite_score: 90 },
  ];
  const watchMap = { tt_w: { status: "watched", my_rating: 5 } };

  const withSubs = logic.selectMonthlyFlatrateTop5(movies, {
    watchMap,
    mySubscriptions: ["Netflix", "U-NEXT"],
    nowMs,
  });
  assert.deepEqual(withSubs.map((x) => x.movie.imdb_id), ["tt_new", "tt_a", "tt_old_new"]);
  assert.equal(withSubs[0].isNewlyFlatrate, true);
  assert.equal(withSubs[2].isNewlyFlatrate, false);

  const allFlatrate = logic.selectMonthlyFlatrateTop5(movies, {
    watchMap,
    mySubscriptions: [],
    nowMs,
  });
  assert.deepEqual(allFlatrate.map((x) => x.movie.imdb_id), ["tt_new", "tt_other_sub", "tt_a", "tt_old_new"]);
});

test("#4 computeMovieDnaProfile weights ★4-5 heavier and classifyMovieDnaType returns deterministic types", () => {
  const movies = [
    {
      imdb_id: "tt1",
      title_ja: "No.1",
      genres: ["Sci-Fi", "Thriller"],
      director: "Christopher Nolan",
      vibe_scores: { pace: 5, mind: 5, immersion: 5, heaviness: 4, family: 2 },
    },
    {
      imdb_id: "tt2",
      title_ja: "No.2",
      genres: ["Crime", "Thriller"],
      director: "Bong Joon Ho",
      vibe_scores: { pace: 4, mind: 5, immersion: 4, heaviness: 4, family: 1 },
    },
    {
      imdb_id: "tt3",
      title_ja: "LowRated",
      genres: ["Family", "Comedy"],
      director: "Other Director",
      vibe_scores: { pace: 1, mind: 1, immersion: 1, heaviness: 1, family: 5 },
    },
  ];
  const watchMap = {
    tt1: { status: "watched", my_rating: 5, personal_rank: 1 },
    tt2: { status: "watched", my_rating: 4, personal_rank: 2 },
    tt3: { status: "watched", my_rating: 1 },
  };
  const dna = logic.computeMovieDnaProfile(movies, watchMap);
  assert.equal(dna.totalWatched, 3);
  assert.equal(dna.ratedCount, 3);
  assert.equal(dna.fiveStarCount, 1);
  // ★5(3.0) + ★4(1.8) dominate ★1(0.2)
  assert.ok(dna.vibeAverages.pace > 4.2, `expected pace > 4.2, got ${dna.vibeAverages.pace}`);
  assert.ok(dna.vibeAverages.mind > 4.5, `expected mind > 4.5, got ${dna.vibeAverages.mind}`);
  assert.equal(dna.topGenres[0].genre, "Thriller");
  assert.equal(dna.topDirectors[0].name, "Christopher Nolan");
  assert.equal(dna.topRanked[0].movie.imdb_id, "tt1");
  assert.equal(dna.dnaType.name, "疾走×考察型シネフィル");

  assert.equal(
    logic.classifyMovieDnaType({ pace: 4.6, mind: 4.5, immersion: 3.5, heaviness: 3.2, family: 2.5 }).name,
    "疾走×考察型シネフィル"
  );
  assert.equal(
    logic.classifyMovieDnaType({ pace: 2.0, mind: 3.4, immersion: 3.2, heaviness: 4.7, family: 2.8 }).name,
    "余韻×重厚ドラマ職人"
  );
  assert.equal(
    logic.classifyMovieDnaType({ pace: 3.1, mind: 2.9, immersion: 3.0, heaviness: 3.0, family: 3.1 }).name,
    "全方位バランス型キュレーター"
  );
});

test("#5 filterRankingByDecade filters ranked movies by decade including pre1980", () => {
  const ranked = [
    { rank: 1, movie: { imdb_id: "t20", release_year: 2023 } },
    { rank: 2, movie: { imdb_id: "t10", release_year: 2016 } },
    { rank: 3, movie: { imdb_id: "t90", release_year: 1995 } },
    { rank: 4, movie: { imdb_id: "t70", release_year: 1974 } },
    { rank: 5, movie: { imdb_id: "t50", release_year: 1957 } },
  ];
  assert.equal(logic.filterRankingByDecade(ranked, "all").length, 5);
  assert.deepEqual(logic.filterRankingByDecade(ranked, "2020s").map((x) => x.movie.imdb_id), ["t20"]);
  assert.deepEqual(logic.filterRankingByDecade(ranked, "1990s").map((x) => x.movie.imdb_id), ["t90"]);
  assert.deepEqual(logic.filterRankingByDecade(ranked, "pre1980").map((x) => x.movie.imdb_id), ["t70", "t50"]);
});

test("#6 computeConstellationConquest, pickUnexploredAreaMovie, and layoutNebulaAreaLabels prevent overlap", () => {
  const stars = [
    { imdb_id: "s00_w", mapX: 15, mapY: 20, isWatched: true, matchScore: 80, movie: { imdb_id: "s00_w", genres: ["Drama"] } },
    { imdb_id: "s00_u", mapX: 18, mapY: 25, isWatched: false, matchScore: 76, movie: { imdb_id: "s00_u", genres: ["Drama"] } },
    { imdb_id: "s21_u1", mapX: 82, mapY: 75, isWatched: false, matchScore: 72, movie: { imdb_id: "s21_u1", genres: ["Sci-Fi"] } },
    { imdb_id: "s21_u2", mapX: 84, mapY: 78, isWatched: false, matchScore: 91, movie: { imdb_id: "s21_u2", genres: ["Sci-Fi"] } },
  ];
  const areas = logic.computeConstellationGridAreas(stars, 3, 2);
  const conquest = logic.computeConstellationConquest(areas, stars, {});
  assert.equal(conquest.overallWatched, 1);
  assert.equal(conquest.overallTotal, 4);
  assert.equal(conquest.overallPct, 25);

  const area00 = conquest.areas.find((a) => a.col === 0 && a.row === 0);
  const area21 = conquest.areas.find((a) => a.col === 2 && a.row === 1);
  assert.equal(area00.conquestPct, 50);
  assert.equal(area21.conquestPct, 0);

  const pick = logic.pickUnexploredAreaMovie(areas, stars, {});
  assert.equal(pick.area.index, area21.index);
  assert.equal(pick.star.imdb_id, "s21_u2");

  // 狭いモバイルキャンバスで近い座標に集まったラベル同士の重なりを回避
  const crampedItems = [
    { id: 0, rawX: 120, rawY: 70, label: "余韻ドラマ・欧州シネマ圏", labelWidth: 140, labelHeight: 15 },
    { id: 1, rawX: 150, rawY: 74, label: "重厚スリラー・頭脳ミステリー圏", labelWidth: 160, labelHeight: 15 },
    { id: 2, rawX: 130, rawY: 82, label: "SF・体感アクション圏", labelWidth: 130, labelHeight: 15 },
  ];
  const laidOut = logic.layoutNebulaAreaLabels(crampedItems, 355, 320, {
    safeLeft: 16,
    safeRight: 16,
    safeTop: 26,
    safeBottom: 52,
    legendRight: 260,
    legendBottom: 68,
  });
  const overlaps = (a, b) => !(a.x2 <= b.x1 || a.x1 >= b.x2 || a.y2 <= b.y1 || a.y1 >= b.y2);
  for (let i = 0; i < laidOut.length; i += 1) {
    for (let j = i + 1; j < laidOut.length; j += 1) {
      assert.equal(
        overlaps(laidOut[i].bbox, laidOut[j].bbox),
        false,
        `labels ${i} and ${j} overlapped: ${JSON.stringify(laidOut[i].bbox)} vs ${JSON.stringify(laidOut[j].bbox)}`
      );
    }
  }
});

test("regression: SF origin whose similar_ids are all watched returns SF/Adventure over closer Comedy/Family/Horror", () => {
  const origin = {
    imdb_id: "tt0816692",
    title_ja: "インターステラー",
    genres: ["Adventure", "Sci-Fi"],
    director: "Christopher Nolan",
    mood_tags: ["重厚サスペンス", "批評家絶賛", "余韻ドラマ"],
    vibe_scores: { pace: 3, mind: 4, immersion: 5, heaviness: 4, family: 2 },
    release_year: 2014,
    map_x: 34.0,
    map_y: 51.0,
    similar_ids: ["tt6723592", "tt0062622"],
  };

  const movies = [
    origin,
    // 1-hop similar_ids (all watched, no unwatched 2-hop)
    { imdb_id: "tt6723592", genres: ["Action", "Sci-Fi", "Thriller"], map_x: 20.6, map_y: 50.3, similar_ids: [] },
    { imdb_id: "tt0062622", genres: ["Adventure", "Sci-Fi"], map_x: 33.9, map_y: 52.5, similar_ids: [] },
    // Distractors very close in 2D PCA coordinates
    {
      imdb_id: "tt0085995",
      title_ja: "ホリデーロード4000キロ",
      genres: ["Adventure", "Comedy"],
      mood_tags: ["爽快アクション", "余韻ドラマ"],
      vibe_scores: { pace: 3, mind: 2, immersion: 3, heaviness: 1, family: 5 },
      release_year: 1983,
      map_x: 35.8,
      map_y: 52.0,
      composite_score: 57,
    },
    {
      imdb_id: "tt4468740",
      title_ja: "パディントン２",
      genres: ["Adventure", "Comedy", "Family"],
      mood_tags: ["余韻ドラマ", "爽快アクション"],
      vibe_scores: { pace: 3, mind: 2, immersion: 4, heaviness: 1, family: 5 },
      release_year: 2017,
      map_x: 35.1,
      map_y: 53.5,
      composite_score: 83,
    },
    {
      imdb_id: "tt0373074",
      title_ja: "カンフーハッスル",
      genres: ["Action", "Comedy", "Fantasy"],
      mood_tags: ["爽快アクション"],
      vibe_scores: { pace: 4, mind: 2, immersion: 3, heaviness: 2, family: 5 },
      release_year: 2004,
      map_x: 30.1,
      map_y: 49.5,
      composite_score: 74,
    },
    {
      imdb_id: "tt0107048",
      title_ja: "恋はデジャ・ブ",
      genres: ["Comedy", "Drama", "Fantasy"],
      mood_tags: ["余韻ドラマ"],
      vibe_scores: { pace: 3, mind: 2, immersion: 4, heaviness: 2, family: 5 },
      release_year: 1993,
      map_x: 36.9,
      map_y: 48.0,
      composite_score: 75,
    },
    {
      imdb_id: "tt0083907",
      title_ja: "死霊のはらわた",
      genres: ["Horror"],
      mood_tags: ["不穏・ホラー"],
      vibe_scores: { pace: 3, mind: 2, immersion: 4, heaviness: 3, family: 1 },
      release_year: 1981,
      map_x: 38.2,
      map_y: 51.3,
      composite_score: 68,
    },
    // Genuine SF/Adventure candidates placed farther away on 2D map
    {
      imdb_id: "tt0118884",
      title_ja: "コンタクト",
      genres: ["Drama", "Mystery", "Sci-Fi"],
      mood_tags: ["重厚サスペンス", "批評家絶賛", "余韻ドラマ"],
      vibe_scores: { pace: 3, mind: 4, immersion: 3, heaviness: 3, family: 2 },
      release_year: 1997,
      map_x: 80.0,
      map_y: 80.0,
      composite_score: 76,
    },
    {
      imdb_id: "tt0470752",
      title_ja: "エクス・マキナ",
      genres: ["Drama", "Sci-Fi", "Thriller"],
      mood_tags: ["重厚サスペンス", "批評家絶賛", "余韻ドラマ"],
      vibe_scores: { pace: 3, mind: 4, immersion: 3, heaviness: 3, family: 2 },
      release_year: 2014,
      map_x: 82.0,
      map_y: 12.0,
      composite_score: 80,
    },
    {
      imdb_id: "tt0083658",
      title_ja: "ブレードランナー",
      genres: ["Action", "Drama", "Sci-Fi"],
      mood_tags: ["重厚サスペンス", "批評家絶賛", "余韻ドラマ"],
      vibe_scores: { pace: 3, mind: 4, immersion: 4, heaviness: 3, family: 2 },
      release_year: 1982,
      map_x: 15.0,
      map_y: 85.0,
      composite_score: 82,
    },
    {
      imdb_id: "tt1160419",
      title_ja: "DUNE／デューン 砂の惑星",
      genres: ["Action", "Adventure", "Drama"],
      mood_tags: ["重厚サスペンス", "批評家絶賛", "余韻ドラマ"],
      vibe_scores: { pace: 4, mind: 3, immersion: 5, heaviness: 3, family: 2 },
      release_year: 2021,
      map_x: 85.0,
      map_y: 78.0,
      composite_score: 84,
    },
    {
      imdb_id: "tt0078748",
      title_ja: "エイリアン",
      genres: ["Horror", "Sci-Fi"],
      mood_tags: ["重厚サスペンス", "批評家絶賛", "余韻ドラマ"],
      vibe_scores: { pace: 3, mind: 4, immersion: 4, heaviness: 3, family: 2 },
      release_year: 1979,
      map_x: 12.0,
      map_y: 20.0,
      composite_score: 85,
    },
  ];

  const watchMap = {
    tt6723592: { status: "watched", my_rating: 5 },
    tt0062622: { status: "watched", my_rating: 5 },
  };

  const picks = logic.selectConstellationNearbyUnwatched(origin, movies, watchMap, { limit: 5 });
  assert.equal(picks.length, 5);
  const pickedIds = picks.map((p) => p.movie.imdb_id);
  for (const badId of ["tt0085995", "tt4468740", "tt0373074", "tt0107048", "tt0083907"]) {
    assert.equal(pickedIds.includes(badId), false, `unexpected non-SF distractor ${badId} in ${JSON.stringify(pickedIds)}`);
  }
  assert.deepEqual(
    new Set(pickedIds),
    new Set(["tt0118884", "tt0470752", "tt0083658", "tt1160419", "tt0078748"])
  );
  assert.equal(picks.every((p) => p.source === "content"), true);
});

test("selectConstellationNearbyUnwatched uses 2-hop frequency and respects allowedIdSet and minMatchScore", () => {
  const origin = {
    imdb_id: "tt_o",
    genres: ["Sci-Fi", "Adventure"],
    map_x: 50,
    map_y: 50,
    similar_ids: ["tt_w1", "tt_w2"],
  };
  const movies = [
    origin,
    { imdb_id: "tt_w1", genres: ["Sci-Fi"], map_x: 52, map_y: 50, similar_ids: ["tt_h2_freq", "tt_h2_low"] },
    { imdb_id: "tt_w2", genres: ["Sci-Fi"], map_x: 48, map_y: 50, similar_ids: ["tt_h2_freq", "tt_h2_sub"] },
    { imdb_id: "tt_h2_freq", genres: ["Sci-Fi", "Adventure"], map_x: 70, map_y: 70, _matchScore: 88 },
    { imdb_id: "tt_h2_low", genres: ["Sci-Fi"], map_x: 51, map_y: 51, _matchScore: 78 },
    { imdb_id: "tt_h2_sub", genres: ["Sci-Fi"], map_x: 60, map_y: 60, _matchScore: 90 },
    { imdb_id: "tt_fallback_sf", genres: ["Sci-Fi", "Adventure"], map_x: 80, map_y: 80, _matchScore: 87 },
    { imdb_id: "tt_comedy", genres: ["Comedy"], map_x: 50.1, map_y: 50.1, _matchScore: 95 },
  ];
  const watchMap = {
    tt_w1: { status: "watched", my_rating: 5 },
    tt_w2: { status: "watched", my_rating: 4 },
  };

  // Respects minMatchScore: 85 (excludes tt_h2_low with 78) and prefers 2-hop freq=2 first, then shared-genre fallback before non-shared
  const picks85 = logic.selectConstellationNearbyUnwatched(origin, movies, watchMap, {
    limit: 5,
    minMatchScore: 85,
  });
  assert.deepEqual(
    picks85.map((p) => p.movie.imdb_id),
    ["tt_h2_freq", "tt_h2_sub", "tt_fallback_sf", "tt_comedy"]
  );
  assert.equal(picks85[0].source, "similar_2hop");
  assert.equal(picks85[2].source, "content");

  // Respects allowedIdSet (my-subs filter)
  const picksSub = logic.selectConstellationNearbyUnwatched(origin, movies, watchMap, {
    limit: 5,
    allowedIdSet: new Set(["tt_h2_sub", "tt_fallback_sf"]),
  });
  assert.deepEqual(
    picksSub.map((p) => p.movie.imdb_id),
    ["tt_h2_sub", "tt_fallback_sf"]
  );
});

test("scoreContentSimilarity rewards genre Jaccard, vibe proximity, mood overlap, and same director", () => {
  const origin = {
    imdb_id: "tt_a",
    genres: ["Adventure", "Sci-Fi"],
    director: "Christopher Nolan",
    mood_tags: ["重厚サスペンス", "余韻ドラマ"],
    vibe_scores: { pace: 3, mind: 4, immersion: 5, heaviness: 4, family: 2 },
    release_year: 2014,
  };
  const closeNolan = {
    imdb_id: "tt_b",
    genres: ["Adventure", "Sci-Fi", "Thriller"],
    director: "Christopher Nolan",
    mood_tags: ["重厚サスペンス", "余韻ドラマ"],
    vibe_scores: { pace: 4, mind: 4, immersion: 5, heaviness: 4, family: 2 },
    release_year: 2010,
  };
  const distantComedy = {
    imdb_id: "tt_c",
    genres: ["Comedy", "Family"],
    director: "Other Director",
    mood_tags: ["痛快・ブラックコメディ"],
    vibe_scores: { pace: 2, mind: 1, immersion: 2, heaviness: 1, family: 5 },
    release_year: 1985,
  };
  const simClose = logic.scoreContentSimilarity(origin, closeNolan);
  const simFar = logic.scoreContentSimilarity(origin, distantComedy);
  assert.ok(simClose.score > simFar.score + 50, `expected ${simClose.score} >> ${simFar.score}`);
  assert.equal(simClose.sameDirector, true);
  assert.deepEqual(simClose.sharedGenres, ["Adventure", "Sci-Fi"]);
});


test("v9 CoreCinemaV7 global alias is exposed alongside CoreCinemaLogic", () => {
  const vm = require("node:vm");
  const fs = require("node:fs");
  const path = require("node:path");
  const code = fs.readFileSync(path.join(__dirname, "../web/v7_logic.js"), "utf8");
  const sandbox = { globalThis: {} };
  vm.runInNewContext(code, sandbox);
  assert.ok(sandbox.globalThis.CoreCinemaV7);
  assert.equal(sandbox.globalThis.CoreCinemaV7, sandbox.globalThis.CoreCinemaLogic);
  assert.ok(sandbox.globalThis.CoreCinemaV7.NEUTRAL_TASTE_PROFILE);
});

test("v9 selectDefaultProfile picks is_default=true else first profile", () => {
  const p1 = { user_id: "u1", display_name: "ママ", is_default: false };
  const p2 = { user_id: "u2", display_name: "パパ", is_default: true };
  assert.equal(logic.selectDefaultProfile([p1, p2]).user_id, "u2");
  assert.equal(logic.selectDefaultProfile([p1, { user_id: "u3", is_default: false }]).user_id, "u1");
  assert.equal(logic.selectDefaultProfile([]), null);
  assert.equal(logic.selectDefaultProfile(null), null);
});

test("v9 resolveActiveTasteProfile uses neutral member taste_profile and falls back only when absent/empty", () => {
  const fallback = { critics_weight: 0.4, genre_weights: { Thriller: 4.5 }, favorite_directors: ["Nolan"] };
  // Neutral profile is a non-empty plain object, so it MUST NOT be overwritten by owner fallback
  const neutralMember = { user_id: "u2", taste_profile: logic.NEUTRAL_TASTE_PROFILE };
  const resolvedNeutral = logic.resolveActiveTasteProfile(neutralMember, fallback);
  assert.deepEqual(resolvedNeutral, logic.NEUTRAL_TASTE_PROFILE);
  assert.deepEqual(resolvedNeutral.favorite_directors, []);

  // Empty/null taste_profile falls back to fallbackProfile
  assert.deepEqual(logic.resolveActiveTasteProfile({ user_id: "u3", taste_profile: {} }, fallback), fallback);
  assert.deepEqual(logic.resolveActiveTasteProfile({ user_id: "u3", taste_profile: null }, fallback), fallback);
  assert.deepEqual(logic.resolveActiveTasteProfile(null, fallback), fallback);
});

test("v9 multi-user profile switch yields distinct per-user computeMatchScore", () => {
  const movie = {
    imdb_id: "tt_nolan_sf",
    release_year: 2014,
    genres: ["Sci-Fi", "Drama"],
    director: "Christopher Nolan",
    imdb_rating: 8.7,
    metascore: 74,
    rt_score: 73,
    awards_bonus: 5,
  };
  const ownerProfile = {
    user_id: "owner",
    taste_profile: {
      critics_weight: 0.4,
      audience_weight: 0.5,
      awards_weight: 0.1,
      genre_weights: { "Sci-Fi": 4.5 },
      favorite_directors: ["Christopher Nolan"],
      avoid_directors: [],
      preferred_decades: [2010],
      jp_anime_bonus: 2.0,
    },
  };
  const familyProfile = {
    user_id: "family",
    taste_profile: logic.NEUTRAL_TASTE_PROFILE,
  };
  const ownerScore = logic.computeMatchScore(movie, logic.resolveActiveTasteProfile(ownerProfile, {}));
  const familyScore = logic.computeMatchScore(movie, logic.resolveActiveTasteProfile(familyProfile, {}));
  assert.ok(ownerScore > familyScore, `expected owner ${ownerScore} > neutral family ${familyScore}`);
});

test("v9 groupWatchStatusByUser isolates records per user_id and skips invalid rows", () => {
  const rows = [
    { user_id: "u1", imdb_id: "tt1", status: "watched", my_rating: 5 },
    { user_id: "u2", imdb_id: "tt1", status: "watchlist", my_rating: null },
    { user_id: "u2", imdb_id: "tt2", status: "watched", my_rating: 3 },
    { imdb_id: "tt_no_user", status: "watched" },
    null,
  ];
  const grouped = logic.groupWatchStatusByUser(rows);
  assert.deepEqual(Object.keys(grouped).sort(), ["u1", "u2"]);
  assert.equal(grouped.u1.tt1.my_rating, 5);
  assert.equal(grouped.u1.tt2, undefined);
  assert.equal(grouped.u2.tt1.status, "watchlist");
  assert.equal(grouped.u2.tt2.my_rating, 3);
});

test("v9 isReadOnlyViewingOther guards writes when logged in and viewing another member", () => {
  assert.equal(logic.isReadOnlyViewingOther("u1", "u2"), true);
  assert.equal(logic.isReadOnlyViewingOther("u1", "u1"), false);
  assert.equal(logic.isReadOnlyViewingOther(null, "u2"), false);
  assert.equal(logic.isReadOnlyViewingOther("", "u2"), false);
});

test("v9 buildWatchStatusUpsertPayload always includes composite PK user_id and imdb_id", () => {
  const payload = logic.buildWatchStatusUpsertPayload("u-123", "tt0114369", {
    status: "watched",
    my_rating: 5,
    user_id: "spoofed",
    imdb_id: "spoofed",
  });
  assert.equal(payload.user_id, "u-123");
  assert.equal(payload.imdb_id, "tt0114369");
  assert.equal(payload.status, "watched");
  assert.equal(payload.my_rating, 5);

  assert.throws(() => logic.buildWatchStatusUpsertPayload("", "tt1", {}), /userId/);
  assert.throws(() => logic.buildWatchStatusUpsertPayload("u1", "", {}), /imdbId/);
});

test("v9 matchesFamilyWatchFilter supports family_all_unwatched and family_any_watchlist", () => {
  const watchMapByUser = {
    u1: {
      tt_both_unwatched: { status: "unwatched" },
      tt_u1_watched: { status: "watched", my_rating: 4 },
      tt_u2_rated_only: { status: "unwatched", my_rating: 3 },
      tt_u1_wl: { status: "watchlist" },
      tt_u1_watched_u2_wl: { status: "watched", my_rating: 5 },
    },
    u2: {
      tt_u1_wl: { status: "unwatched" },
      tt_u2_rated_only: { status: "unwatched", my_rating: 4 },
      tt_u1_watched_u2_wl: { status: "watchlist" },
    },
  };
  const members = ["u1", "u2"];

  // family_all_unwatched: true iff NO member watched or rated > 0 (watchlist counts as unwatched)
  assert.equal(logic.matchesFamilyWatchFilter("tt_both_unwatched", "family_all_unwatched", watchMapByUser, members), true);
  assert.equal(logic.matchesFamilyWatchFilter("tt_u1_wl", "family_all_unwatched", watchMapByUser, members), true);
  assert.equal(logic.matchesFamilyWatchFilter("tt_never_touched", "family_all_unwatched", watchMapByUser, members), true);
  assert.equal(logic.matchesFamilyWatchFilter("tt_u1_watched", "family_all_unwatched", watchMapByUser, members), false);
  assert.equal(logic.matchesFamilyWatchFilter("tt_u2_rated_only", "family_all_unwatched", watchMapByUser, members), false);
  assert.equal(logic.matchesFamilyWatchFilter("tt_u1_watched_u2_wl", "family_all_unwatched", watchMapByUser, members), false);

  // family_any_watchlist: true iff AT LEAST ONE member has status==='watchlist' and not watched
  assert.equal(logic.matchesFamilyWatchFilter("tt_u1_wl", "family_any_watchlist", watchMapByUser, members), true);
  assert.equal(logic.matchesFamilyWatchFilter("tt_u1_watched_u2_wl", "family_any_watchlist", watchMapByUser, members), true);
  assert.equal(logic.matchesFamilyWatchFilter("tt_both_unwatched", "family_any_watchlist", watchMapByUser, members), false);
  assert.equal(logic.matchesFamilyWatchFilter("tt_u1_watched", "family_any_watchlist", watchMapByUser, members), false);
});

test("v9 getOtherFamilyReactions returns other members' watched/rated/watchlist reactions without emails", () => {
  const profiles = [
    { user_id: "u1", display_name: "パパ", avatar_emoji: "🎬" },
    { user_id: "u2", display_name: "ママ", avatar_emoji: "🍿" },
    { user_id: "u3", display_name: "キッズ", avatar_emoji: "🦊" },
  ];
  const watchMapByUser = {
    u1: { tt1: { status: "watched", my_rating: 4, memo: "自分のメモ" } },
    u2: { tt1: { status: "watched", my_rating: 5, memo: "ラストの音楽が最高！", impression_tags: ["音楽・音響"] } },
    u3: { tt1: { status: "watchlist", my_rating: null, memo: "" }, tt2: { status: "unwatched" } },
  };
  const reactions = logic.getOtherFamilyReactions("tt1", "u1", profiles, watchMapByUser);
  assert.equal(reactions.length, 2);
  assert.deepEqual(reactions[0], {
    user_id: "u2",
    display_name: "ママ",
    avatar_emoji: "🍿",
    status: "watched",
    rating: 5,
    memo: "ラストの音楽が最高！",
    impression_tags: ["音楽・音響"],
  });
  assert.equal(reactions[1].user_id, "u3");
  assert.equal(reactions[1].status, "watchlist");
  assert.equal(reactions[1].rating, null);
  assert.equal("email" in reactions[0], false);

  // unwatched records are omitted
  assert.deepEqual(logic.getOtherFamilyReactions("tt2", "u1", profiles, watchMapByUser), []);
});

test("v9 validateTasteProfileJson parses valid/fenced JSON and rejects malformed payloads", () => {
  const validRaw = `\`\`\`json
  {
    "critics_weight": 0.4,
    "audience_weight": 0.5,
    "awards_weight": 0.1,
    "genre_weights": { "Sci-Fi": 4.5, "Drama": -0.5 },
    "favorite_directors": ["Christopher Nolan"],
    "avoid_directors": ["Damien Chazelle"],
    "preferred_decades": [2020, 2010]
  }
  \`\`\``;
  const okRes = logic.validateTasteProfileJson(validRaw);
  assert.equal(okRes.ok, true);
  assert.equal(okRes.error, null);
  assert.equal(okRes.profile.genre_weights["Sci-Fi"], 4.5);

  assert.equal(logic.validateTasteProfileJson("").ok, false);
  assert.equal(logic.validateTasteProfileJson("{invalid").ok, false);
  assert.equal(logic.validateTasteProfileJson("[]").ok, false);
  assert.equal(logic.validateTasteProfileJson('{"foo": 1}').ok, false);
  assert.equal(logic.validateTasteProfileJson('{"critics_weight": -1}').ok, false);
  assert.equal(logic.validateTasteProfileJson('{"genre_weights": {"Drama": "bad"}}').ok, false);
  assert.equal(logic.validateTasteProfileJson('{"favorite_directors": "Nolan"}').ok, false);
});
