/* Core Cinema Archive - v7 純粋ロジックモジュール（ブラウザ & Node.js 両対応） */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CoreCinemaLogic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const VIBE_AXES = [
    { key: "pace", label: "テンポ", mode: "min", minHint: "静か", maxHint: "怒涛" },
    { key: "mind", label: "頭脳度", mode: "min", minHint: "気楽", maxHint: "考察" },
    { key: "immersion", label: "映像没入", mode: "min", minHint: "会話", maxHint: "大作" },
    { key: "heaviness", label: "重さ上限", mode: "max", minHint: "爽快", maxHint: "重厚" },
    { key: "family", label: "家族OK", mode: "family", minHint: "過激", maxHint: "安心" },
  ];

  const DEFAULT_VIBE_FILTER = {
    paceMin: 1,
    mindMin: 1,
    immersionMin: 1,
    heavinessMax: 5,
    familyOk: false,
  };

  function normalizeVibeScores(raw) {
    if (!raw || typeof raw !== "object") return null;
    const keys = ["pace", "mind", "immersion", "heaviness", "family"];
    const out = {};
    let validCount = 0;
    for (const k of keys) {
      const val = raw[k];
      if (val == null || val === "" || typeof val === "boolean") {
        out[k] = null;
        continue;
      }
      const n = Number(val);
      if (!Number.isFinite(n)) {
        out[k] = null;
        continue;
      }
      out[k] = Math.max(1, Math.min(5, Math.round(n)));
      validCount += 1;
    }
    return validCount === keys.length ? out : null;
  }

  function isVibeFilterActive(filter) {
    const f = filter || DEFAULT_VIBE_FILTER;
    return (
      Number(f.paceMin ?? 1) > 1 ||
      Number(f.mindMin ?? 1) > 1 ||
      Number(f.immersionMin ?? 1) > 1 ||
      Number(f.heavinessMax ?? 5) < 5 ||
      Boolean(f.familyOk)
    );
  }

  function matchesVibeFilter(movie, filter) {
    if (!isVibeFilterActive(filter)) {
      return true;
    }
    const scores = normalizeVibeScores(movie?.vibe_scores);
    if (!scores) {
      return false;
    }
    const f = filter || DEFAULT_VIBE_FILTER;
    if (scores.pace < Number(f.paceMin ?? 1)) return false;
    if (scores.mind < Number(f.mindMin ?? 1)) return false;
    if (scores.immersion < Number(f.immersionMin ?? 1)) return false;
    if (scores.heaviness > Number(f.heavinessMax ?? 5)) return false;
    if (f.familyOk && scores.family < 4) return false;
    return true;
  }

  function renderVibeStarText(score) {
    const n = Math.max(1, Math.min(5, Math.round(Number(score) || 0)));
    return "★".repeat(n) + "☆".repeat(5 - n);
  }

  function buildConstellationStarModel(movies, watchMap = {}, filteredIdSet = null, matchScoreMap = null) {
    const list = Array.isArray(movies) ? movies : [];
    const stars = [];
    let missingCount = 0;

    for (const m of list) {
      if (!m || !m.imdb_id) continue;
      const mx = m.map_x != null ? Number(m.map_x) : NaN;
      const my = m.map_y != null ? Number(m.map_y) : NaN;
      if (!Number.isFinite(mx) || !Number.isFinite(my)) {
        missingCount += 1;
        continue;
      }

      const w = watchMap?.[m.imdb_id];
      const rating = w?.my_rating != null ? Number(w.my_rating) : null;
      const status = w?.status || "unwatched";
      const isWatched = status === "watched" || rating != null;
      const isWatchlist = !isWatched && status === "watchlist";
      const isMatchesFilter = filteredIdSet ? filteredIdSet.has(m.imdb_id) : true;
      const matchScore = matchScoreMap && matchScoreMap.has(m.imdb_id)
        ? Number(matchScoreMap.get(m.imdb_id))
        : Number(m._matchScore ?? m.composite_score ?? 70);

      let category = "unwatched_dim";
      let baseRadius = 3.2;
      let labelPriority = 0;

      if (isWatched && rating === 5) {
        category = "rating5";
        baseRadius = 6.2;
        labelPriority = 100 + (w?.personal_rank ? Math.max(0, 50 - Number(w.personal_rank)) : 0);
      } else if (isWatched) {
        category = "watched";
        baseRadius = 3.8;
        labelPriority = 20 + (rating || 0);
      } else if (isWatchlist) {
        category = "watchlist";
        baseRadius = 4.6;
        labelPriority = 50 + matchScore * 0.1;
      } else if (isMatchesFilter) {
        category = "unwatched_bright";
        // マッチ度に応じてサイズスケール (3.0 〜 5.8)
        const clampedMatch = Math.max(40, Math.min(99, matchScore));
        baseRadius = 3.0 + ((clampedMatch - 40) / 59) * 2.8;
        labelPriority = 30 + matchScore * 0.2;
      } else {
        category = "unwatched_dim";
        baseRadius = 2.1;
        labelPriority = 0;
      }

      stars.push({
        movie: m,
        imdb_id: m.imdb_id,
        mapX: mx,
        mapY: my,
        category,
        baseRadius,
        matchScore: Math.round(matchScore),
        rating,
        isWatched,
        isWatchlist,
        isMatchesFilter,
        personalRank: w?.personal_rank != null ? Number(w.personal_rank) : null,
        labelPriority,
      });
    }

    return {
      stars,
      missingCount,
      totalCount: list.length,
    };
  }

  function mergeSimilarUnwatchedMovies(targetMovie, allMovies, watchMap, ruleBasedScorer, limit = 3) {
    if (!targetMovie) return [];
    const movieMap = new Map();
    for (const m of allMovies || []) {
      if (m && m.imdb_id) movieMap.set(m.imdb_id, m);
    }

    const isUnwatched = (cand) => {
      if (!cand || cand.imdb_id === targetMovie.imdb_id) return false;
      const w = watchMap?.[cand.imdb_id];
      return !(w && (w.status === "watched" || w.my_rating != null));
    };

    const picks = [];
    const pickedIds = new Set();

    const simIds = Array.isArray(targetMovie.similar_ids) ? targetMovie.similar_ids : [];
    for (const simId of simIds) {
      if (picks.length >= limit) break;
      const cleanId = String(simId || "").trim();
      if (!cleanId || pickedIds.has(cleanId)) continue;
      const cand = movieMap.get(cleanId);
      if (!isUnwatched(cand)) continue;
      picks.push({
        movie: cand,
        source: "embedding",
        reasonLabel: "AI類似度マッチ",
      });
      pickedIds.add(cleanId);
    }

    if (picks.length < limit && typeof ruleBasedScorer === "function") {
      const fallbackList = ruleBasedScorer(targetMovie, allMovies, watchMap, limit + pickedIds.size + 3) || [];
      for (const item of fallbackList) {
        if (picks.length >= limit) break;
        const cand = item?.movie;
        if (!cand || !cand.imdb_id || pickedIds.has(cand.imdb_id)) continue;
        if (!isUnwatched(cand)) continue;
        picks.push({
          ...item,
          source: "rule",
        });
        pickedIds.add(cand.imdb_id);
      }
    }

    return picks.slice(0, limit);
  }

  function isMovieMissingColumnError(error, columnName = null) {
    if (!error) return false;
    const code = String(error.code || "");
    const msg = String(error.message || "").toLowerCase();
    const details = String(error.details || "").toLowerCase();
    const isMissingPattern =
      code === "PGRST204" ||
      code === "42703" ||
      msg.includes("does not exist") ||
      msg.includes("schema cache") ||
      msg.includes("could not find");
    if (!isMissingPattern) return false;
    if (!columnName) return true;
    const target = columnName.toLowerCase();
    return msg.includes(target) || details.includes(target);
  }

  function normalizeSearchText(str) {
    return String(str ?? "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[・･·\-\u2010-\u2015\u2212\u30fb\uff65\s_:;,.!?/\\()[\]「」『』【】〜~：]+/g, "");
  }

  function inferAwardsBonus(movie) {
    if (movie && movie.awards_bonus != null && !Number.isNaN(Number(movie.awards_bonus))) {
      return Math.max(0, Math.min(10, Number(movie.awards_bonus)));
    }
    const txt = String(movie?.awards_text || "").toLowerCase();
    if (!txt || txt === "n/a") return 0;
    if (
      /won\s+\d+\s+oscar/.test(txt) ||
      txt.includes("palme d'or") ||
      txt.includes("golden lion") ||
      txt.includes("golden bear")
    ) {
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

  function computeMatchScore(movie, tasteProfile = {}, userSignals = null) {
    const profile = tasteProfile || {};
    const cw = Number(profile.critics_weight ?? 0.4);
    const aw = Number(profile.audience_weight ?? 0.5);
    const ww = Number(profile.awards_weight ?? 0.1);
    const totalWeight = cw + aw + ww;
    const normCw = totalWeight > 0 ? cw / totalWeight : 0.4;
    const normAw = totalWeight > 0 ? aw / totalWeight : 0.5;
    const normWw = totalWeight > 0 ? ww / totalWeight : 0.1;

    const audience100 =
      movie.imdb_rating != null ? Number(movie.imdb_rating) * 10 : Number(movie.composite_score || 70);
    const criticValues = [movie.metascore, movie.rt_score]
      .filter((v) => v != null && !Number.isNaN(Number(v)))
      .map(Number);
    const critic100 =
      criticValues.length > 0
        ? criticValues.reduce((a, b) => a + b, 0) / criticValues.length
        : audience100 * 0.92;
    const awards100 = inferAwardsBonus(movie) * 10;

    let baseScore = critic100 * normCw + audience100 * normAw + awards100 * normWw;

    if (criticValues.length === 0 && movie.imdb_votes != null && Number(movie.imdb_votes) < 80000) {
      baseScore *= 0.85;
    }

    const genreWeights =
      profile.genre_weights && typeof profile.genre_weights === "object" ? profile.genre_weights : {};
    const movieGenres = Array.isArray(movie.genres) ? movie.genres : [];
    const matchedGenreVals = [];
    for (const g of movieGenres) {
      if (genreWeights[g] != null && !Number.isNaN(Number(genreWeights[g]))) {
        const val = Number(genreWeights[g]);
        if (val > 0 && val <= 2.0 && !Number.isInteger(val)) {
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

    // 日本アニメ別加点（Animation かつ original_language === 'ja'）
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

    // 苦手監督減点（avoid_directors）
    const avoidDirectors = Array.isArray(profile.avoid_directors)
      ? profile.avoid_directors.map((d) => String(d).trim().toLowerCase()).filter(Boolean)
      : [];
    if (movieDirectorLower && avoidDirectors.some((d) => movieDirectorLower.includes(d))) {
      const avoidPenalty =
        profile.avoid_director_penalty != null ? Number(profile.avoid_director_penalty) : -8.0;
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

    // ユーザー★評価履歴からの個人補正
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

  return {
    VIBE_AXES,
    DEFAULT_VIBE_FILTER,
    normalizeVibeScores,
    isVibeFilterActive,
    matchesVibeFilter,
    renderVibeStarText,
    buildConstellationStarModel,
    mergeSimilarUnwatchedMovies,
    isMovieMissingColumnError,
    normalizeSearchText,
    inferAwardsBonus,
    computeMatchScore,
  };
});
