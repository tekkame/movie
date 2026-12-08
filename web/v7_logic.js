/* Core Cinema Archive - v7 純粋ロジックモジュール（ブラウザ & Node.js 両対応） */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CoreCinemaLogic = api;
    root.CoreCinemaV7 = api;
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

  function clampNum(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function buildConstellationStarModel(movies, watchMap = {}, filteredIdSet = null, matchScoreMap = null, options = {}) {
    const list = Array.isArray(movies) ? movies : [];
    const mySubIdSet = options && options.mySubIdSet instanceof Set ? options.mySubIdSet : null;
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
      const isMySubMatch = mySubIdSet ? mySubIdSet.has(m.imdb_id) : false;
      const isPromising = !isWatched && !isWatchlist && isMatchesFilter && (matchScore >= 85 || isMySubMatch);
      const personalRank = w?.personal_rank != null ? Number(w.personal_rank) : null;

      let category = "unwatched_dim";
      let baseRadius = 1.7;
      let stardustAlpha = 0.32;
      let labelPriority = 0;

      if (isWatched && rating === 5) {
        category = "rating5";
        if (personalRank != null && Number.isFinite(personalRank) && personalRank > 0) {
          baseRadius = clampNum(6.2 - Math.min(20, personalRank - 1) * 0.05, 5.2, 6.2);
        } else {
          baseRadius = 5.4;
        }
        labelPriority = 100 + (personalRank ? Math.max(0, 50 - personalRank) : 0);
      } else if (isWatched) {
        category = "watched";
        baseRadius = 1.8;
        labelPriority = 20 + (rating || 0);
      } else if (isWatchlist) {
        category = "watchlist";
        baseRadius = 3.0;
        labelPriority = 50 + matchScore * 0.1;
      } else if (isPromising) {
        category = "unwatched_bright";
        const clampedMatch = clampNum(matchScore, 70, 99);
        baseRadius = 2.8 + ((clampedMatch - 70) / 29) * 0.6;
        labelPriority = 30 + matchScore * 0.2;
      } else {
        category = "unwatched_dim";
        const clampedLow = clampNum(matchScore, 40, 84);
        const t = (clampedLow - 40) / 44;
        baseRadius = 1.4 + t * 0.8;
        stardustAlpha = isMatchesFilter ? 0.25 + t * 0.17 : 0.25;
        labelPriority = 0;
      }

      stars.push({
        movie: m,
        imdb_id: m.imdb_id,
        mapX: mx,
        mapY: my,
        category,
        baseRadius: Number(baseRadius.toFixed(2)),
        stardustAlpha: Number(stardustAlpha.toFixed(3)),
        matchScore: Math.round(matchScore),
        rating,
        isWatched,
        isWatchlist,
        isMatchesFilter,
        isMySubMatch,
        isPromising,
        personalRank,
        labelPriority,
      });
    }

    return {
      stars,
      missingCount,
      totalCount: list.length,
    };
  }

  const CONSTELLATION_DESCRIPTOR_MAP = {
    "Sci-Fi": { key: "scifi", text: "SF" },
    "SF・世界観没入": { key: "scifi", text: "SF" },
    Action: { key: "action", text: "体感アクション" },
    "爽快アクション": { key: "action", text: "体感アクション" },
    Thriller: { key: "thriller", text: "重厚スリラー" },
    "重厚サスペンス": { key: "thriller", text: "重厚スリラー" },
    Crime: { key: "crime", text: "クライム" },
    Mystery: { key: "mystery", text: "頭脳ミステリー" },
    "頭脳戦・ミステリー": { key: "mystery", text: "頭脳ミステリー" },
    Horror: { key: "horror", text: "不穏ホラー" },
    "不穏・ホラー": { key: "horror", text: "不穏ホラー" },
    Animation: { key: "animation", text: "本格アニメ" },
    "本格アニメ": { key: "animation", text: "本格アニメ" },
    Adventure: { key: "adventure", text: "スペクタクル冒険" },
    Fantasy: { key: "fantasy", text: "幻想ファンタジー" },
    Romance: { key: "romance", text: "ロマンス" },
    Comedy: { key: "comedy", text: "痛快コメディ" },
    "痛快・ブラックコメディ": { key: "comedy", text: "痛快コメディ" },
    Music: { key: "music", text: "音楽・リズム" },
    Musical: { key: "music", text: "音楽・リズム" },
    "音楽・ミュージカル": { key: "music", text: "音楽・リズム" },
    Biography: { key: "social", text: "社会派・実話" },
    History: { key: "social", text: "社会派・実話" },
    "社会派・実話": { key: "social", text: "社会派・実話" },
    "欧州シネマ": { key: "europe", text: "欧州シネマ" },
    "アジア傑作": { key: "asia", text: "アジア傑作" },
    "観客熱狂": { key: "crowd", text: "観客熱狂" },
    Drama: { key: "drama", text: "余韻ドラマ" },
    "余韻ドラマ": { key: "drama", text: "余韻ドラマ" },
    Family: { key: "family", text: "ファミリー" },
  };

  const CONSTELLATION_NEBULA_PALETTE = [
    "99, 102, 241",  // indigo
    "56, 189, 248",  // sky cyan
    "14, 165, 233",  // deep cyan
    "168, 85, 247",  // violet
    "45, 212, 191",  // teal
    "245, 158, 11",  // warm amber
  ];

  const CONSTELLATION_FALLBACK_NAMES = [
    "ヒューマンドラマ圏",
    "重厚スリラー圏",
    "SF・体感アクション圏",
    "ロマンス・欧州名作圏",
    "本格アニメ・冒険圏",
    "クライム・ミステリー圏",
    "アジア・人間ドラマ圏",
    "スペクタクル・熱狂圏",
  ];

  function computeConstellationGridAreas(stars, cols = 3, rows = 2) {
    const list = Array.isArray(stars) ? stars : [];
    const totalStars = list.length;
    const globalCounts = new Map();

    for (const s of list) {
      const m = s?.movie || s;
      if (!m) continue;
      const seenKeys = new Set();
      for (const rawTag of [...(m.genres || []), ...(m.mood_tags || [])]) {
        const desc = CONSTELLATION_DESCRIPTOR_MAP[String(rawTag || "").trim()];
        if (!desc || seenKeys.has(desc.key)) continue;
        seenKeys.add(desc.key);
        globalCounts.set(desc.key, (globalCounts.get(desc.key) || 0) + 1);
      }
    }

    const cells = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const xMin = 5 + (90 / cols) * col;
        const xMax = 5 + (90 / cols) * (col + 1);
        const yMin = 5 + (90 / rows) * row;
        const yMax = 5 + (90 / rows) * (row + 1);
        const cellStars = [];

        for (const s of list) {
          const rawX = s.mapX != null ? s.mapX : (s.map_x != null ? s.map_x : s.movie?.map_x);
          const rawY = s.mapY != null ? s.mapY : (s.map_y != null ? s.map_y : s.movie?.map_y);
          const mx = rawX != null ? Number(rawX) : NaN;
          const my = rawY != null ? Number(rawY) : NaN;
          if (!Number.isFinite(mx) || !Number.isFinite(my)) continue;
          const cIdx = clampNum(Math.floor(((mx - 5) / 90) * cols), 0, cols - 1);
          const rIdx = clampNum(Math.floor(((my - 5) / 90) * rows), 0, rows - 1);
          if (cIdx === col && rIdx === row) {
            cellStars.push(s);
          }
        }

        const cellCounts = new Map();
        const descriptorMeta = new Map();
        for (const s of cellStars) {
          const m = s?.movie || s;
          const seenKeys = new Set();
          for (const rawTag of [...(m.genres || []), ...(m.mood_tags || [])]) {
            const desc = CONSTELLATION_DESCRIPTOR_MAP[String(rawTag || "").trim()];
            if (!desc || seenKeys.has(desc.key)) continue;
            seenKeys.add(desc.key);
            cellCounts.set(desc.key, (cellCounts.get(desc.key) || 0) + 1);
            descriptorMeta.set(desc.key, desc);
          }
        }

        const ranked = [];
        const cellTotal = Math.max(1, cellStars.length);
        for (const [key, cnt] of cellCounts.entries()) {
          const gCnt = globalCounts.get(key) || cnt;
          const cellRatio = cnt / cellTotal;
          const globalRatio = gCnt / Math.max(1, totalStars);
          const lift = cellRatio / (globalRatio + 0.08);
          const specificityWeight = key === "drama" ? 0.55 : 1.0;
          const score = Math.sqrt(cnt) * lift * specificityWeight;
          ranked.push({
            key,
            text: descriptorMeta.get(key).text,
            count: cnt,
            score,
          });
        }
        ranked.sort((a, b) => b.score - a.score || b.count - a.count || a.key.localeCompare(b.key));

        const watchedCount = cellStars.reduce((acc, s) => acc + (s?.isWatched ? 1 : 0), 0);
        const totalCount = cellStars.length;
        cells.push({
          col,
          row,
          index: row * cols + col,
          xMin,
          xMax,
          yMin,
          yMax,
          centerX: (xMin + xMax) / 2,
          centerY: (yMin + yMax) / 2,
          starCount: totalCount,
          watchedCount,
          conquestPct: totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0,
          starIds: cellStars.map((s) => s.imdb_id).filter(Boolean),
          ranked,
          nebulaRgb: CONSTELLATION_NEBULA_PALETTE[(row * cols + col) % CONSTELLATION_NEBULA_PALETTE.length],
        });
      }
    }

    const usedLabels = new Set();
    const usedPairSigs = new Set();
    const usedPrimaryKeys = new Set();
    // 特徴がはっきりしているセル（starCount > 0）から順に決定
    const order = [...cells].sort((a, b) => {
      const aTop = a.ranked[0]?.score || 0;
      const bTop = b.ranked[0]?.score || 0;
      return bTop - aTop || b.starCount - a.starCount || a.index - b.index;
    });

    for (const cell of order) {
      let chosenLabel = "";
      let chosenPairSig = "";
      const r = cell.ranked;

      // 1) 未使用の主軸 + 副軸の組み合わせを探す（順序入れ替えペアも除外）
      for (let i = 0; i < r.length && !chosenLabel; i += 1) {
        const first = r[i];
        if (usedPrimaryKeys.has(first.key) && i < r.length - 1) continue;
        for (let j = 0; j < r.length; j += 1) {
          if (i === j) continue;
          const second = r[j];
          const pairSig = [first.key, second.key].sort().join("+");
          const candidate = `${first.text}・${second.text}圏`;
          if (!usedLabels.has(candidate) && !usedPairSigs.has(pairSig)) {
            chosenLabel = candidate;
            chosenPairSig = pairSig;
            usedPrimaryKeys.add(first.key);
            break;
          }
        }
        if (!chosenLabel) {
          const singleCand = `${first.text}圏`;
          if (!usedLabels.has(singleCand)) {
            chosenLabel = singleCand;
            usedPrimaryKeys.add(first.key);
          }
        }
      }

      // 2) 主軸重複を許容して未出ペアを探す
      for (let i = 0; i < r.length && !chosenLabel; i += 1) {
        for (let j = 0; j < r.length; j += 1) {
          if (i === j) continue;
          const pairSig = [r[i].key, r[j].key].sort().join("+");
          const candidate = `${r[i].text}・${r[j].text}圏`;
          if (!usedLabels.has(candidate) && !usedPairSigs.has(pairSig)) {
            chosenLabel = candidate;
            chosenPairSig = pairSig;
            break;
          }
        }
      }

      // 3) それでも埋まらなければ重複なしの既定名称を割り当て
      if (!chosenLabel) {
        for (const fb of CONSTELLATION_FALLBACK_NAMES) {
          if (!usedLabels.has(fb)) {
            chosenLabel = fb;
            break;
          }
        }
      }
      if (!chosenLabel) {
        chosenLabel = `第${cell.index + 1}星域`;
      }

      usedLabels.add(chosenLabel);
      if (chosenPairSig) usedPairSigs.add(chosenPairSig);
      cell.label = chosenLabel;
    }

    return cells.sort((a, b) => a.index - b.index);
  }

  function computeConstellationConquest(gridAreas, stars = [], watchMap = {}) {
    const areaList = Array.isArray(gridAreas) ? gridAreas : [];
    const starById = new Map((Array.isArray(stars) ? stars : []).map((s) => [s.imdb_id, s]));
    const isStarWatched = (starId) => {
      const s = starById.get(starId);
      if (s && s.isWatched) return true;
      const w = watchMap?.[starId];
      return Boolean(w && (w.status === "watched" || w.my_rating != null));
    };

    let overallWatched = 0;
    let overallTotal = 0;
    const areas = areaList.map((area) => {
      const ids = Array.isArray(area.starIds) ? area.starIds : [];
      const total = ids.length > 0 ? ids.length : Number(area.starCount || 0);
      const watched = ids.length > 0 ? ids.reduce((acc, id) => acc + (isStarWatched(id) ? 1 : 0), 0) : Number(area.watchedCount || 0);
      const rate = total > 0 ? watched / total : 0;
      const pct = total > 0 ? Math.round(rate * 100) : 0;
      overallWatched += watched;
      overallTotal += total;
      return {
        ...area,
        totalCount: total,
        watchedCount: watched,
        unwatchedCount: Math.max(0, total - watched),
        conquestRate: rate,
        conquestPct: pct,
      };
    });

    const overallPct = overallTotal > 0 ? Math.round((overallWatched / overallTotal) * 100) : 0;
    return {
      areas,
      overallWatched,
      overallTotal,
      overallPct,
    };
  }

  function pickUnexploredAreaMovie(gridAreas, stars = [], watchMap = {}, options = {}) {
    const conquest = computeConstellationConquest(gridAreas, stars, watchMap);
    const starById = new Map((Array.isArray(stars) ? stars : []).map((s) => [s.imdb_id, s]));
    const allowedIdSet = options?.allowedIdSet instanceof Set ? options.allowedIdSet : null;

    const isUnwatched = (s) => {
      if (!s || !s.imdb_id) return false;
      if (s.isWatched) return false;
      const w = watchMap?.[s.imdb_id];
      return !(w && (w.status === "watched" || w.my_rating != null));
    };

    const candidatesByArea = [];
    for (const area of conquest.areas) {
      if (area.totalCount <= 0) continue;
      const ids = Array.isArray(area.starIds) ? area.starIds : [];
      let unwatchedStars = ids.map((id) => starById.get(id)).filter((s) => isUnwatched(s));
      if (unwatchedStars.length === 0) {
        unwatchedStars = (stars || []).filter((s) => {
          if (!isUnwatched(s)) return false;
          return (
            s.mapX >= area.xMin &&
            s.mapX <= area.xMax &&
            s.mapY >= area.yMin &&
            s.mapY <= area.yMax
          );
        });
      }
      if (unwatchedStars.length === 0) continue;
      if (allowedIdSet) {
        const filtered = unwatchedStars.filter((s) => allowedIdSet.has(s.imdb_id));
        if (filtered.length > 0) unwatchedStars = filtered;
      }
      unwatchedStars.sort(
        (a, b) =>
          (b.matchScore || 0) - (a.matchScore || 0) ||
          Number(b.movie?.composite_score || 0) - Number(a.movie?.composite_score || 0) ||
          String(a.imdb_id).localeCompare(String(b.imdb_id))
      );
      candidatesByArea.push({
        area,
        star: unwatchedStars[0],
        movie: unwatchedStars[0].movie || unwatchedStars[0],
      });
    }

    if (candidatesByArea.length === 0) return null;
    candidatesByArea.sort(
      (a, b) =>
        a.area.conquestRate - b.area.conquestRate ||
        b.area.unwatchedCount - a.area.unwatchedCount ||
        (b.star.matchScore || 0) - (a.star.matchScore || 0) ||
        a.area.index - b.area.index
    );
    return candidatesByArea[0];
  }

  function computeNebulaAreaLabelPosition(
    rawX,
    rawY,
    labelWidth,
    width,
    height,
    options = {}
  ) {
    const safeLeft = Number(options.safeLeft ?? 20);
    const safeRight = Number(options.safeRight ?? 20);
    const safeTop = Number(options.safeTop ?? 24);
    const safeBottom = Number(options.safeBottom ?? 46);
    const legendRight = Number(options.legendRight ?? 0);
    const legendBottom = Number(options.legendBottom ?? 0);
    const tooltipRight = Number(options.tooltipRight ?? 0);
    const tooltipTop = Number(options.tooltipTop ?? height);

    const halfW = Math.max(0, Number(labelWidth || 0) / 2);
    const minX = Math.min(width * 0.5, safeLeft + halfW);
    const maxX = Math.max(minX, width - safeRight - halfW);
    const x = clampNum(rawX, minX, maxX);

    const overlapsLegendHorizontally = legendRight > 0 && x - halfW < legendRight;
    const minY = overlapsLegendHorizontally ? Math.max(safeTop, legendBottom) : safeTop;
    const overlapsTooltipHorizontally = tooltipRight > 0 && x - halfW < tooltipRight;
    const baseMaxY = height - safeBottom;
    const maxY = Math.max(
      minY,
      overlapsTooltipHorizontally ? Math.min(baseMaxY, tooltipTop) : baseMaxY
    );
    const y = clampNum(rawY, minY, maxY);

    return { x, y };
  }

  function abbreviateNebulaLabel(label) {
    const s = String(label || "").trim();
    if (!s) return "";
    const parts = s.split("・");
    if (parts.length > 1) {
      const head = parts[0].trim();
      return head.endsWith("圏") || head.endsWith("星域") ? head : `${head}圏`;
    }
    if (s.length > 6) {
      return s.slice(0, 5) + "…";
    }
    return s;
  }

  function layoutNebulaAreaLabels(items, width, height, options = {}) {
    const list = Array.isArray(items) ? items : [];
    const padX = Number(options.padX ?? 6);
    const padY = Number(options.padY ?? 4);
    const placed = [];

    const makeBox = (cx, cy, w, h) => ({
      x1: cx - w / 2 - padX,
      y1: cy - h / 2 - padY,
      x2: cx + w / 2 + padX,
      y2: cy + h / 2 + padY,
    });
    const boxesOverlap = (a, b) => !(a.x2 <= b.x1 || a.x1 >= b.x2 || a.y2 <= b.y1 || a.y1 >= b.y2);

    const verticalOffsets = [0, 18, -18, 34, -34, 52, -52, 72, -72, 92, -92];
    const results = [];

    for (const item of list) {
      const fullLabel = String(item.label || "");
      const baseW = Math.max(10, Number(item.labelWidth || fullLabel.length * 11));
      const baseH = Math.max(10, Number(item.labelHeight || 14));

      const variants = [
        { text: fullLabel, width: baseW, height: baseH, fontScale: 1.0 },
        { text: fullLabel, width: baseW * 0.85, height: baseH * 0.85, fontScale: 0.85 },
      ];
      const abbr = abbreviateNebulaLabel(fullLabel);
      if (abbr && abbr !== fullLabel) {
        const ratio = Math.max(0.42, abbr.length / Math.max(1, fullLabel.length));
        variants.push({ text: abbr, width: baseW * ratio * 0.9, height: baseH * 0.88, fontScale: 0.88 });
      }

      let chosen = null;
      for (const variant of variants) {
        for (const dy of verticalOffsets) {
          const candPos = computeNebulaAreaLabelPosition(
            item.rawX,
            item.rawY + dy,
            variant.width,
            width,
            height,
            options
          );
          const candBox = makeBox(candPos.x, candPos.y, variant.width, variant.height);
          if (!placed.some((p) => boxesOverlap(candBox, p))) {
            chosen = {
              ...item,
              x: candPos.x,
              y: candPos.y,
              text: variant.text,
              fontScale: variant.fontScale,
              bbox: candBox,
            };
            break;
          }
        }
        if (chosen) break;
      }

      if (!chosen) {
        const lastV = variants[variants.length - 1];
        const fallbackPos = computeNebulaAreaLabelPosition(
          item.rawX,
          item.rawY,
          lastV.width,
          width,
          height,
          options
        );
        chosen = {
          ...item,
          x: fallbackPos.x,
          y: fallbackPos.y,
          text: lastV.text,
          fontScale: lastV.fontScale,
          bbox: makeBox(fallbackPos.x, fallbackPos.y, lastV.width, lastV.height),
        };
      }

      placed.push(chosen.bbox);
      results.push(chosen);
    }

    return results;
  }

  const GENRE_SIMILARITY_WEIGHTS = {
    Drama: 0.55,
    Comedy: 0.85,
    Adventure: 0.85,
    Action: 0.9,
    Crime: 0.95,
    Romance: 1.0,
    Thriller: 1.0,
    Biography: 1.05,
    Animation: 1.15,
    History: 1.15,
    Mystery: 1.15,
    Family: 1.2,
    Fantasy: 1.2,
    War: 1.2,
    Music: 1.25,
    Musical: 1.3,
    Sport: 1.3,
    Documentary: 1.3,
    "Sci-Fi": 1.35,
    Horror: 1.35,
    Western: 1.35,
    "Film-Noir": 1.4,
  };

  function normalizeTagList(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    const seen = new Set();
    for (const item of raw) {
      const s = String(item || "").trim();
      if (!s || seen.has(s)) continue;
      seen.add(s);
      out.push(s);
    }
    return out;
  }

  function extractDirectorKeys(movie) {
    return String(movie?.director || "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((d) => d && d !== "不明" && d !== "unknown");
  }

  function scoreContentSimilarity(originMovie, candidateMovie) {
    if (!originMovie || !candidateMovie) {
      return {
        score: 0,
        genreJaccard: 0,
        sharedGenres: [],
        vibeDistance: null,
        vibeSim: 0,
        moodJaccard: 0,
        sharedMoods: [],
        sameDirector: false,
        decadeScore: 0,
      };
    }

    const originGenres = normalizeTagList(originMovie.genres);
    const candGenres = normalizeTagList(candidateMovie.genres);
    const originGenreSet = new Set(originGenres);
    const candGenreSet = new Set(candGenres);
    const sharedGenres = originGenres.filter((g) => candGenreSet.has(g));

    let sharedWeight = 0;
    let unionWeight = 0;
    const unionGenres = new Set([...originGenres, ...candGenres]);
    for (const g of unionGenres) {
      const w = GENRE_SIMILARITY_WEIGHTS[g] ?? 1.0;
      unionWeight += w;
      if (originGenreSet.has(g) && candGenreSet.has(g)) {
        sharedWeight += w;
      }
    }
    const genreJaccard = unionWeight > 0 ? sharedWeight / unionWeight : 0;

    // vibe_scores distance (5 axes: pace, mind, immersion, heaviness, family)
    const originVibe = normalizeVibeScores(originMovie.vibe_scores);
    const candVibe = normalizeVibeScores(candidateMovie.vibe_scores);
    let vibeDistance = null;
    let vibeSim = 0;
    if (originVibe && candVibe) {
      vibeDistance =
        Math.abs(originVibe.pace - candVibe.pace) +
        Math.abs(originVibe.mind - candVibe.mind) +
        Math.abs(originVibe.immersion - candVibe.immersion) +
        Math.abs(originVibe.heaviness - candVibe.heaviness) +
        Math.abs(originVibe.family - candVibe.family);
      vibeSim = Math.max(0, 1 - vibeDistance / 16);
    }

    // mood_tags Jaccard overlap
    const originMoods = normalizeTagList(originMovie.mood_tags);
    const candMoods = normalizeTagList(candidateMovie.mood_tags);
    const candMoodSet = new Set(candMoods);
    const sharedMoods = originMoods.filter((m) => candMoodSet.has(m));
    const unionMoodCount = new Set([...originMoods, ...candMoods]).size;
    const moodJaccard = unionMoodCount > 0 ? sharedMoods.length / unionMoodCount : 0;

    // same director bonus
    const originDirSet = new Set(extractDirectorKeys(originMovie));
    const candDirs = extractDirectorKeys(candidateMovie);
    const sameDirector = candDirs.some((d) => originDirSet.has(d));

    // decade / release_year proximity (small)
    const oy = Number(originMovie.release_year);
    const cy = Number(candidateMovie.release_year);
    let decadeScore = 0;
    if (Number.isFinite(oy) && oy > 0 && Number.isFinite(cy) && cy > 0) {
      decadeScore = Math.max(0, 1 - Math.abs(oy - cy) / 40) * 5;
    }

    const score =
      genreJaccard * 52 +
      vibeSim * 24 +
      moodJaccard * 14 +
      (sameDirector ? 12 : 0) +
      decadeScore;

    return {
      score,
      genreJaccard,
      sharedGenres,
      vibeDistance,
      vibeSim,
      moodJaccard,
      sharedMoods,
      sameDirector,
      decadeScore,
    };
  }

  function selectConstellationNearbyUnwatched(originMovie, allMovies, watchMap = {}, options = {}) {
    if (!originMovie || !originMovie.imdb_id) return [];
    const ox = Number(originMovie.map_x);
    const oy = Number(originMovie.map_y);
    if (!Number.isFinite(ox) || !Number.isFinite(oy)) return [];

    const limit = Math.max(1, Number(options.limit ?? 5));
    const allowedIdSet = options.allowedIdSet instanceof Set ? options.allowedIdSet : null;
    const minMatchScore = options.minMatchScore != null ? Number(options.minMatchScore) : null;
    const matchScoreMap = options.matchScoreMap instanceof Map ? options.matchScoreMap : null;
    const getScore = (cand) => {
      if (!cand) return 0;
      if (matchScoreMap && matchScoreMap.has(cand.imdb_id)) return Number(matchScoreMap.get(cand.imdb_id));
      if (cand._matchScore != null) return Number(cand._matchScore);
      return Number(cand.composite_score ?? 70);
    };

    const list = Array.isArray(allMovies) ? allMovies : [];
    const movieMap = new Map();
    for (const m of list) {
      if (m && m.imdb_id) movieMap.set(m.imdb_id, m);
    }

    const isEligible = (cand, enforceMinMatch = true) => {
      if (!cand || !cand.imdb_id || cand.imdb_id === originMovie.imdb_id) return false;
      const cx = cand.map_x != null ? Number(cand.map_x) : NaN;
      const cy = cand.map_y != null ? Number(cand.map_y) : NaN;
      if (!Number.isFinite(cx) || !Number.isFinite(cy)) return false;
      const w = watchMap?.[cand.imdb_id];
      if (w && (w.status === "watched" || w.my_rating != null)) return false;
      if (allowedIdSet && !allowedIdSet.has(cand.imdb_id)) return false;
      if (enforceMinMatch && minMatchScore != null && Number.isFinite(minMatchScore)) {
        if (getScore(cand) < minMatchScore) return false;
      }
      return true;
    };

    const picks = [];
    const pickedIds = new Set();
    const originHasGenres = normalizeTagList(originMovie.genres).length > 0;

    // (a) Direct 1-hop unwatched candidates in origin.similar_ids
    const simIds = Array.isArray(originMovie.similar_ids) ? originMovie.similar_ids : [];
    for (const simId of simIds) {
      if (picks.length >= limit) break;
      const cleanId = String(simId || "").trim();
      if (!cleanId || pickedIds.has(cleanId)) continue;
      const cand = movieMap.get(cleanId);
      if (!isEligible(cand, true)) continue;
      const distance = Math.hypot(Number(cand.map_x) - ox, Number(cand.map_y) - oy);
      picks.push({ movie: cand, source: "similar", distance });
      pickedIds.add(cleanId);
    }

    // (b) 2-hop unwatched candidates from similar_ids of origin's similar_ids (weighted by frequency)
    if (picks.length < limit && simIds.length > 0) {
      const hop2Freq = new Map();
      for (const simId1 of simIds) {
        const cleanId1 = String(simId1 || "").trim();
        if (!cleanId1) continue;
        const hop1Movie = movieMap.get(cleanId1);
        const hop2Ids = Array.isArray(hop1Movie?.similar_ids) ? hop1Movie.similar_ids : [];
        for (const simId2 of hop2Ids) {
          const cleanId2 = String(simId2 || "").trim();
          if (!cleanId2 || cleanId2 === originMovie.imdb_id || pickedIds.has(cleanId2)) continue;
          const cand2 = movieMap.get(cleanId2);
          if (!isEligible(cand2, true)) continue;
          hop2Freq.set(cleanId2, (hop2Freq.get(cleanId2) || 0) + 1);
        }
      }

      if (hop2Freq.size > 0) {
        const hop2Candidates = [];
        for (const [candId, freq] of hop2Freq.entries()) {
          const cand = movieMap.get(candId);
          const sim = scoreContentSimilarity(originMovie, cand);
          if (originHasGenres && sim.sharedGenres.length === 0 && !sim.sameDirector) {
            continue;
          }
          const distance = Math.hypot(Number(cand.map_x) - ox, Number(cand.map_y) - oy);
          const rankScore = freq * 18 + sim.score - distance * 0.01;
          hop2Candidates.push({
            movie: cand,
            source: "similar_2hop",
            distance,
            freq,
            contentScore: sim.score,
            rankScore,
          });
        }
        hop2Candidates.sort((a, b) => {
          if (Math.abs(b.rankScore - a.rankScore) > 1e-9) return b.rankScore - a.rankScore;
          if (b.freq !== a.freq) return b.freq - a.freq;
          if (Math.abs(a.distance - b.distance) > 1e-9) return a.distance - b.distance;
          const scoreDiff = Number(b.movie.composite_score || 0) - Number(a.movie.composite_score || 0);
          if (scoreDiff !== 0) return scoreDiff;
          return String(a.movie.imdb_id).localeCompare(String(b.movie.imdb_id));
        });
        for (const item of hop2Candidates) {
          if (picks.length >= limit) break;
          picks.push({
            movie: item.movie,
            source: item.source,
            distance: item.distance,
            contentScore: item.contentScore,
          });
          pickedIds.add(item.movie.imdb_id);
        }
      }
    }

    // (c) Content-similarity fallback (genre Jaccard, vibe_scores distance, mood_tags, director, decade)
    // Require at least one shared genre where possible; 2D distance is only a weak tiebreaker.
    if (picks.length < limit) {
      const sharedCandidates = [];
      const otherCandidates = [];
      for (const cand of list) {
        if (!cand || !cand.imdb_id || pickedIds.has(cand.imdb_id)) continue;
        if (!isEligible(cand, true)) continue;
        const distance = Math.hypot(Number(cand.map_x) - ox, Number(cand.map_y) - oy);
        const sim = scoreContentSimilarity(originMovie, cand);
        const rankScore = sim.score - distance * 0.01;
        const item = {
          movie: cand,
          source: sim.score > 0 ? "content" : "distance",
          distance,
          contentScore: sim.score,
          rankScore,
        };
        if (originHasGenres && sim.sharedGenres.length > 0) {
          sharedCandidates.push(item);
        } else {
          otherCandidates.push(item);
        }
      }

      const sortFallback = (a, b) => {
        if (Math.abs(b.rankScore - a.rankScore) > 1e-9) return b.rankScore - a.rankScore;
        if (Math.abs(a.distance - b.distance) > 1e-9) return a.distance - b.distance;
        const scoreDiff = Number(b.movie.composite_score || 0) - Number(a.movie.composite_score || 0);
        if (scoreDiff !== 0) return scoreDiff;
        return String(a.movie.imdb_id).localeCompare(String(b.movie.imdb_id));
      };

      sharedCandidates.sort(sortFallback);
      otherCandidates.sort(sortFallback);

      const orderedFallback =
        sharedCandidates.length > 0
          ? [...sharedCandidates, ...otherCandidates]
          : otherCandidates;

      for (const item of orderedFallback) {
        if (picks.length >= limit) break;
        picks.push({
          movie: item.movie,
          source: item.source,
          distance: item.distance,
          contentScore: item.contentScore,
        });
        pickedIds.add(item.movie.imdb_id);
      }
    }

    return picks.slice(0, limit);
  }

  function getConstellationOriginChips(stars, watchMap = {}, limit = 8) {
    const list = Array.isArray(stars) ? stars : [];
    const ranked = [];
    const fiveStars = [];
    const others = [];

    for (const s of list) {
      if (!s || !s.imdb_id) continue;
      const w = watchMap?.[s.imdb_id];
      const rank = s.personalRank != null ? s.personalRank : (w?.personal_rank != null ? Number(w.personal_rank) : null);
      const rating = s.rating != null ? s.rating : (w?.my_rating != null ? Number(w.my_rating) : null);
      if (rank != null && Number.isFinite(rank) && rank > 0) {
        ranked.push({ star: s, rank });
      } else if (rating === 5 || s.category === "rating5") {
        fiveStars.push(s);
      } else {
        others.push(s);
      }
    }

    ranked.sort((a, b) => a.rank - b.rank || (b.star.movie?.composite_score || 0) - (a.star.movie?.composite_score || 0));
    fiveStars.sort((a, b) => (b.movie?.composite_score || 0) - (a.movie?.composite_score || 0) || b.matchScore - a.matchScore);

    const out = [...ranked.map((r) => r.star), ...fiveStars];
    if (out.length === 0) {
      others.sort((a, b) => b.matchScore - a.matchScore || (b.movie?.composite_score || 0) - (a.movie?.composite_score || 0));
      return others.slice(0, limit);
    }
    return out.slice(0, limit);
  }

  function pickDefaultConstellationOrigin(stars, watchMap = {}) {
    const chips = getConstellationOriginChips(stars, watchMap, 1);
    return chips.length > 0 ? chips[0] : null;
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
      // カタカナ（ァ-ヶ）をひらがな（ぁ-ゖ）へ揃える
      .replace(/[\u30A1-\u30F6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
      // 濁点・半濁点の表記揺れ（例: ブラザーズ vs ブラザース）や結合文字を吸収
      .normalize("NFKD")
      .replace(/[\u3099\u309A]/g, "")
      .toLowerCase()
      .replace(/[・･·\-\u2010-\u2015\u2212\u30fb\uff65\s_:;,.!?/\\()[\]「」『』【】〜~：'"’‘“”＝=]+/g, "");
  }

  function matchesMovieSearchQuery(movie, rawQuery, countryString = "") {
    const normalizedQuery = normalizeSearchText(rawQuery);
    if (!normalizedQuery) return true;
    if (!movie) return false;
    const haystack = normalizeSearchText(
      [
        movie.title_ja,
        movie.title_en,
        movie.original_title,
        movie.director,
        movie.ai_catchcopy,
        countryString || movie.country,
        ...(Array.isArray(movie.genres) ? movie.genres : []),
        ...(Array.isArray(movie.mood_tags) ? movie.mood_tags : []),
      ].join(" ")
    );
    return haystack.includes(normalizedQuery);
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

  function getDisplayTitle(movie) {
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

    if ((hasForeignScript && !hasJapanese) || (!hasJapanese && !hasLatinLetter)) {
      return fallback;
    }
    return ja;
  }

  function normalizeProviderName(name) {
    let s = String(name ?? "").trim().replace(/\s+/g, " ");
    if (!s) return "";
    s = s
      .replace(/(?:\s*-\s*|\s+)(?:(?:Basic|Standard)\s+)?with\s+Ads$/i, "")
      .replace(/\s*\((?:(?:Basic|Standard)\s+)?with\s+Ads\)$/i, "")
      .trim();
    return s;
  }

  function normalizeProviderList(providers) {
    const list = Array.isArray(providers) ? providers : [];
    const out = [];
    const seen = new Set();
    for (const raw of list) {
      const norm = normalizeProviderName(raw);
      if (!norm) continue;
      const key = norm.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(norm);
    }
    return out;
  }

  function formatVoteCountJa(votes) {
    const n = Number(votes);
    if (!Number.isFinite(n) || n <= 0) return "";
    if (n >= 10000) {
      const man = n / 10000;
      const rounded = man >= 100 ? Math.round(man) : Math.round(man * 10) / 10;
      return `${String(rounded).replace(/\.0$/, "")}万票`;
    }
    return `${Math.round(n).toLocaleString("en-US")}票`;
  }

  function getHiddenGemDecadeCutoffs(movies, percentile = 0.35) {
    const list = Array.isArray(movies) ? movies : [];
    const pct = clampNum(Number(percentile ?? 0.35), 0.05, 0.95);
    const byDecade = new Map();
    for (const m of list) {
      if (!m || m.imdb_votes == null) continue;
      const votes = Number(m.imdb_votes);
      if (!Number.isFinite(votes) || votes <= 0) continue;
      const year = Number(m.release_year || 2000);
      const decade = Math.floor(year / 10) * 10;
      if (!byDecade.has(decade)) byDecade.set(decade, []);
      byDecade.get(decade).push(votes);
    }
    const cutoffs = {};
    for (const [decade, arr] of byDecade.entries()) {
      arr.sort((a, b) => a - b);
      const idx = Math.min(arr.length - 1, Math.max(0, Math.floor((arr.length - 1) * pct)));
      cutoffs[decade] = arr[idx];
    }
    return cutoffs;
  }

  function selectHiddenGems(movies, opts = {}) {
    const list = Array.isArray(movies) ? movies : [];
    const watchMap = opts.watchMap || {};
    const tasteProfile = opts.tasteProfile || {};
    const userSignals = opts.userSignals || null;
    const matchScoreMap = opts.matchScoreMap instanceof Map ? opts.matchScoreMap : null;
    const votePercentile = opts.votePercentile != null ? Number(opts.votePercentile) : 0.35;
    const minImdbRating = opts.minImdbRating != null ? Number(opts.minImdbRating) : 7.2;
    const minMetascore = opts.minMetascore != null ? Number(opts.minMetascore) : 70;
    const minMatchScore = opts.minMatchScore != null ? Number(opts.minMatchScore) : 75;
    const unwatchedOnly = opts.unwatchedOnly !== false;
    const cutoffs = opts.cutoffs || getHiddenGemDecadeCutoffs(list, votePercentile);

    const scored = [];
    for (const m of list) {
      if (!m || !m.imdb_id) continue;
      if (unwatchedOnly) {
        const w = watchMap?.[m.imdb_id];
        if (w && (w.status === "watched" || w.my_rating != null)) continue;
      }
      const votes = m.imdb_votes != null ? Number(m.imdb_votes) : NaN;
      if (!Number.isFinite(votes) || votes <= 0) continue;
      const decade = Math.floor(Number(m.release_year || 2000) / 10) * 10;
      const cutoff = cutoffs[decade];
      if (cutoff == null || votes > cutoff) continue;

      const imdbOk = m.imdb_rating != null && Number(m.imdb_rating) >= minImdbRating;
      const metaOk = m.metascore != null && Number(m.metascore) >= minMetascore;
      if (!imdbOk && !metaOk) continue;

      const matchScore =
        matchScoreMap && matchScoreMap.has(m.imdb_id)
          ? Number(matchScoreMap.get(m.imdb_id))
          : m._matchScore != null
            ? Number(m._matchScore)
            : computeMatchScore(m, tasteProfile, userSignals);
      if (!Number.isFinite(matchScore) || matchScore < minMatchScore) continue;

      scored.push({ movie: m, matchScore, votes });
    }

    scored.sort(
      (a, b) =>
        b.matchScore - a.matchScore ||
        Number(b.movie.imdb_rating || 0) - Number(a.movie.imdb_rating || 0) ||
        Number(b.movie.composite_score || 0) - Number(a.movie.composite_score || 0) ||
        a.votes - b.votes
    );
    return scored.map((item) => item.movie);
  }

  function selectMonthlyFlatrateTop5(movies, opts = {}) {
    const list = Array.isArray(movies) ? movies : [];
    const watchMap = opts.watchMap || {};
    const mySubscriptions = Array.isArray(opts.mySubscriptions) ? opts.mySubscriptions : [];
    const mySubsLower = mySubscriptions.map((s) => normalizeProviderName(s).toLowerCase()).filter(Boolean);
    const tasteProfile = opts.tasteProfile || {};
    const userSignals = opts.userSignals || null;
    const matchScoreMap = opts.matchScoreMap instanceof Map ? opts.matchScoreMap : null;
    const nowMs = opts.nowMs != null ? Number(opts.nowMs) : Date.now();
    const newlyDays = opts.newlyDays != null ? Number(opts.newlyDays) : 30;
    const newlyBoost = opts.newlyBoost != null ? Number(opts.newlyBoost) : 8;
    const limit = Math.max(1, Number(opts.limit ?? 5));

    const candidates = [];
    for (const m of list) {
      if (!m || !m.imdb_id) continue;
      const w = watchMap?.[m.imdb_id];
      if (w && (w.status === "watched" || w.my_rating != null)) continue;

      const flatrate = normalizeProviderList(m.jp_providers?.flatrate);
      if (flatrate.length === 0) continue;

      const matchedProviders =
        mySubsLower.length > 0
          ? flatrate.filter((p) => mySubsLower.some((sub) => p.toLowerCase().includes(sub)))
          : flatrate;
      if (matchedProviders.length === 0) continue;

      const newlyProvs = normalizeProviderList(m.newly_flatrate_providers);
      const newlyTs = m.newly_flatrate_at ? Date.parse(m.newly_flatrate_at) : NaN;
      const isWithinWindow =
        Number.isFinite(newlyTs) &&
        nowMs - newlyTs >= -86400000 &&
        nowMs - newlyTs <= newlyDays * 86400000;
      const newlyOnSubs =
        mySubsLower.length > 0
          ? newlyProvs.filter((p) => mySubsLower.some((sub) => p.toLowerCase().includes(sub)))
          : newlyProvs;
      const isNewlyFlatrate = Boolean(isWithinWindow && newlyOnSubs.length > 0);

      const matchScore =
        matchScoreMap && matchScoreMap.has(m.imdb_id)
          ? Number(matchScoreMap.get(m.imdb_id))
          : m._matchScore != null
            ? Number(m._matchScore)
            : computeMatchScore(m, tasteProfile, userSignals);
      const rankScore = matchScore + (isNewlyFlatrate ? newlyBoost : 0);

      candidates.push({
        movie: m,
        matchScore,
        rankScore,
        isNewlyFlatrate,
        providers: matchedProviders,
        newlyProviders: newlyOnSubs,
      });
    }

    candidates.sort(
      (a, b) =>
        b.rankScore - a.rankScore ||
        b.matchScore - a.matchScore ||
        Number(b.movie.composite_score || 0) - Number(a.movie.composite_score || 0) ||
        String(a.movie.imdb_id).localeCompare(String(b.movie.imdb_id))
    );
    return candidates.slice(0, limit);
  }

  const MOVIE_DNA_TYPES = [
    {
      id: "sprint_brain",
      name: "疾走×考察型シネフィル",
      badge: "⚡🧠",
      desc: "怒涛の展開と緻密な伏線を同時に味わうスピード知性派",
      score: (v) => (v.pace - 3) + (v.mind - 3) + (v.pace >= 3.5 && v.mind >= 3.5 ? 0.4 : 0),
    },
    {
      id: "abyss_thinker",
      name: "深淵×重厚サスペンス型",
      badge: "🕳️🧠",
      desc: "人間の闇や複雑な構造をじっくり噛みしめる骨太派",
      score: (v) => (v.mind - 3) + (v.heaviness - 3) + (v.mind >= 3.5 && v.heaviness >= 3.5 ? 0.4 : 0),
    },
    {
      id: "imax_adrenaline",
      name: "体感×没入型アトラクション派",
      badge: "🚀🎬",
      desc: "映像と音響の奔流に身を委ねるシネマ体験主義",
      score: (v) => (v.pace - 3) + (v.immersion - 3) + (v.pace >= 3.5 && v.immersion >= 3.5 ? 0.4 : 0),
    },
    {
      id: "world_architect",
      name: "世界観×知性没入型",
      badge: "🌌🧩",
      desc: "圧倒的な映像世界と知的好奇心を愛する探索者",
      score: (v) => (v.immersion - 3) + (v.mind - 3) + (v.immersion >= 3.5 && v.mind >= 3.5 ? 0.4 : 0),
    },
    {
      id: "slow_masterpiece",
      name: "余韻×重厚ドラマ職人",
      badge: "🎞️🍷",
      desc: "静かな緊張と深い人間ドラマに浸る本格派",
      score: (v) => (v.heaviness - 3) + (3 - v.pace),
    },
    {
      id: "bright_adventure",
      name: "爽快×王道エンタメ型",
      badge: "✨🎢",
      desc: "痛快なテンポとポジティブな熱量を楽しむエンターテイナー",
      score: (v) => (v.family - 3) + (v.pace - 3),
    },
    {
      id: "warm_feelgood",
      name: "ハートフル×名作愛好家",
      badge: "☀️🍿",
      desc: "心地よい感動と安心感のある良作を愛する王道派",
      score: (v) => (v.family - 3) + (3 - v.heaviness),
    },
    {
      id: "pop_breeze",
      name: "痛快×リズム重視型",
      badge: "🎵⚡",
      desc: "キレのあるテンポと爽やかな後味を好むスタイリッシュ派",
      score: (v) => (v.pace - 3) + (3 - v.heaviness),
    },
    {
      id: "dark_cult",
      name: "漆黒×エッジィカルト型",
      badge: "🖤🔪",
      desc: "刺激的なホラーや容赦ないクライムに惹かれる攻め派",
      score: (v) => (v.heaviness - 3) + (3 - v.family),
    },
    {
      id: "epic_wonder",
      name: "スペクタクル×感動大作型",
      badge: "🌟🎭",
      desc: "壮大なスケールと普遍的なエモーションを愛する大作派",
      score: (v) => (v.immersion - 3) + (v.family - 3),
    },
    {
      id: "noir_puzzle",
      name: "迷宮×ノワール解読型",
      badge: "🕵️🧩",
      desc: "大人のサスペンスと謎解きの快感を追うミステリー派",
      score: (v) => (v.mind - 3) + (3 - v.family),
    },
  ];

  const MOVIE_DNA_BALANCED_TYPE = {
    id: "omnivore_curator",
    name: "全方位バランス型キュレーター",
    badge: "🎬⚖️",
    desc: "ジャンルもトーンも自在に行き来する純粋映画ファン",
  };

  function classifyMovieDnaType(vibeAverages) {
    if (!vibeAverages || typeof vibeAverages !== "object") {
      return { ...MOVIE_DNA_BALANCED_TYPE };
    }
    const v = {
      pace: Number(vibeAverages.pace ?? 3),
      mind: Number(vibeAverages.mind ?? 3),
      immersion: Number(vibeAverages.immersion ?? 3),
      heaviness: Number(vibeAverages.heaviness ?? 3),
      family: Number(vibeAverages.family ?? 3),
    };
    const maxDev = Math.max(
      Math.abs(v.pace - 3),
      Math.abs(v.mind - 3),
      Math.abs(v.immersion - 3),
      Math.abs(v.heaviness - 3),
      Math.abs(v.family - 3)
    );
    if (maxDev < 0.25) {
      return { ...MOVIE_DNA_BALANCED_TYPE };
    }
    let best = MOVIE_DNA_TYPES[0];
    let bestScore = -Infinity;
    for (const t of MOVIE_DNA_TYPES) {
      const s = t.score(v);
      if (s > bestScore) {
        bestScore = s;
        best = t;
      }
    }
    return {
      id: best.id,
      name: best.name,
      badge: best.badge,
      desc: best.desc,
    };
  }

  function computeMovieDnaProfile(movies, watchMap = {}) {
    const list = Array.isArray(movies) ? movies : [];
    const movieMap = new Map(list.filter((m) => m && m.imdb_id).map((m) => [m.imdb_id, m]));
    const starWeights = { 5: 3.0, 4: 1.8, 3: 0.9, 2: 0.4, 1: 0.2 };

    const vibeSums = { pace: 0, mind: 0, immersion: 0, heaviness: 0, family: 0 };
    let vibeWeightTotal = 0;
    let vibeSampleCount = 0;

    let totalWatched = 0;
    let ratedCount = 0;
    let ratingSum = 0;
    let fiveStarCount = 0;
    const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    const genreAcc = new Map();
    const directorAcc = new Map();
    const rankedItems = [];
    const watchedHighRated = [];

    for (const [imdbId, rawEntry] of Object.entries(watchMap || {})) {
      if (!rawEntry) continue;
      const status = rawEntry.status || "unwatched";
      const myRating = rawEntry.my_rating != null ? Number(rawEntry.my_rating) : null;
      const isWatched = status === "watched" || (myRating != null && Number.isFinite(myRating));
      if (!isWatched) continue;

      const movie = movieMap.get(imdbId);
      if (!movie) continue;

      totalWatched += 1;
      const hasRating = myRating != null && Number.isFinite(myRating) && myRating >= 1 && myRating <= 5;
      const roundedStar = hasRating ? Math.round(myRating) : null;
      const weight = roundedStar ? (starWeights[roundedStar] || 0.6) : 0.6;

      if (hasRating) {
        ratedCount += 1;
        ratingSum += myRating;
        ratingCounts[roundedStar] = (ratingCounts[roundedStar] || 0) + 1;
        if (roundedStar === 5) fiveStarCount += 1;
      }

      const personalRank =
        rawEntry.personal_rank != null && Number.isInteger(Number(rawEntry.personal_rank)) && Number(rawEntry.personal_rank) > 0
          ? Number(rawEntry.personal_rank)
          : null;
      if (personalRank != null) {
        rankedItems.push({ movie, rank: personalRank, rating: myRating });
      }
      watchedHighRated.push({ movie, rating: myRating ?? 0, rank: personalRank });

      const vibe = normalizeVibeScores(movie.vibe_scores);
      if (vibe) {
        vibeSums.pace += vibe.pace * weight;
        vibeSums.mind += vibe.mind * weight;
        vibeSums.immersion += vibe.immersion * weight;
        vibeSums.heaviness += vibe.heaviness * weight;
        vibeSums.family += vibe.family * weight;
        vibeWeightTotal += weight;
        vibeSampleCount += 1;
      }

      for (const g of movie.genres || []) {
        if (!g) continue;
        if (!genreAcc.has(g)) genreAcc.set(g, { genre: g, count: 0, weightSum: 0, ratingSum: 0, ratedCount: 0 });
        const st = genreAcc.get(g);
        st.count += 1;
        st.weightSum += weight;
        if (hasRating) {
          st.ratingSum += myRating;
          st.ratedCount += 1;
        }
      }

      if (movie.director) {
        for (const d of String(movie.director).split(",").map((s) => s.trim()).filter(Boolean)) {
          if (d === "不明") continue;
          const key = d.toLowerCase();
          if (!directorAcc.has(key)) directorAcc.set(key, { name: d, count: 0, weightSum: 0, ratingSum: 0, ratedCount: 0 });
          const st = directorAcc.get(key);
          st.count += 1;
          st.weightSum += weight;
          if (hasRating) {
            st.ratingSum += myRating;
            st.ratedCount += 1;
          }
        }
      }
    }

    const vibeAverages =
      vibeWeightTotal > 0
        ? {
            pace: Number((vibeSums.pace / vibeWeightTotal).toFixed(2)),
            mind: Number((vibeSums.mind / vibeWeightTotal).toFixed(2)),
            immersion: Number((vibeSums.immersion / vibeWeightTotal).toFixed(2)),
            heaviness: Number((vibeSums.heaviness / vibeWeightTotal).toFixed(2)),
            family: Number((vibeSums.family / vibeWeightTotal).toFixed(2)),
          }
        : { pace: 3, mind: 3, immersion: 3, heaviness: 3, family: 3 };

    const dnaType = classifyMovieDnaType(vibeSampleCount > 0 ? vibeAverages : null);

    const topGenres = [...genreAcc.values()]
      .sort((a, b) => b.weightSum - a.weightSum || b.count - a.count || a.genre.localeCompare(b.genre))
      .slice(0, 3)
      .map((g) => ({
        genre: g.genre,
        count: g.count,
        avgRating: g.ratedCount > 0 ? Number((g.ratingSum / g.ratedCount).toFixed(2)) : null,
      }));

    const topDirectors = [...directorAcc.values()]
      .sort((a, b) => b.weightSum - a.weightSum || b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 3)
      .map((d) => ({
        name: d.name,
        count: d.count,
        avgRating: d.ratedCount > 0 ? Number((d.ratingSum / d.ratedCount).toFixed(2)) : null,
      }));

    rankedItems.sort((a, b) => a.rank - b.rank);
    const topRanked = rankedItems.slice(0, 3);
    if (topRanked.length < 3) {
      const used = new Set(topRanked.map((x) => x.movie.imdb_id));
      const extras = [...watchedHighRated]
        .filter((x) => !used.has(x.movie.imdb_id))
        .sort(
          (a, b) =>
            b.rating - a.rating ||
            Number(b.movie.composite_score || 0) - Number(a.movie.composite_score || 0)
        );
      for (const ex of extras) {
        if (topRanked.length >= 3) break;
        topRanked.push({ movie: ex.movie, rank: null, rating: ex.rating || null });
      }
    }

    return {
      totalWatched,
      ratedCount,
      avgRating: ratedCount > 0 ? Number((ratingSum / ratedCount).toFixed(2)) : null,
      fiveStarCount,
      ratingCounts,
      vibeSampleCount,
      hasVibeData: vibeSampleCount > 0,
      vibeAverages,
      dnaType,
      topGenres,
      topDirectors,
      topRanked,
    };
  }

  function filterRankingByDecade(rankedList, decadeKey = "all") {
    const list = Array.isArray(rankedList) ? rankedList : [];
    const key = String(decadeKey || "all").trim();
    if (!key || key === "all") return list;
    if (key === "pre1980" || key === "〜1979") {
      return list.filter((item) => {
        const y = Number(item?.movie?.release_year ?? item?.release_year ?? 0);
        return y > 0 && y <= 1979;
      });
    }
    const start = parseInt(key.slice(0, 4), 10);
    if (!Number.isFinite(start)) return list;
    return list.filter((item) => {
      const y = Number(item?.movie?.release_year ?? item?.release_year ?? 0);
      return y >= start && y <= start + 9;
    });
  }

  const NEUTRAL_TASTE_PROFILE = {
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

  function isPlainNonEmptyObject(val) {
    return Boolean(val && typeof val === "object" && !Array.isArray(val) && Object.keys(val).length > 0);
  }

  function selectDefaultProfile(profiles) {
    if (!Array.isArray(profiles) || profiles.length === 0) return null;
    const def = profiles.find((p) => p && p.is_default === true);
    return def || profiles[0] || null;
  }

  function resolveActiveTasteProfile(activeProfile, fallbackProfile = NEUTRAL_TASTE_PROFILE) {
    if (activeProfile && isPlainNonEmptyObject(activeProfile.taste_profile)) {
      return activeProfile.taste_profile;
    }
    if (isPlainNonEmptyObject(fallbackProfile)) {
      return fallbackProfile;
    }
    return { ...NEUTRAL_TASTE_PROFILE };
  }

  function groupWatchStatusByUser(rows) {
    const grouped = {};
    if (!Array.isArray(rows)) return grouped;
    for (const row of rows) {
      if (!row) continue;
      const uid = String(row.user_id || "").trim();
      const imdbId = String(row.imdb_id || "").trim();
      if (!uid || !imdbId) continue;
      if (!grouped[uid]) grouped[uid] = {};
      grouped[uid][imdbId] = row;
    }
    return grouped;
  }

  function isReadOnlyViewingOther(loggedInUserId, activeProfileUserId) {
    const loggedUid = String(loggedInUserId || "").trim();
    const activeUid = String(activeProfileUserId || "").trim();
    if (!loggedUid || !activeUid) return false;
    return loggedUid !== activeUid;
  }

  function buildWatchStatusUpsertPayload(userId, imdbId, fields = {}) {
    const cleanUid = String(userId || "").trim();
    const cleanImdbId = String(imdbId || "").trim();
    if (!cleanUid) {
      throw new Error("buildWatchStatusUpsertPayload: userId is required");
    }
    if (!cleanImdbId) {
      throw new Error("buildWatchStatusUpsertPayload: imdbId is required");
    }
    const src = fields && typeof fields === "object" ? fields : {};
    return {
      ...src,
      user_id: cleanUid,
      imdb_id: cleanImdbId,
    };
  }

  function isEntryWatched(entry) {
    if (!entry) return false;
    const rating = entry.my_rating != null ? Number(entry.my_rating) : null;
    return entry.status === "watched" || (rating != null && Number.isFinite(rating) && rating > 0);
  }

  function isEntryWatchlist(entry) {
    if (!entry || isEntryWatched(entry)) return false;
    return entry.status === "watchlist";
  }

  function matchesFamilyWatchFilter(imdbId, filterValue, watchMapByUser = {}, memberUserIds = []) {
    const cleanId = String(imdbId || "").trim();
    if (!cleanId) return false;
    const members = Array.isArray(memberUserIds) ? memberUserIds.filter(Boolean) : [];
    if (filterValue === "family_all_unwatched") {
      return members.every((uid) => !isEntryWatched(watchMapByUser?.[uid]?.[cleanId]));
    }
    if (filterValue === "family_any_watchlist") {
      return members.some((uid) => isEntryWatchlist(watchMapByUser?.[uid]?.[cleanId]));
    }
    return true;
  }

  function getOtherFamilyReactions(imdbId, excludeUserId, profiles = [], watchMapByUser = {}) {
    const cleanId = String(imdbId || "").trim();
    const excl = String(excludeUserId || "").trim();
    if (!cleanId || !Array.isArray(profiles)) return [];
    const reactions = [];
    for (const p of profiles) {
      if (!p || !p.user_id) continue;
      const uid = String(p.user_id).trim();
      if (!uid || (excl && uid === excl)) continue;
      const row = watchMapByUser?.[uid]?.[cleanId];
      if (!row) continue;
      const watched = isEntryWatched(row);
      const watchlisted = isEntryWatchlist(row);
      if (!watched && !watchlisted) continue;
      const rawRating = row.my_rating != null ? Number(row.my_rating) : null;
      reactions.push({
        user_id: uid,
        display_name: String(p.display_name || "メンバー"),
        avatar_emoji: String(p.avatar_emoji || "🎬"),
        status: watched ? "watched" : "watchlist",
        rating: rawRating != null && Number.isFinite(rawRating) && rawRating > 0 ? rawRating : null,
        memo: row.memo ? String(row.memo).trim() : "",
        impression_tags: Array.isArray(row.impression_tags)
          ? row.impression_tags.map((t) => String(t || "").trim()).filter(Boolean)
          : [],
      });
    }
    return reactions;
  }

  function validateTasteProfileJson(rawText) {
    let parsed = rawText;
    if (typeof rawText === "string") {
      let cleaned = rawText.trim();
      if (!cleaned) {
        return { ok: false, profile: null, error: "JSON文字列が空です" };
      }
      const fenceMatch = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
      if (fenceMatch) {
        cleaned = fenceMatch[1].trim();
      }
      try {
        parsed = JSON.parse(cleaned);
      } catch (err) {
        return { ok: false, profile: null, error: `JSON構文エラー: ${err.message}` };
      }
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, profile: null, error: "JSONのルートはオブジェクトである必要があります" };
    }

    const recognizedKeys = [
      "critics_weight",
      "audience_weight",
      "awards_weight",
      "genre_weights",
      "favorite_directors",
      "avoid_directors",
      "preferred_decades",
    ];
    if (!recognizedKeys.some((k) => Object.prototype.hasOwnProperty.call(parsed, k))) {
      return {
        ok: false,
        profile: null,
        error: "taste_profile の必須フィールド（critics_weight / genre_weights 等）が含まれていません",
      };
    }

    for (const numKey of ["critics_weight", "audience_weight", "awards_weight"]) {
      if (parsed[numKey] !== undefined) {
        if (typeof parsed[numKey] !== "number" || !Number.isFinite(parsed[numKey]) || parsed[numKey] < 0) {
          return { ok: false, profile: null, error: `${numKey} は0以上の数値である必要があります` };
        }
      }
    }

    for (const optNumKey of ["avoid_director_penalty", "jp_anime_bonus"]) {
      if (parsed[optNumKey] !== undefined && parsed[optNumKey] !== null) {
        if (typeof parsed[optNumKey] !== "number" || !Number.isFinite(parsed[optNumKey])) {
          return { ok: false, profile: null, error: `${optNumKey} は数値である必要があります` };
        }
      }
    }

    if (parsed.max_preferred_runtime !== undefined && parsed.max_preferred_runtime !== null) {
      if (
        typeof parsed.max_preferred_runtime !== "number" ||
        !Number.isFinite(parsed.max_preferred_runtime) ||
        parsed.max_preferred_runtime <= 0
      ) {
        return { ok: false, profile: null, error: "max_preferred_runtime は正の数値または null である必要があります" };
      }
    }

    if (parsed.genre_weights !== undefined) {
      if (!parsed.genre_weights || typeof parsed.genre_weights !== "object" || Array.isArray(parsed.genre_weights)) {
        return { ok: false, profile: null, error: "genre_weights はオブジェクトである必要があります" };
      }
      for (const [g, w] of Object.entries(parsed.genre_weights)) {
        if (typeof w !== "number" || !Number.isFinite(w)) {
          return { ok: false, profile: null, error: `genre_weights["${g}"] は数値である必要があります` };
        }
      }
    }

    for (const arrKey of ["favorite_directors", "avoid_directors", "preferred_decades"]) {
      if (parsed[arrKey] !== undefined && !Array.isArray(parsed[arrKey])) {
        return { ok: false, profile: null, error: `${arrKey} は配列である必要があります` };
      }
    }

    return { ok: true, profile: parsed, error: null };
  }

  return {
    VIBE_AXES,
    DEFAULT_VIBE_FILTER,
    normalizeVibeScores,
    isVibeFilterActive,
    matchesVibeFilter,
    renderVibeStarText,
    buildConstellationStarModel,
    computeConstellationGridAreas,
    computeConstellationConquest,
    pickUnexploredAreaMovie,
    computeNebulaAreaLabelPosition,
    layoutNebulaAreaLabels,
    scoreContentSimilarity,
    selectConstellationNearbyUnwatched,
    getConstellationOriginChips,
    pickDefaultConstellationOrigin,
    mergeSimilarUnwatchedMovies,
    isMovieMissingColumnError,
    normalizeSearchText,
    matchesMovieSearchQuery,
    inferAwardsBonus,
    computeMatchScore,
    getDisplayTitle,
    normalizeProviderName,
    normalizeProviderList,
    formatVoteCountJa,
    getHiddenGemDecadeCutoffs,
    selectHiddenGems,
    selectMonthlyFlatrateTop5,
    MOVIE_DNA_TYPES,
    classifyMovieDnaType,
    computeMovieDnaProfile,
    filterRankingByDecade,
    NEUTRAL_TASTE_PROFILE,
    selectDefaultProfile,
    resolveActiveTasteProfile,
    groupWatchStatusByUser,
    isReadOnlyViewingOther,
    buildWatchStatusUpsertPayload,
    matchesFamilyWatchFilter,
    getOtherFamilyReactions,
    validateTasteProfileJson,
  };
});
