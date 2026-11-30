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
  assert.equal(chazelleScore, 75);
  assert.equal(neutralScore, 83);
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

