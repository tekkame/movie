"""
Core Cinema Archive - Phase 1 自動データ収集・Supabase同期バッチ

使い方:
  # 週次自動更新（直近2年のランキング再計算 ＋ 全収録作品の日本配信状況を最新化）
  python pipeline/fetch_and_sync.py --mode weekly

  # 初回バックフィル（1980年〜現在。OMDb無料枠1日1,000件に収めるため自動チェックポイント付き）
  python pipeline/fetch_and_sync.py --mode backfill --max-omdb-calls 900

  # 特定1年分のドライラン確認（Supabaseへ書き込まず標準出力で確認）
  python pipeline/fetch_and_sync.py --mode backfill --start-year 2025 --end-year 2025 --dry-run
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
from datetime import datetime, timedelta, timezone
import gzip
import io
import json
import math
import os
import sys
import time
from collections import defaultdict
from pathlib import Path
from typing import Any, Dict, Optional

import requests
from dotenv import load_dotenv

try:
    from scoring import (
        FAVORITE_DIRECTOR_CATEGORY,
        OSCAR_BEST_PICTURE_CATEGORY,
        OSCAR_BEST_PICTURE_IMDB_IDS,
        OSCAR_MIN_IMDB_RATING,
        compute_composite_score,
        is_eligible_oscar_best_picture,
        parse_awards_bonus,
        select_yearly_classic_top5,
        select_yearly_movies,
        select_yearly_top20,
        select_yearly_top25,
        target_count_for_year,
    )
except ImportError:
    from pipeline.scoring import (
        FAVORITE_DIRECTOR_CATEGORY,
        OSCAR_BEST_PICTURE_CATEGORY,
        OSCAR_BEST_PICTURE_IMDB_IDS,
        OSCAR_MIN_IMDB_RATING,
        compute_composite_score,
        is_eligible_oscar_best_picture,
        parse_awards_bonus,
        select_yearly_classic_top5,
        select_yearly_movies,
        select_yearly_top20,
        select_yearly_top25,
        target_count_for_year,
    )

try:
    from mood_tagger import generate_mood_tags
except ImportError:
    from pipeline.mood_tagger import generate_mood_tags

IMDB_BASICS_URL = "https://datasets.imdbws.com/title.basics.tsv.gz"
IMDB_RATINGS_URL = "https://datasets.imdbws.com/title.ratings.tsv.gz"
OMDB_API_URL = "https://www.omdbapi.com/"
TMDB_API_BASE = "https://api.themoviedb.org/3"
TMDB_IMG_BASE = "https://image.tmdb.org/t/p/w500"
TMDB_BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280"

DEFAULT_EXCLUDED_GENRES = {"Documentary", "Short", "Reality-TV", "Talk-Show", "News"}
EXCLUDED_GENRES_DEFAULT = DEFAULT_EXCLUDED_GENRES

# OMDb 無料枠到達時にも世界的傑作・重要ホラー/ジャンル代表が欠落しないよう補完する既知メタデータシード
KNOWN_OMDB_SEED_DATA: dict[str, dict[str, Any]] = {
    "tt31193180": {
        "metascore": 84,
        "rt_score": 97,
        "awards_text": "Critics Choice & Oscar Contender",
        "director": "Ryan Coogler",
        "country": "United States",
        "language": "English",
    },
    "tt26581740": {
        "metascore": 81,
        "rt_score": 94,
        "awards_text": "12 wins & 28 nominations",
        "director": "Zach Cregger",
        "country": "United States",
        "language": "English",
    },
    "tt1312221": {
        "metascore": 78,
        "rt_score": 86,
        "awards_text": "8 wins & 22 nominations",
        "director": "Guillermo del Toro",
        "country": "United States",
        "language": "English",
    },
    "tt17526714": {
        "metascore": 78,
        "rt_score": 89,
        "awards_text": "Won 1 Oscar. 45 wins & 110 nominations total",
        "director": "Coralie Fargeat",
        "country": "United Kingdom, France",
        "language": "English",
    },
    "tt5040012": {
        "metascore": 78,
        "rt_score": 85,
        "awards_text": "Nominated for 4 Oscars. 22 wins & 75 nominations total",
        "director": "Robert Eggers",
        "country": "United States",
        "language": "English",
    },
    "tt8999762": {
        "metascore": 90,
        "rt_score": 93,
        "awards_text": "Won 3 Oscars. 65 wins & 180 nominations total",
        "director": "Brady Corbet",
        "country": "United States, United Kingdom, Hungary",
        "language": "English",
    },
    "tt18412256": {
        "metascore": 64,
        "rt_score": 80,
        "awards_text": "4 wins & 18 nominations",
        "director": "Fede Alvarez",
        "country": "United Kingdom, United States",
        "language": "English",
    },
    "tt7160372": {
        "metascore": 92,
        "rt_score": 93,
        "awards_text": "Won 2 Oscars. 88 wins & 150 nominations total",
        "director": "Jonathan Glazer",
        "country": "United Kingdom, Poland, United States",
        "language": "German, Polish",
    },
    "tt1517268": {
        "metascore": 80,
        "rt_score": 88,
        "awards_text": "Won 1 Oscar. 120 wins & 350 nominations total",
        "director": "Greta Gerwig",
        "country": "United States, United Kingdom",
        "language": "English",
    },
    "tt10954984": {
        "metascore": 77,
        "rt_score": 83,
        "awards_text": "24 wins & 90 nominations",
        "director": "Jordan Peele",
        "country": "United States",
        "language": "English",
    },
    "tt9764362": {
        "metascore": 71,
        "rt_score": 88,
        "awards_text": "12 wins & 55 nominations",
        "director": "Mark Mylod",
        "country": "United States",
        "language": "English",
    },
    "tt11564570": {
        "metascore": 81,
        "rt_score": 91,
        "awards_text": "Nominated for 1 Oscar. 28 wins & 80 nominations total",
        "director": "Rian Johnson",
        "country": "United States",
        "language": "English",
    },
    "tt6857112": {
        "metascore": 81,
        "rt_score": 93,
        "awards_text": "75 wins & 120 nominations",
        "director": "Jordan Peele",
        "country": "United States",
        "language": "English",
    },
    "tt8772262": {
        "metascore": 72,
        "rt_score": 83,
        "awards_text": "25 wins & 70 nominations",
        "director": "Ari Aster",
        "country": "United States, Sweden",
        "language": "English, Swedish",
    },
    "tt5727208": {
        "metascore": 93,
        "rt_score": 91,
        "awards_text": "38 wins & 82 nominations",
        "director": "Benny Safdie, Josh Safdie",
        "country": "United States",
        "language": "English",
    },
    "tt7784604": {
        "metascore": 87,
        "rt_score": 90,
        "awards_text": "45 wins & 110 nominations",
        "director": "Ari Aster",
        "country": "United States",
        "language": "English",
    },
    "tt1396484": {
        "metascore": 69,
        "rt_score": 85,
        "awards_text": "12 wins & 44 nominations",
        "director": "Andy Muschietti",
        "country": "United States, Canada",
        "language": "English",
    },
    "tt5580390": {
        "metascore": 87,
        "rt_score": 92,
        "awards_text": "Won 4 Oscars. 138 wins & 350 nominations total",
        "director": "Guillermo del Toro",
        "country": "United States",
        "language": "English",
    },
    "tt4975722": {
        "metascore": 99,
        "rt_score": 98,
        "awards_text": "Won 3 Oscars. 220 wins & 300 nominations total",
        "director": "Barry Jenkins",
        "country": "United States",
        "language": "English",
    },
    "tt4972582": {
        "metascore": 63,
        "rt_score": 78,
        "awards_text": "10 wins & 24 nominations",
        "director": "M. Night Shyamalan",
        "country": "United States",
        "language": "English",
    },
    "tt1060277": {
        "metascore": 64,
        "rt_score": 78,
        "awards_text": "10 wins & 27 nominations",
        "director": "Matt Reeves",
        "country": "United States",
        "language": "English",
    },
}

DEFAULT_MANUAL_PICKS_PATH = Path(__file__).resolve().parent / "manual_picks.txt"
DEFAULT_COUNTRY_MAP_PATH = Path(__file__).resolve().parent.parent / "web" / "country_map.json"
DEFAULT_TASTE_PROFILE_PATH = Path(__file__).resolve().parent.parent / "web" / "taste_profile.json"


def load_manual_picks(filepath: str | Path | None = None) -> set[str]:
    """
    pipeline/manual_picks.txt から手動ピックアップ対象の IMDb ID (ttXXXXXXX) を読み込む。
    `#` 以降のコメント・空行を許容する。ファイル未存在時は空集合を返す。
    """
    path = Path(filepath) if filepath is not None else DEFAULT_MANUAL_PICKS_PATH
    if not path.exists():
        return set()
    picks: set[str] = set()
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.split("#", 1)[0].strip()
        if not line:
            continue
        token = line.split()[0].strip()
        if token.startswith("tt") and token[2:].isdigit():
            picks.add(token)
    return picks


def load_favorite_directors(filepath: str | Path | None = None) -> list[str]:
    """
    web/taste_profile.json から favorite_directors リストを読み込む。
    """
    path = Path(filepath) if filepath is not None else DEFAULT_TASTE_PROFILE_PATH
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        dirs = data.get("favorite_directors") or []
        return [str(d).strip() for d in dirs if str(d).strip()]
    except Exception:
        return []


def _extract_unknown_pgrst204_column(status_code: int, body_text: str) -> Optional[str]:
    """
    PostgREST が PGRST204 ("Could not find the '<col>' column of '<table>' in the schema cache")
    を返した際、その未知カラム名を抽出して返す。該当しなければ None。
    """
    import re

    if status_code not in (400, 404):
        return None
    if "PGRST204" not in body_text and "schema cache" not in body_text.lower():
        return None
    m = re.search(r"Could not find the '([^']+)' column", body_text)
    if m:
        return m.group(1)
    return None


def preserve_ai_enrichment(
    records: list[dict[str, Any]],
    existing_rows: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """
    movies テーブルへの UPSERT 前に既存の ai_summary / mood_tags を引き継ぎ、
    Phase 2 ローカルLLMで生成済みの解説やタグ、v7 AIカラム
    (ai_catchcopy / vibe_scores / similar_ids / map_x / map_y) が NULL で上書き消失しないようにする。
    - 既存行に ai_summary が設定済み (IS NOT NULL / 非空) の場合は、既存の ai_summary と
      既存の mood_tags（非空なら）を優先して保持し、自動タグで上書きしない。
    - ai_summary が未設定の場合は、新規レコード側の自動生成 mood_tags（空なら既存）を採用する。
    - ai_catchcopy / vibe_scores / similar_ids / map_x / map_y はフェッチ側で生成しないため、
      新規レコードに明示設定されていない限りペイロードから除外してDBの既存値を保持する。
    PostgREST のバルク UPSERT 要件 (PGRST102: All object keys must match) を満たすため、
    全レコードで必ず同一キー（ai_summary / mood_tags を含む）を揃える。
    """
    v7_preserved_cols = ("ai_catchcopy", "vibe_scores", "similar_ids", "map_x", "map_y")
    existing_map = {row["imdb_id"]: row for row in existing_rows if row.get("imdb_id")}
    merged_records: list[dict[str, Any]] = []
    for rec in records:
        item = dict(rec)
        for v7_col in v7_preserved_cols:
            if item.get(v7_col) is None:
                item.pop(v7_col, None)
        existing = existing_map.get(item["imdb_id"], {})
        existing_ai_summary = existing.get("ai_summary")
        existing_mood_tags = existing.get("mood_tags") or []
        has_llm_enrichment = bool(existing_ai_summary and str(existing_ai_summary).strip())

        if has_llm_enrichment:
            item["ai_summary"] = item.get("ai_summary") or existing_ai_summary
            item["mood_tags"] = existing_mood_tags if existing_mood_tags else (item.get("mood_tags") or [])
        else:
            item["ai_summary"] = item.get("ai_summary") or None
            item["mood_tags"] = item.get("mood_tags") or existing_mood_tags or []
        merged_records.append(item)

    if merged_records:
        all_keys = sorted({k for row in merged_records for k in row.keys()})
        merged_records = [{k: row.get(k) for k in all_keys} for row in merged_records]
    return merged_records


def normalize_supabase_url(url: str) -> str:
    """末尾のスラッシュや誤って付与された /rest/v1 サフィックスを取り除きベースURLを返す"""
    cleaned = (url or "").strip().rstrip("/")
    if cleaned.endswith("/rest/v1"):
        cleaned = cleaned[: -len("/rest/v1")].rstrip("/")
    return cleaned


def build_supabase_headers(api_key: str, extra: dict[str, str] | None = None) -> dict[str, str]:
    """従来JWTキーと新形式(sb_secret_ / sb_publishable_)の両方に対応するヘッダーを組み立てる"""
    headers: dict[str, str] = {
        "apikey": api_key,
        "Content-Type": "application/json",
    }
    if not api_key.startswith("sb_"):
        headers["Authorization"] = f"Bearer {api_key}"
    if extra:
        headers.update(extra)
    return headers


class SupabaseClient:
    """依存を最小限にするための軽量 Supabase REST クライアント"""

    def __init__(self, url: str, service_role_key: str) -> None:
        self.base_url = normalize_supabase_url(url) + "/rest/v1"
        self.session = requests.Session()
        self.headers = build_supabase_headers(
            service_role_key,
            extra={"Prefer": "resolution=merge-duplicates"},
        )

    def select_all(self, table: str, select: str = "*", page_size: int = 1000) -> list[dict[str, Any]]:
        rows: list[dict[str, Any]] = []
        offset = 0
        while True:
            headers = {
                **self.headers,
                "Range-Unit": "items",
                "Range": f"{offset}-{offset + page_size - 1}",
            }
            resp = self.session.get(
                f"{self.base_url}/{table}",
                params={"select": select},
                headers=headers,
                timeout=30,
            )
            resp.raise_for_status()
            batch = resp.json()
            rows.extend(batch)
            if len(batch) < page_size:
                break
            offset += page_size
        return rows

    def upsert(self, table: str, records: list[dict[str, Any]], chunk_size: int = 200) -> None:
        if not records:
            return
        omitted_cols: set[str] = set()
        for i in range(0, len(records), chunk_size):
            chunk = records[i : i + chunk_size]
            while True:
                payload = (
                    [{k: v for k, v in row.items() if k not in omitted_cols} for row in chunk]
                    if omitted_cols
                    else chunk
                )
                resp = self.session.post(
                    f"{self.base_url}/{table}",
                    headers=self.headers,
                    json=payload,
                    timeout=60,
                )
                if resp.ok:
                    break
                unknown_col = _extract_unknown_pgrst204_column(resp.status_code, resp.text)
                if unknown_col and unknown_col not in omitted_cols:
                    print(
                        f"  [WARN] {table} にカラム '{unknown_col}' が未追加のため除外してリトライします (schema.sql要適用)",
                        file=sys.stderr,
                    )
                    omitted_cols.add(unknown_col)
                    continue
                raise RuntimeError(
                    f"Supabase upsert failed ({table}, HTTP {resp.status_code}): {resp.text[:500]}"
                )

    def patch_by_imdb_id(
        self,
        table: str,
        imdb_id: str,
        fields: dict[str, Any],
        omitted_cols: set[str] | None = None,
    ) -> None:
        skip = omitted_cols if omitted_cols is not None else set()
        while True:
            payload = {k: v for k, v in fields.items() if k not in skip}
            if not payload:
                return
            resp = self.session.patch(
                f"{self.base_url}/{table}",
                params={"imdb_id": f"eq.{imdb_id}"},
                headers=self.headers,
                json=payload,
                timeout=20,
            )
            if resp.ok:
                return
            unknown_col = _extract_unknown_pgrst204_column(resp.status_code, resp.text)
            if unknown_col and unknown_col not in skip:
                print(
                    f"  [WARN] {table} PATCHでカラム '{unknown_col}' が未追加のため除外してリトライします",
                    file=sys.stderr,
                )
                skip.add(unknown_col)
                continue
            resp.raise_for_status()

    def delete_by_imdb_ids(self, table: str, imdb_ids: list[str], chunk_size: int = 100) -> None:
        if not imdb_ids:
            return
        for i in range(0, len(imdb_ids), chunk_size):
            chunk = imdb_ids[i : i + chunk_size]
            in_expr = f"({','.join(chunk)})"
            resp = self.session.delete(
                f"{self.base_url}/{table}",
                params={"imdb_id": f"in.{in_expr}"},
                headers=self.headers,
                timeout=30,
            )
            resp.raise_for_status()


def build_excluded_genres(include_animation: bool = True) -> set[str]:
    excluded = set(DEFAULT_EXCLUDED_GENRES)
    if not include_animation:
        excluded.add("Animation")
    return excluded


GENRE_RESCUE_SET = {"Horror", "Sci-Fi", "Thriller", "Action", "Comedy"}


def _fetch_tmdb_discover_imdb_ids(
    year: int,
    tmdb_api_key: str,
    headers: dict[str, str],
    use_bearer: bool,
    extra_params: dict[str, Any],
    limit: int,
) -> set[str]:
    """指定条件で TMDB /discover/movie を叩き、上位 limit 件の IMDb ID 集合を返す。"""
    params: dict[str, Any] = {
        "with_original_language": "ja",
        "primary_release_year": year,
        "page": 1,
        **extra_params,
    }
    if not use_bearer:
        params["api_key"] = tmdb_api_key

    ids: set[str] = set()
    try:
        resp = requests.get(
            f"{TMDB_API_BASE}/discover/movie",
            headers=headers,
            params=params,
            timeout=20,
        )
        resp.raise_for_status()
        movies = (resp.json().get("results") or [])[:limit]
        for m in movies:
            tid = m.get("id")
            if not tid:
                continue
            ext_params = {} if use_bearer else {"api_key": tmdb_api_key}
            try:
                ext_resp = requests.get(
                    f"{TMDB_API_BASE}/movie/{tid}/external_ids",
                    headers=headers,
                    params=ext_params,
                    timeout=15,
                )
                ext_resp.raise_for_status()
                imdb_id = ext_resp.json().get("imdb_id")
                if imdb_id and str(imdb_id).startswith("tt"):
                    ids.add(str(imdb_id))
            except Exception:
                continue
            time.sleep(0.02)
        time.sleep(0.02)
    except Exception as exc:
        print(f"  [WARN] TMDB日本映画Discover取得スキップ ({year}年): {exc}", file=sys.stderr)
    return ids


def fetch_tmdb_japanese_candidates_by_year(
    start_year: int,
    end_year: int,
    tmdb_api_key: str,
    live_top_n_per_year: int = 6,
    anime_top_n_per_year: int = 5,
    top_n_per_year: int | None = None,
) -> dict[int, set[str]] | tuple[dict[int, set[str]], dict[int, set[str]]]:
    """
    TMDB Discover API で各年の日本映画候補を「邦画実写」と「日本アニメ」の2系統に分けて取得し、
    external_ids から imdb_id を引いて ({year: live_ids}, {year: anime_ids}) のタプルで返す。
      - 邦画実写: without_genres=16 で vote_count.desc 上位6本 ＋ vote_average.desc&vote_count.gte=40 上位6本
      - 日本アニメ: with_genres=16 で vote_count.desc 上位5本
    """
    if not tmdb_api_key:
        return ({}, {})
    if top_n_per_year is not None:
        live_top_n_per_year = top_n_per_year

    headers = {"accept": "application/json"}
    use_bearer = tmdb_api_key.startswith("eyJ")
    if use_bearer:
        headers["Authorization"] = f"Bearer {tmdb_api_key}"

    live_result: dict[int, set[str]] = defaultdict(set)
    anime_result: dict[int, set[str]] = defaultdict(set)
    for year in range(start_year, end_year + 1):
        live_votes_ids = _fetch_tmdb_discover_imdb_ids(
            year=year,
            tmdb_api_key=tmdb_api_key,
            headers=headers,
            use_bearer=use_bearer,
            extra_params={"without_genres": 16, "sort_by": "vote_count.desc"},
            limit=live_top_n_per_year,
        )
        live_rating_ids = _fetch_tmdb_discover_imdb_ids(
            year=year,
            tmdb_api_key=tmdb_api_key,
            headers=headers,
            use_bearer=use_bearer,
            extra_params={
                "without_genres": 16,
                "sort_by": "vote_average.desc",
                "vote_count.gte": 40,
            },
            limit=live_top_n_per_year,
        )
        merged_live = live_votes_ids | live_rating_ids
        if merged_live:
            live_result[year].update(merged_live)

        anime_ids = _fetch_tmdb_discover_imdb_ids(
            year=year,
            tmdb_api_key=tmdb_api_key,
            headers=headers,
            use_bearer=use_bearer,
            extra_params={"with_genres": 16, "sort_by": "vote_count.desc"},
            limit=anime_top_n_per_year,
        )
        if anime_ids:
            anime_result[year].update(anime_ids)

    return (dict(live_result), dict(anime_result))


def _unpack_jp_discover_maps(
    jp_discover_by_year: dict[int, set[str]] | tuple[dict[int, set[str]], dict[int, set[str]]] | None,
) -> tuple[dict[int, set[str]], dict[int, set[str]]]:
    """
    後方互換: 単一の {year: set} が渡された場合は live_map とみなし、
    (live_map, anime_map) タプルの場合はそのまま展開して返す。
    """
    if jp_discover_by_year is None:
        return {}, {}
    if isinstance(jp_discover_by_year, tuple) and len(jp_discover_by_year) == 2:
        live_map, anime_map = jp_discover_by_year
        return (live_map or {}, anime_map or {})
    if isinstance(jp_discover_by_year, dict):
        return (jp_discover_by_year, {})
    return {}, {}


def fetch_tmdb_favorite_director_imdb_ids(
    favorite_directors: list[str],
    tmdb_api_key: str,
    start_year: int = 1950,
    end_year: int | None = None,
) -> dict[str, list[str]]:
    """
    TMDB /search/person + /person/{id}/movie_credits (job == 'Director') を使って、
    各推し監督の長編映画候補（start_year〜end_year）の IMDb ID リストを探索する。
    返り値: {director_name: [imdb_id, ...]}
    """
    if not tmdb_api_key or not favorite_directors:
        return {}

    ref_end_year = end_year if end_year is not None else dt.date.today().year
    headers = {"accept": "application/json"}
    use_bearer = tmdb_api_key.startswith("eyJ")
    if use_bearer:
        headers["Authorization"] = f"Bearer {tmdb_api_key}"

    result: dict[str, list[str]] = {}
    sess = requests.Session()
    for director_name in favorite_directors:
        clean_name = str(director_name).strip()
        if not clean_name:
            continue
        try:
            search_params: dict[str, Any] = {"query": clean_name, "language": "en-US", "page": 1}
            if not use_bearer:
                search_params["api_key"] = tmdb_api_key
            s_resp = sess.get(
                f"{TMDB_API_BASE}/search/person",
                headers=headers,
                params=search_params,
                timeout=15,
            )
            s_resp.raise_for_status()
            people = s_resp.json().get("results") or []
            if not people:
                continue
            # 監督(Directing)または名前完全一致を優先
            best_person = next(
                (p for p in people if str(p.get("name") or "").strip().lower() == clean_name.lower() and p.get("known_for_department") == "Directing"),
                None,
            ) or next(
                (p for p in people if p.get("known_for_department") == "Directing"),
                people[0],
            )
            person_id = best_person.get("id")
            if not person_id:
                continue

            c_params = {} if use_bearer else {"api_key": tmdb_api_key}
            c_resp = sess.get(
                f"{TMDB_API_BASE}/person/{person_id}/movie_credits",
                headers=headers,
                params=c_params,
                timeout=15,
            )
            c_resp.raise_for_status()
            crew = c_resp.json().get("crew") or []
            directed = [
                c
                for c in crew
                if c.get("job") == "Director" and c.get("id")
            ]
            # 人気順・投票数順でソートし、短編/未公開を除きつつ代表作を優先探索（最大25本までexternal_ids照会）
            directed.sort(
                key=lambda c: (float(c.get("vote_count") or 0), float(c.get("popularity") or 0)),
                reverse=True,
            )
            imdb_ids: list[str] = []
            seen_ids: set[str] = set()
            for credit in directed:
                rel_date = str(credit.get("release_date") or "")
                if len(rel_date) >= 4 and rel_date[:4].isdigit():
                    yr = int(rel_date[:4])
                    if yr < start_year or yr > ref_end_year:
                        continue
                tid = credit["id"]
                ext_params = {} if use_bearer else {"api_key": tmdb_api_key}
                try:
                    ext_resp = sess.get(
                        f"{TMDB_API_BASE}/movie/{tid}/external_ids",
                        headers=headers,
                        params=ext_params,
                        timeout=15,
                    )
                    ext_resp.raise_for_status()
                    iid = ext_resp.json().get("imdb_id")
                    if iid and str(iid).startswith("tt") and iid not in seen_ids:
                        imdb_ids.append(str(iid))
                        seen_ids.add(str(iid))
                except Exception:
                    continue
                if len(imdb_ids) >= 25:
                    break
                time.sleep(0.015)
            if imdb_ids:
                result[clean_name] = imdb_ids
            time.sleep(0.02)
        except Exception as exc:
            print(f"  [WARN] 推し監督探索スキップ ({clean_name}): {exc}", file=sys.stderr)

    return result


def select_year_candidates_multibucket(
    items: list[dict[str, Any]],
    year: int,
    candidates_per_year: int = 60,
    current_year: int | None = None,
    manual_picks: set[str] | None = None,
    jp_discover_ids: set[str] | None = None,
    jp_live_discover_ids: set[str] | None = None,
    jp_anime_discover_ids: set[str] | None = None,
) -> list[dict[str, Any]]:
    """
    1年分の候補を以下の構造で抽出し、人気カルト作・邦画実写・日本アニメ・ジャンル傑作の取りこぼしを防ぐ:
      - 1950〜1979年のクラシック年代は OMDb API 枠節約のため各年15本程度（上位8 + カルト4 + 邦画/非英語3）に絞る
      - 枠0（manual_picks.txt 無条件収録枠）: manual_picks に含まれる作品は投票数・スコア不問で無条件収録
      - 枠3a（邦画実写Discover候補）: jp_live_discover_ids に含まれ Animation でない作品
        （投票数 >= 1,500、直近2年は >= 1,000）を候補プールに必ず合流。
      - 枠3b（日本アニメDiscover候補）: jp_anime_discover_ids に含まれる作品
        （投票数 >= 5,000、直近2年は >= 2,000）を候補プールに必ず合流。
      - 枠1（IMDb高評価・話題作枠: 上位35本）: 高評価・話題性（信頼度加重スコア）順で上位35本を選出
      - 枠2（ジャンル別人気作枠: 上位15本）: 枠1に入らなかった候補のうち、
        Horror/Sci-Fi/Thriller/Action/Comedy のいずれかを含み、
        投票数 50,000票以上（直近2年は max(15000, min_votes * 3) 以上）・IMDb 6.8以上
        （25万票以上の超大作カルトは6.5以上）の作品を投票数・人気順で上位15本選出。
      - 枠4（人気カルト候補: imdb_votes >= 80,000 かつ imdb_rating >= 7.0）: 未選出の中から
        人気・評価上位枠が候補プールから漏れないように合流。
    """
    is_classic_era = 1950 <= int(year) <= 1979
    effective_cap = min(candidates_per_year, 15) if is_classic_era else candidates_per_year

    manual_set = manual_picks or set()
    jp_live_set = set(jp_live_discover_ids or set()) | set(jp_discover_ids or set())
    jp_anime_set = set(jp_anime_discover_ids or set())
    ref_year = current_year if current_year is not None else dt.date.today().year
    min_votes = 3000 if year >= ref_year - 1 else (5000 if is_classic_era else 10000)
    genre_pop_min_votes = max(15000, min_votes * 3) if year >= ref_year - 1 else 50000
    jp_live_min_votes = 1000 if year >= ref_year - 1 else 1500
    jp_anime_min_votes = 2000 if year >= ref_year - 1 else 5000

    selected: list[dict[str, Any]] = []
    seen: set[str] = set()

    # 枠0: manual_picks.txt 指定作品を無条件で優先収録
    for x in items:
        if x["imdb_id"] in manual_set and x["imdb_id"] not in seen:
            entry = dict(x)
            entry["is_manual_pick"] = True
            selected.append(entry)
            seen.add(entry["imdb_id"])

    if len(items) <= effective_cap:
        rest = sorted(
            [x for x in items if x["imdb_id"] not in seen],
            key=lambda x: (float(x["imdb_rating"]), int(x["imdb_votes"])),
            reverse=True,
        )
        for x in rest:
            entry = dict(x)
            if (entry["imdb_id"] in jp_live_set or entry["imdb_id"] in jp_anime_set) and not entry.get("original_language"):
                entry["original_language"] = "ja"
            selected.append(entry)
        return selected

    if is_classic_era:
        # 1950〜1979年クラシック用コンパクト候補（各年最大15本程度）:
        # 1) 邦画Discover候補（上位3本）
        jp_classic = [
            x
            for x in items
            if (x["imdb_id"] in jp_live_set or x["imdb_id"] in jp_anime_set)
            and x["imdb_id"] not in seen
            and int(x.get("imdb_votes") or 0) >= 1500
        ]
        jp_classic.sort(key=lambda x: (float(x["imdb_rating"]), int(x["imdb_votes"])), reverse=True)
        for x in jp_classic[:3]:
            entry = dict(x)
            if not entry.get("original_language"):
                entry["original_language"] = "ja"
            selected.append(entry)
            seen.add(entry["imdb_id"])

        # 2) 高評価・信頼度加重スコア順（上位8本）
        classic_top = [x for x in items if x["imdb_id"] not in seen and int(x.get("imdb_votes") or 0) >= 5000]
        classic_top.sort(
            key=lambda x: (
                float(x["imdb_rating"]) * min(1.0, 0.85 + 0.03 * math.log10(max(int(x["imdb_votes"]), 1))),
                float(x["imdb_rating"]) + 0.35 * math.log10(max(int(x["imdb_votes"]), 1)),
                int(x["imdb_votes"]),
            ),
            reverse=True,
        )
        for x in classic_top[:8]:
            selected.append(x)
            seen.add(x["imdb_id"])

        # 3) 人気カルト枠候補（投票数上位4本）
        classic_cult = [
            x
            for x in items
            if x["imdb_id"] not in seen
            and int(x.get("imdb_votes") or 0) >= 15000
            and float(x.get("imdb_rating") or 0.0) >= 7.0
        ]
        classic_cult.sort(
            key=lambda x: (
                float(x["imdb_rating"]) * 10.0 + min(15.0, math.log10(max(int(x["imdb_votes"]), 1)) * 3.0),
                int(x["imdb_votes"]),
            ),
            reverse=True,
        )
        for x in classic_cult[:4]:
            selected.append(x)
            seen.add(x["imdb_id"])

        if len(selected) < effective_cap:
            for x in classic_top:
                if len(selected) >= effective_cap:
                    break
                if x["imdb_id"] not in seen:
                    selected.append(x)
                    seen.add(x["imdb_id"])
        return selected[:effective_cap]

    # 枠3a: TMDB Discoverで確保した邦画実写候補（1,500票以上 / 直近2年は1,000票以上）
    jp_live_candidates = [
        x
        for x in items
        if x["imdb_id"] in jp_live_set
        and x["imdb_id"] not in seen
        and not any(str(g).strip().lower() == "animation" for g in (x.get("genres") or []))
        and int(x.get("imdb_votes") or 0) >= jp_live_min_votes
    ]
    jp_live_candidates.sort(
        key=lambda x: (float(x["imdb_rating"]), int(x["imdb_votes"])),
        reverse=True,
    )
    for x in jp_live_candidates:
        if x["imdb_id"] not in seen:
            entry = dict(x)
            if not entry.get("original_language"):
                entry["original_language"] = "ja"
            selected.append(entry)
            seen.add(entry["imdb_id"])

    # 枠3b: TMDB Discoverで確保した日本アニメ候補（5,000票以上 / 直近2年は2,000票以上）
    jp_anime_candidates = [
        x
        for x in items
        if (x["imdb_id"] in jp_anime_set or (x["imdb_id"] in jp_live_set and any(str(g).strip().lower() == "animation" for g in (x.get("genres") or []))))
        and x["imdb_id"] not in seen
        and int(x.get("imdb_votes") or 0) >= jp_anime_min_votes
    ]
    jp_anime_candidates.sort(
        key=lambda x: (float(x["imdb_rating"]), int(x["imdb_votes"])),
        reverse=True,
    )
    for x in jp_anime_candidates:
        if x["imdb_id"] not in seen:
            entry = dict(x)
            if not entry.get("original_language"):
                entry["original_language"] = "ja"
            selected.append(entry)
            seen.add(entry["imdb_id"])

    # 枠1: 高評価・話題性加重スコア順（投票数信頼度を加味）で上位35本
    slot1_limit = 35
    remaining_for_slot1 = [x for x in items if x["imdb_id"] not in seen]
    remaining_for_slot1.sort(
        key=lambda x: (
            float(x["imdb_rating"]) * min(1.0, 0.85 + 0.03 * math.log10(max(int(x["imdb_votes"]), 1))),
            float(x["imdb_rating"]) + 0.35 * math.log10(max(int(x["imdb_votes"]), 1)),
            int(x["imdb_votes"]),
        ),
        reverse=True,
    )
    slot1_picked = 0
    for x in remaining_for_slot1:
        if slot1_picked >= slot1_limit:
            break
        selected.append(x)
        seen.add(x["imdb_id"])
        slot1_picked += 1

    # 枠2: ジャンル別人気作枠（上位15本）
    # Horror / Sci-Fi / Thriller / Action / Comedy を含み、投票数 >= genre_pop_min_votes かつ IMDb >= 6.8
    # （25万票以上の大ヒットカルトは 6.5 以上を救済対象）
    slot2_quota = 15
    bucket_genre = [
        x
        for x in items
        if x["imdb_id"] not in seen
        and int(x["imdb_votes"]) >= genre_pop_min_votes
        and float(x["imdb_rating"]) >= (6.5 if int(x["imdb_votes"]) >= 250000 else 6.8)
        and any(g in GENRE_RESCUE_SET for g in (x.get("genres") or []))
    ]
    bucket_genre.sort(
        key=lambda x: (
            int(x["imdb_votes"]),
            float(x["imdb_rating"]),
        ),
        reverse=True,
    )
    for x in bucket_genre[:slot2_quota]:
        selected.append(x)
        seen.add(x["imdb_id"])

    # 枠4: 人気カルト候補の確保（imdb_votes >= 80,000 かつ imdb_rating >= 7.0）
    # 従来の一次候補から漏れた人気作・カルト名作を取りこぼさない
    cult_rescue = [
        x
        for x in items
        if x["imdb_id"] not in seen
        and int(x.get("imdb_votes") or 0) >= 80000
        and float(x.get("imdb_rating") or 0.0) >= 7.0
    ]
    cult_rescue.sort(
        key=lambda x: (
            float(x["imdb_rating"]) * 10.0 + min(15.0, math.log10(max(int(x["imdb_votes"]), 1)) * 3.0),
            int(x["imdb_votes"]),
        ),
        reverse=True,
    )
    for x in cult_rescue[:10]:
        selected.append(x)
        seen.add(x["imdb_id"])

    # まだ effective_cap 未満なら枠1の次点で埋める
    if len(selected) < effective_cap:
        for x in remaining_for_slot1:
            if len(selected) >= effective_cap:
                break
            if x["imdb_id"] in seen:
                continue
            selected.append(x)
            seen.add(x["imdb_id"])

    return selected


def download_imdb_candidates(
    start_year: int,
    end_year: int,
    candidates_per_year: int = 60,
    include_animation: bool = True,
    manual_picks: set[str] | None = None,
    tmdb_api_key: str | None = None,
    jp_discover_by_year: dict[int, set[str]] | tuple[dict[int, set[str]], dict[int, set[str]]] | None = None,
    extra_imdb_ids: set[str] | None = None,
    return_extra_catalog: bool = False,
) -> dict[int, list[dict[str, Any]]] | tuple[dict[int, list[dict[str, Any]]], dict[str, dict[str, Any]]]:
    """
    IMDb非商用TSVデータセットをストリーミング読み込みし、
    各年ごとの一次候補をマルチバケット（枠0 manual_picks ＋ 邦画実写/日本アニメDiscover ＋
    枠1 上位35本 ＋ 枠2 ジャンル人気作15本 ＋ 人気カルト枠）で抽出する。
    1950〜1979年は一次候補を各年15本程度（IMDb投票数 5,000票以上、日本映画 1,500票以上）に絞る。
    extra_imdb_ids（オスカー作品賞・推し監督作品等）が指定された場合は、そのメタデータも
    extra_catalog ({imdb_id: entry}) に収集して返す（return_extra_catalog=True 時）。
    """
    current_year = dt.date.today().year
    manual_set = manual_picks if manual_picks is not None else load_manual_picks()
    extra_set = set(extra_imdb_ids or set()) | set(OSCAR_BEST_PICTURE_IMDB_IDS.keys())
    if jp_discover_by_year is None and tmdb_api_key:
        print("[1/4] TMDB Discover で各年の日本映画（実写・アニメ2系統）上位候補を取得中...", flush=True)
        jp_discover_by_year = fetch_tmdb_japanese_candidates_by_year(
            start_year=start_year,
            end_year=end_year,
            tmdb_api_key=tmdb_api_key,
            live_top_n_per_year=6,
            anime_top_n_per_year=5,
        )
        live_map, anime_map = _unpack_jp_discover_maps(jp_discover_by_year)
        live_total = sum(len(v) for v in live_map.values())
        anime_total = sum(len(v) for v in anime_map.values())
        print(
            f"  -> 日本映画Discover確保: 邦画実写={live_total:,}本 / 日本アニメ={anime_total:,}本",
            flush=True,
        )
    else:
        live_map, anime_map = _unpack_jp_discover_maps(jp_discover_by_year)
    all_live_ids = {iid for ids in live_map.values() for iid in ids}
    all_anime_ids = {iid for ids in anime_map.values() for iid in ids}

    print("[1/4] IMDb ratings データセットを取得中...", flush=True)
    ratings_map: dict[str, tuple[float, int]] = {}
    with requests.get(IMDB_RATINGS_URL, stream=True, timeout=120) as resp:
        resp.raise_for_status()
        with gzip.GzipFile(fileobj=resp.raw) as gz:
            reader = csv.DictReader(io.TextIOWrapper(gz, encoding="utf-8"), delimiter="\t")
            for row in reader:
                tconst = row["tconst"]
                votes = int(row["numVotes"])
                if votes < 1000 and tconst not in manual_set and tconst not in extra_set:
                    continue
                ratings_map[tconst] = (float(row["averageRating"]), votes)

    print(f"  -> 投票数1,000以上（＋手動・特別枠）の作品: {len(ratings_map):,}件", flush=True)
    print("[1/4] IMDb basics データセットから対象年代の長編映画を抽出中...", flush=True)

    excluded_genres = build_excluded_genres(include_animation=include_animation)

    by_year: dict[int, list[dict[str, Any]]] = defaultdict(list)
    extra_catalog: dict[str, dict[str, Any]] = {}
    with requests.get(IMDB_BASICS_URL, stream=True, timeout=180) as resp:
        resp.raise_for_status()
        with gzip.GzipFile(fileobj=resp.raw) as gz:
            reader = csv.DictReader(io.TextIOWrapper(gz, encoding="utf-8"), delimiter="\t")
            for row in reader:
                tconst = row["tconst"]
                is_manual = tconst in manual_set
                is_extra = tconst in extra_set
                is_jp_live_discover = tconst in all_live_ids or tconst in live_map.get(
                    int(row["startYear"]) if row["startYear"].isdigit() else -1,
                    set(),
                )
                is_jp_anime_discover = tconst in all_anime_ids or tconst in anime_map.get(
                    int(row["startYear"]) if row["startYear"].isdigit() else -1,
                    set(),
                )
                if row["titleType"] != "movie" or (row["isAdult"] != "0" and not is_manual):
                    continue
                if tconst not in ratings_map and not is_manual and not is_extra:
                    continue
                year_str = row["startYear"]
                if not year_str.isdigit():
                    continue
                year = int(year_str)

                raw_genres = row["genres"]
                genres = [] if raw_genres == "\\N" else [g.strip() for g in raw_genres.split(",")]
                rating, votes = ratings_map.get(tconst, (7.0, 0))
                runtime_str = row["runtimeMinutes"]
                runtime = int(runtime_str) if runtime_str.isdigit() else None

                # オスカー作品賞・推し監督候補のメタデータは年代範囲外(1950..current)も含めて保持
                if is_extra and 1950 <= year <= current_year:
                    if not (any(g in excluded_genres for g in genres) and not is_manual):
                        if runtime is None or runtime >= 60 or is_manual:
                            extra_entry: dict[str, Any] = {
                                "imdb_id": tconst,
                                "release_year": year,
                                "title_en": row["primaryTitle"],
                                "original_title": row["originalTitle"],
                                "runtime_minutes": runtime,
                                "genres": genres,
                                "imdb_rating": rating,
                                "imdb_votes": votes,
                            }
                            if is_jp_live_discover or is_jp_anime_discover:
                                extra_entry["original_language"] = "ja"
                            extra_catalog[tconst] = extra_entry

                if year < start_year or year > end_year:
                    continue

                if not is_manual and any(g in excluded_genres for g in genres):
                    continue

                is_anim = any(g.lower() == "animation" for g in genres)
                # 1950〜1979年は 5,000票以上（日本映画は 1,500票以上）
                # 1980〜現在は 10,000票以上（直近2年は 3,000票以上 / 邦画実写 1,500票 / 日本アニメ 5,000票）
                is_classic_era = 1950 <= year <= 1979
                if is_jp_live_discover and not is_anim:
                    min_votes = 1000 if year >= current_year - 1 else 1500
                elif is_jp_anime_discover or (is_jp_live_discover and is_anim):
                    if is_classic_era:
                        min_votes = 1500
                    else:
                        min_votes = 2000 if year >= current_year - 1 else 5000
                elif is_classic_era:
                    min_votes = 5000
                else:
                    min_votes = 3000 if year >= current_year - 1 else 10000
                if votes < min_votes and not is_manual:
                    continue

                if runtime is not None and runtime < 60 and not is_manual:
                    continue

                entry: dict[str, Any] = {
                    "imdb_id": tconst,
                    "release_year": year,
                    "title_en": row["primaryTitle"],
                    "original_title": row["originalTitle"],
                    "runtime_minutes": runtime,
                    "genres": genres,
                    "imdb_rating": rating,
                    "imdb_votes": votes,
                }
                if is_manual:
                    entry["is_manual_pick"] = True
                if is_jp_live_discover or is_jp_anime_discover:
                    entry["original_language"] = "ja"
                by_year[year].append(entry)

    pruned: dict[int, list[dict[str, Any]]] = {}
    for year in range(start_year, end_year + 1):
        items = by_year.get(year, [])
        pruned[year] = select_year_candidates_multibucket(
            items,
            year=year,
            candidates_per_year=candidates_per_year,
            current_year=current_year,
            manual_picks=manual_set,
            jp_live_discover_ids=live_map.get(year),
            jp_anime_discover_ids=anime_map.get(year),
        )

    total = sum(len(v) for v in pruned.values())
    print(f"  -> 一次候補抽出完了: {len(pruned)}年分 / 計 {total:,}本", flush=True)
    if return_extra_catalog:
        return pruned, extra_catalog
    return pruned


def _parse_int_or_none(val: str | None) -> int | None:
    if not val or val.strip().upper() == "N/A":
        return None
    digits = "".join(ch for ch in val if ch.isdigit())
    return int(digits) if digits else None


def fetch_omdb_detail(
    imdb_id: str,
    omdb_api_key: str,
    session: requests.Session | None = None,
) -> dict[str, Any] | None:
    requester = session if session is not None else requests
    resp = requester.get(
        OMDB_API_URL,
        params={"i": imdb_id, "apikey": omdb_api_key},
        timeout=20,
    )
    if resp.status_code == 401:
        raise RuntimeError("OMDb APIキーが無効、または本日の無料枠（1,000件）に到達しました。")
    resp.raise_for_status()
    data = resp.json()
    if data.get("Response") != "True":
        error_msg = str(data.get("Error") or "")
        if "limit" in error_msg.lower():
            raise RuntimeError(f"OMDb APIのレート制限に到達しました: {error_msg}")
        # 作品未登録などの正常な「該当なし」レスポンスも空キャッシュとして保存し、次回以降のAPI消費を防ぐ
        return {
            "imdb_id": imdb_id,
            "metascore": None,
            "rt_score": None,
            "awards_text": "",
            "director": "",
            "country": "",
            "language": "",
            "fetched_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        }

    rt_score = None
    for r in data.get("Ratings") or []:
        if r.get("Source") == "Rotten Tomatoes":
            rt_score = _parse_int_or_none(r.get("Value"))
            break

    return {
        "imdb_id": imdb_id,
        "metascore": _parse_int_or_none(data.get("Metascore")),
        "rt_score": rt_score,
        "awards_text": None if data.get("Awards") == "N/A" else data.get("Awards"),
        "director": None if data.get("Director") == "N/A" else data.get("Director"),
        "country": None if data.get("Country") == "N/A" else data.get("Country"),
        "language": None if data.get("Language") == "N/A" else data.get("Language"),
        "fetched_at": dt.datetime.now(dt.timezone.utc).isoformat(),
    }


def fetch_tmdb_jp_metadata(
    imdb_id: str,
    tmdb_api_key: str,
    session: requests.Session | None = None,
) -> dict[str, Any]:
    requester = session if session is not None else requests
    headers = {"accept": "application/json"}
    params: dict[str, Any] = {"external_source": "imdb_id", "language": "ja-JP"}
    if tmdb_api_key.startswith("eyJ"):
        headers["Authorization"] = f"Bearer {tmdb_api_key}"
    else:
        params["api_key"] = tmdb_api_key

    find_resp = requester.get(
        f"{TMDB_API_BASE}/find/{imdb_id}",
        headers=headers,
        params=params,
        timeout=20,
    )
    find_resp.raise_for_status()
    movie_results = find_resp.json().get("movie_results") or []
    if not movie_results:
        return {}

    m = movie_results[0]
    tmdb_id = m["id"]

    # 日本の配信サービス情報（JustWatch連携）を取得
    prov_params = {} if tmdb_api_key.startswith("eyJ") else {"api_key": tmdb_api_key}
    prov_resp = requester.get(
        f"{TMDB_API_BASE}/movie/{tmdb_id}/watch/providers",
        headers=headers,
        params=prov_params,
        timeout=20,
    )
    prov_resp.raise_for_status()
    jp = (prov_resp.json().get("results") or {}).get("JP") or {}

    def _extract_names(key: str) -> list[str]:
        return [p["provider_name"] for p in (jp.get(key) or []) if p.get("provider_name")]

    return {
        "tmdb_id": tmdb_id,
        "title_ja": m.get("title") or m.get("original_title"),
        "original_language": m.get("original_language"),
        "overview_ja": m.get("overview") or None,
        "poster_url": f"{TMDB_IMG_BASE}{m['poster_path']}" if m.get("poster_path") else None,
        "backdrop_url": f"{TMDB_BACKDROP_BASE}{m['backdrop_path']}" if m.get("backdrop_path") else None,
        "jp_providers": {
            "flatrate": _extract_names("flatrate"),
            "rent": _extract_names("rent"),
            "buy": _extract_names("buy"),
            "link": jp.get("link"),
        },
    }


def compute_newly_flatrate_update(
    prev_providers: Optional[Dict[str, Any]],
    new_providers: Dict[str, Any],
    prev_newly_providers: Optional[list[str]],
    prev_newly_at: Optional[str],
    now_dt: Optional[datetime] = None,
    retention_days: int = 14,
) -> tuple[list[str], Optional[str]]:
    """
    前回の jp_providers と今回の jp_providers を比較し、新しく見放題 (flatrate) に追加された
    サービスを検知して最大 retention_days 日間保持する純粋関数。
      - prev_providers が None の場合（初回登録等）は差分なし（既存値を維持するか空）とする。
      - 新規追加があれば、14日以内の既存新着リスト（現在も flatrate に含まれるもの）とマージし、
        newly_flatrate_at を現在時刻（ISO文字列）に更新する。
      - 新規追加がない場合、prev_newly_at が14日未満なら現在も flatrate に残っているサービスを保持。
        14日以上経過、または現在 flatrate から全て消えた場合は ([], None) にクリアする。
    """
    ref_now = now_dt if now_dt is not None else datetime.now(timezone.utc)
    if ref_now.tzinfo is None:
        ref_now = ref_now.replace(tzinfo=timezone.utc)
    else:
        ref_now = ref_now.astimezone(timezone.utc)

    new_flatrate = [str(p).strip() for p in ((new_providers or {}).get("flatrate") or []) if str(p).strip()]
    new_flatrate_set = set(new_flatrate)

    prev_newly_list = [str(p).strip() for p in (prev_newly_providers or []) if str(p).strip()]
    prev_newly_dt = _parse_iso_datetime_utc(prev_newly_at)
    within_retention = prev_newly_dt is not None and (ref_now - prev_newly_dt) < timedelta(days=retention_days)

    if prev_providers is None:
        if within_retention:
            kept = [p for p in prev_newly_list if p in new_flatrate_set]
            if kept:
                return kept, prev_newly_at
        return [], None

    prev_flatrate = [str(p).strip() for p in (prev_providers.get("flatrate") or []) if str(p).strip()]
    prev_flatrate_set = set(prev_flatrate)
    added = [p for p in new_flatrate if p not in prev_flatrate_set]

    if added:
        merged: list[str] = []
        seen_p: set[str] = set()
        if within_retention:
            for p in prev_newly_list:
                if p in new_flatrate_set and p not in seen_p:
                    merged.append(p)
                    seen_p.add(p)
        for p in added:
            if p not in seen_p:
                merged.append(p)
                seen_p.add(p)
        return merged, ref_now.isoformat()

    if within_retention:
        kept = [p for p in prev_newly_list if p in new_flatrate_set]
        if kept:
            return kept, prev_newly_at

    return [], None


def refresh_all_jp_providers(sb: SupabaseClient, tmdb_api_key: str) -> None:
    """Supabaseに収録済みの全映画の日本配信状況（JP Watch Providers）と新着見放題を最新化する"""
    from concurrent.futures import ThreadPoolExecutor, as_completed

    print("[4/4] 収録済み全作品の日本配信状況を最新化中...", flush=True)
    try:
        existing = sb.select_all(
            "movies",
            select="imdb_id,tmdb_id,jp_providers,newly_flatrate_providers,newly_flatrate_at",
        )
    except Exception:
        existing = sb.select_all("movies", select="imdb_id,tmdb_id,jp_providers")

    headers = {"accept": "application/json"}
    prov_params = {}
    if tmdb_api_key.startswith("eyJ"):
        headers["Authorization"] = f"Bearer {tmdb_api_key}"
    else:
        prov_params["api_key"] = tmdb_api_key

    now_dt = dt.datetime.now(dt.timezone.utc)
    now_iso = now_dt.isoformat()
    import threading
    thread_local = threading.local()

    def _get_session() -> requests.Session:
        s = getattr(thread_local, "session", None)
        if s is None:
            s = requests.Session()
            thread_local.session = s
        return s

    def _fetch_one(row: dict[str, Any]) -> dict[str, Any] | None:
        tmdb_id = row.get("tmdb_id")
        if not tmdb_id:
            return None
        try:
            resp = _get_session().get(
                f"{TMDB_API_BASE}/movie/{tmdb_id}/watch/providers",
                headers=headers,
                params=prov_params,
                timeout=20,
            )
            resp.raise_for_status()
            jp = (resp.json().get("results") or {}).get("JP") or {}
            new_providers = {
                "flatrate": [p["provider_name"] for p in (jp.get("flatrate") or []) if p.get("provider_name")],
                "rent": [p["provider_name"] for p in (jp.get("rent") or []) if p.get("provider_name")],
                "buy": [p["provider_name"] for p in (jp.get("buy") or []) if p.get("provider_name")],
                "link": jp.get("link"),
            }
            prev_providers = row.get("jp_providers")
            prev_newly = row.get("newly_flatrate_providers") or []
            prev_newly_at = row.get("newly_flatrate_at")
            newly_provs, newly_at = compute_newly_flatrate_update(
                prev_providers=prev_providers,
                new_providers=new_providers,
                prev_newly_providers=prev_newly,
                prev_newly_at=prev_newly_at,
                now_dt=now_dt,
                retention_days=14,
            )
            changed = (
                new_providers != prev_providers
                or newly_provs != list(prev_newly)
                or newly_at != prev_newly_at
            )
            return {
                "imdb_id": row["imdb_id"],
                "changed": changed,
                "payload": {
                    "jp_providers": new_providers,
                    "newly_flatrate_providers": newly_provs,
                    "newly_flatrate_at": newly_at,
                    "updated_at": now_iso,
                },
            }
        except Exception as exc:
            print(f"  [WARN] 配信取得スキップ ({row['imdb_id']}): {exc}", file=sys.stderr)
            return None

    results: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = [pool.submit(_fetch_one, row) for row in existing if row.get("tmdb_id")]
        for idx, fut in enumerate(as_completed(futures), start=1):
            res = fut.result()
            if res is not None:
                results.append(res)
            if idx % 300 == 0:
                print(f"  -> 配信取得進捗: {idx}/{len(futures)}件", flush=True)

    to_patch = [r for r in results if r["changed"]]
    if not to_patch and results:
        to_patch = [results[0]]

    omitted_cols: set[str] = set()
    if to_patch:
        # 先頭1件でカラム有無(omitted_cols)を確認してから残りを並列PATCH
        first = to_patch[0]
        sb.patch_by_imdb_id("movies", first["imdb_id"], first["payload"], omitted_cols=omitted_cols)
        if len(to_patch) > 1:
            patch_lock = threading.Lock()

            def _patch_one(item: dict[str, Any]) -> None:
                url = f"{sb.base_url}/movies"
                while True:
                    with patch_lock:
                        skip_snapshot = set(omitted_cols)
                    payload = {k: v for k, v in item["payload"].items() if k not in skip_snapshot}
                    if not payload:
                        return
                    resp = _get_session().patch(
                        url,
                        params={"imdb_id": f"eq.{item['imdb_id']}"},
                        headers=sb.headers,
                        json=payload,
                        timeout=20,
                    )
                    if resp.ok:
                        return
                    unknown_col = _extract_unknown_pgrst204_column(resp.status_code, resp.text)
                    if unknown_col and unknown_col not in skip_snapshot:
                        with patch_lock:
                            omitted_cols.add(unknown_col)
                        continue
                    resp.raise_for_status()

            with ThreadPoolExecutor(max_workers=8) as pool:
                list(pool.map(_patch_one, to_patch[1:]))

    print(
        f"  -> 配信状況の更新完了: 確認={len(results):,}件 / 変更反映={len(to_patch):,}件",
        flush=True,
    )


def backfill_movies_country_from_cache(
    sb: SupabaseClient,
    omdb_cache: dict[str, dict[str, Any]],
    existing_movies: list[dict[str, Any]] | None = None,
) -> int:
    """
    追加の OMDb / TMDB API 消費ゼロで、既存の omdb_cache.country から
    movies.country が空の既存レコードをバックフィルする。
    """
    rows = existing_movies if existing_movies is not None else sb.select_all("movies", select="imdb_id,country")
    updated = 0
    omitted_cols: set[str] = set()
    for row in rows:
        if "country" in omitted_cols:
            break
        iid = row.get("imdb_id")
        if not iid or (row.get("country") or "").strip():
            continue
        cached_country = (omdb_cache.get(iid, {}).get("country") or "").strip()
        if not cached_country:
            continue
        sb.patch_by_imdb_id("movies", iid, {"country": cached_country}, omitted_cols=omitted_cols)
        if "country" not in omitted_cols:
            updated += 1
    return updated


def export_country_map_json(
    omdb_cache: dict[str, dict[str, Any]],
    movies_rows: list[dict[str, Any]] | None = None,
    output_path: str | Path | None = None,
) -> dict[str, str]:
    """
    web/country_map.json（{ "ttXXXX": "United States, United Kingdom" }）を生成して書き出す。
    DBに country カラムが未反映な環境でもフロントエンドが100%製作国を判定できるようにする。
    """
    country_map: dict[str, str] = {}
    for iid, row in (omdb_cache or {}).items():
        c = (row.get("country") or "").strip()
        if iid and c:
            country_map[iid] = c
    for row in movies_rows or []:
        iid = row.get("imdb_id")
        c = (row.get("country") or "").strip()
        if iid and c:
            country_map[iid] = c

    path = Path(output_path) if output_path is not None else DEFAULT_COUNTRY_MAP_PATH
    path.parent.mkdir(parents=True, exist_ok=True)
    ordered = {k: country_map[k] for k in sorted(country_map.keys())}
    path.write_text(json.dumps(ordered, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return ordered


def _parse_iso_datetime_utc(value: Any) -> Optional[datetime]:
    """ISO8601文字列をUTCのaware datetimeへパースする。失敗時は None を返す。"""
    if not value or not isinstance(value, str):
        return None
    raw = value.strip()
    if not raw:
        return None
    if raw.endswith("Z"):
        raw = raw[:-1] + "+00:00"
    try:
        parsed = datetime.fromisoformat(raw)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    else:
        parsed = parsed.astimezone(timezone.utc)
    return parsed


def is_omdb_cache_fresh(
    cache_entry: Optional[Dict[str, Any]],
    release_year: int,
    current_year: int,
    recent_ttl_days: int = 14,
    now_dt: Optional[datetime] = None,
) -> bool:
    """
    OMDb キャッシュが有効（再取得不要）かどうかを判定する。
      - cache_entry が None（未キャッシュ） -> False
      - 直近2年（release_year >= current_year - 1） -> fetched_at から recent_ttl_days 日未満なら True、以上・欠損・不正なら False
      - 3年以上前（release_year < current_year - 1） -> 既存キャッシュが存在すれば True（API枠節約）
    """
    if cache_entry is None:
        return False

    if release_year < current_year - 1:
        return True

    fetched_dt = _parse_iso_datetime_utc(cache_entry.get("fetched_at"))
    if fetched_dt is None:
        return False

    ref_now = now_dt if now_dt is not None else datetime.now(timezone.utc)
    if ref_now.tzinfo is None:
        ref_now = ref_now.replace(tzinfo=timezone.utc)
    else:
        ref_now = ref_now.astimezone(timezone.utc)

    age = ref_now - fetched_dt
    return age < timedelta(days=recent_ttl_days)


def plan_omdb_fetch_and_sync_years(
    candidates_by_year: dict[int, list[dict[str, Any]]],
    omdb_cache: dict[str, dict[str, Any]],
    existing_movie_counts_by_year: dict[int, int],
    current_year: int,
    mode: str = "weekly",
    recent_ttl_days: int = 14,
    now_dt: Optional[datetime] = None,
    min_movies_per_year: int = 26,
) -> dict[str, Any]:
    """
    OMDb取得の優先順リストと、年ごとの「再計算・movies同期」必要性判定材料を組み立てる純粋関数。

    優先1（直近2年: current_year, current_year - 1）:
      - 未キャッシュ または TTL期限切れ（not is_omdb_cache_fresh）の候補を優先取得対象に並べる。
      - 直近2年は常にランキング再計算・movies同期の対象候補とする。
    優先2（それ以前の過去年: current_year - 2 〜 1980 へ降順）:
      - 未キャッシュ（not is_omdb_cache_fresh）の候補を新しい年順に並べる。
      - 既存の movies 収録数が min_movies_per_year 未満の年、または新規にOMDb取得が発生した年のみ
        movies 同期（TMDB再取得含む）対象とみなす。
    """
    years_desc = sorted(candidates_by_year.keys(), reverse=True)
    recent_years = [y for y in years_desc if y >= current_year - 1]
    backfill_years = [y for y in years_desc if y < current_year - 1]

    priority1_queue: list[tuple[int, dict[str, Any]]] = []
    for y in recent_years:
        for cand in candidates_by_year.get(y, []):
            iid = cand["imdb_id"]
            if not is_omdb_cache_fresh(
                omdb_cache.get(iid),
                release_year=y,
                current_year=current_year,
                recent_ttl_days=recent_ttl_days,
                now_dt=now_dt,
            ):
                priority1_queue.append((y, cand))

    priority2_queue: list[tuple[int, dict[str, Any]]] = []
    if mode in ("weekly", "backfill"):
        for y in backfill_years:
            for cand in candidates_by_year.get(y, []):
                iid = cand["imdb_id"]
                if not is_omdb_cache_fresh(
                    omdb_cache.get(iid),
                    release_year=y,
                    current_year=current_year,
                    recent_ttl_days=recent_ttl_days,
                    now_dt=now_dt,
                ):
                    priority2_queue.append((y, cand))

    ordered_years_for_sync = recent_years + backfill_years
    return {
        "recent_years": recent_years,
        "backfill_years": backfill_years,
        "priority1_queue": priority1_queue,
        "priority2_queue": priority2_queue,
        "fetch_queue": priority1_queue + priority2_queue,
        "ordered_years_for_sync": ordered_years_for_sync,
        "existing_movie_counts_by_year": dict(existing_movie_counts_by_year),
        "min_movies_per_year": min_movies_per_year,
    }


def should_sync_year_movies(
    year: int,
    current_year: int,
    mode: str,
    newly_fetched_years: set[int],
    existing_movie_counts_by_year: dict[int, int],
    min_movies_per_year: int | None = None,
) -> bool:
    """
    その年の選出再計算 & TMDB取得 & movies UPSERT を実行すべきかを判定する。
      - 直近2年（year >= current_year - 1）は常に同期対象（IMDbスコア・投票数変動も反映）。
      - 3年以上前の過去年は:
          * backfill 明示実行時は従来通りすべて同期対象（ただしキャッシュ閾値チェックは呼び出し側で実施）。
          * weekly 実行時は「今回新規OMDb取得があった年」または「moviesの収録数が目標本数(1950-1979年は5本、1980年〜は26本)未満の年」のみ同期。
    """
    if year >= current_year - 1:
        return True
    if mode == "backfill":
        return True
    if year in newly_fetched_years:
        return True
    required_count = min_movies_per_year if min_movies_per_year is not None else target_count_for_year(year)
    if existing_movie_counts_by_year.get(year, 0) < required_count:
        return True
    return False


def is_eligible_favorite_director_candidate(movie: dict[str, Any]) -> bool:
    """
    推し監督枠の適格判定:
      - 日本映画(is_japanese_movie または original_language=='ja'): imdb_rating >= 7.0 かつ imdb_votes >= 1,500
      - それ以外: imdb_rating >= 7.2 かつ imdb_votes >= 10,000
    """
    rating = float(movie.get("imdb_rating") or 0.0)
    votes = int(movie.get("imdb_votes") or 0)
    orig_lang = str(movie.get("original_language") or "").strip().lower()
    if orig_lang == "ja" or str(movie.get("country") or "").strip().lower().startswith("japan"):
        return rating >= 7.0 and votes >= 1500
    return rating >= 7.2 and votes >= 10000


def select_oscar_and_favorite_director_extras(
    already_selected_ids: set[str],
    extra_catalog: dict[str, dict[str, Any]],
    favorite_director_imdb_ids: dict[str, list[str]],
    omdb_cache: dict[str, dict[str, Any]],
    max_per_director: int = 4,
    existing_favorite_director_rows: list[dict[str, Any]] | None = None,
) -> list[dict[str, Any]]:
    """
    既存選出（already_selected_ids）から漏れた以下2種類の特別枠を選出する:
      1) オスカー作品賞枠: OSCAR_BEST_PICTURE_IMDB_IDS のうち imdb_rating >= 7.3
      2) 推し監督枠: 各推し監督ごとに未収録の代表作（日本映画 7.0/1,500票、洋画 7.2/10,000票）を最大4本まで
         （既に DB に 推し監督枠 として収録済みの本数も合算して上限 max_per_director を守る）
    """
    extras: list[dict[str, Any]] = []
    chosen_ids: set[str] = set(already_selected_ids)

    existing_fav_counts: dict[str, int] = defaultdict(int)
    for row in existing_favorite_director_rows or []:
        if row.get("selection_category") != FAVORITE_DIRECTOR_CATEGORY:
            continue
        dir_lower = str(row.get("director") or "").lower()
        for director_name in favorite_director_imdb_ids.keys():
            if director_name.lower() in dir_lower:
                existing_fav_counts[director_name] += 1

    def _enrich_from_cache(raw: dict[str, Any]) -> dict[str, Any]:
        od = omdb_cache.get(raw["imdb_id"], {})
        awards_text = od.get("awards_text") or None
        awards_bonus = parse_awards_bonus(awards_text)
        metascore = od.get("metascore")
        rt_score = od.get("rt_score")
        composite = compute_composite_score(
            imdb_rating=raw.get("imdb_rating"),
            metascore=metascore,
            rt_score=rt_score,
            awards_bonus=awards_bonus,
            imdb_votes=raw.get("imdb_votes"),
        )
        return {
            **raw,
            "metascore": metascore,
            "rt_score": rt_score,
            "awards_text": awards_text,
            "awards_bonus": awards_bonus,
            "director": od.get("director") or raw.get("director") or None,
            "country": od.get("country") or raw.get("country") or "",
            "language": od.get("language") or raw.get("language") or None,
            "composite_score": composite,
        }

    # 1. 🏆 オスカー作品賞枠（IMDb >= 7.3）
    for iid in sorted(OSCAR_BEST_PICTURE_IMDB_IDS.keys()):
        if iid in chosen_ids:
            continue
        raw = extra_catalog.get(iid)
        if not raw:
            continue
        if not is_eligible_oscar_best_picture(raw, min_imdb_rating=OSCAR_MIN_IMDB_RATING):
            continue
        enriched = _enrich_from_cache(raw)
        enriched["selection_slot"] = "genre_pick"
        enriched["selection_category"] = OSCAR_BEST_PICTURE_CATEGORY
        extras.append(enriched)
        chosen_ids.add(iid)

    # 2. ⭐ 推し監督枠（1監督あたり最大 max_per_director 本まで）
    for director_name, candidate_ids in favorite_director_imdb_ids.items():
        remaining_slots = max(0, max_per_director - existing_fav_counts.get(director_name, 0))
        if remaining_slots <= 0:
            continue
        pool: list[dict[str, Any]] = []
        for iid in candidate_ids:
            if iid in chosen_ids:
                continue
            raw = extra_catalog.get(iid)
            if not raw:
                continue
            enriched = _enrich_from_cache(raw)
            if not enriched.get("director"):
                enriched["director"] = director_name
            # OMDbで別監督と判明した場合はスキップ（脚本のみ等による誤爆防止）
            dir_str = str(enriched.get("director") or "").lower()
            if dir_str and director_name.lower() not in dir_str:
                continue
            if not is_eligible_favorite_director_candidate(enriched):
                continue
            pool.append(enriched)

        pool.sort(
            key=lambda x: (
                float(x.get("composite_score") or 0.0),
                float(x.get("imdb_rating") or 0.0),
                int(x.get("imdb_votes") or 0),
            ),
            reverse=True,
        )
        for picked in pool[:remaining_slots]:
            picked["selection_slot"] = "genre_pick"
            picked["selection_category"] = FAVORITE_DIRECTOR_CATEGORY
            extras.append(picked)
            chosen_ids.add(picked["imdb_id"])

    return extras


def _build_movie_record(
    item: dict[str, Any],
    tmdb_info: dict[str, Any],
    existing_row: dict[str, Any] | None,
    now_dt_sync: datetime,
    now_iso: str,
) -> dict[str, Any]:
    new_providers = tmdb_info.get("jp_providers") or {
        "flatrate": [],
        "rent": [],
        "buy": [],
        "link": None,
    }
    newly_provs, newly_at = compute_newly_flatrate_update(
        prev_providers=existing_row.get("jp_providers") if existing_row else None,
        new_providers=new_providers,
        prev_newly_providers=existing_row.get("newly_flatrate_providers") if existing_row else None,
        prev_newly_at=existing_row.get("newly_flatrate_at") if existing_row else None,
        now_dt=now_dt_sync,
        retention_days=14,
    )
    record = {
        "imdb_id": item["imdb_id"],
        "tmdb_id": tmdb_info.get("tmdb_id"),
        "release_year": item["release_year"],
        "year_rank": item["year_rank"],
        "title_ja": tmdb_info.get("title_ja") or item["title_en"],
        "title_en": item["title_en"],
        "original_title": item.get("original_title"),
        "original_language": tmdb_info.get("original_language") or item.get("original_language") or item.get("language"),
        "poster_url": tmdb_info.get("poster_url"),
        "backdrop_url": tmdb_info.get("backdrop_url"),
        "runtime_minutes": item.get("runtime_minutes"),
        "genres": item["genres"],
        "director": item.get("director"),
        "country": item.get("country") or "",
        "selection_slot": item["selection_slot"],
        "selection_category": item["selection_category"],
        "composite_score": item["composite_score"],
        "imdb_rating": item["imdb_rating"],
        "imdb_votes": item["imdb_votes"],
        "metascore": item.get("metascore"),
        "rt_score": item.get("rt_score"),
        "awards_text": item.get("awards_text"),
        "awards_bonus": item["awards_bonus"],
        "jp_providers": new_providers,
        "newly_flatrate_providers": newly_provs,
        "newly_flatrate_at": newly_at,
        "overview_ja": tmdb_info.get("overview_ja"),
        "ai_summary": None,
        "mood_tags": [],
        "updated_at": now_iso,
    }
    record["mood_tags"] = generate_mood_tags(record)
    return record


def main() -> None:
    load_dotenv()
    current_year = dt.date.today().year

    parser = argparse.ArgumentParser(description="Core Cinema Archive データ自動同期バッチ")
    parser.add_argument("--mode", choices=["weekly", "backfill"], default="weekly")
    parser.add_argument("--start-year", type=int, default=None)
    parser.add_argument("--end-year", type=int, default=current_year)
    parser.add_argument("--max-omdb-calls", type=int, default=800, help="1回の実行で叩くOMDb上限（無料枠1日1,000件に対する安全枠）")
    parser.add_argument("--recent-ttl-days", type=int, default=14, help="直近2年（今年・前年）のOMDbキャッシュ有効日数")
    anim_group = parser.add_mutually_exclusive_group()
    anim_group.add_argument(
        "--include-animation",
        dest="include_animation",
        action="store_true",
        help="アニメ映画を選出対象に含める（デフォルト有効）",
    )
    anim_group.add_argument(
        "--exclude-animation",
        dest="include_animation",
        action="store_false",
        help="アニメ映画を選出対象から除外する",
    )
    parser.set_defaults(include_animation=True)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    # v8: weekly / backfill ともに余剰OMDb枠で 1950年〜現在 まで自動バックフィルできるようデフォルトは 1950
    start_year = args.start_year if args.start_year is not None else 1950

    omdb_key = os.getenv("OMDB_API_KEY", "")
    tmdb_key = os.getenv("TMDB_API_KEY", "")
    sb_url = os.getenv("SUPABASE_URL", "")
    sb_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")

    if not omdb_key or not tmdb_key:
        raise SystemExit("エラー: OMDB_API_KEY と TMDB_API_KEY を環境変数に設定してください。")
    if not args.dry_run and (not sb_url or not sb_key):
        raise SystemExit("エラー: SUPABASE_URL と SUPABASE_SERVICE_ROLE_KEY を設定してください。")

    sb = None if args.dry_run else SupabaseClient(sb_url, sb_key)

    # 0. 推し監督フィルモグラフィ探索（web/taste_profile.json）
    favorite_directors = load_favorite_directors()
    print(f"[0/4] 推し監督 ({len(favorite_directors)}名) のTMDBフィルモグラフィを探索中...", flush=True)
    fav_director_ids_map = fetch_tmdb_favorite_director_imdb_ids(
        favorite_directors=favorite_directors,
        tmdb_api_key=tmdb_key,
        start_year=1950,
        end_year=args.end_year,
    )
    all_fav_dir_imdb_ids = {iid for ids in fav_director_ids_map.values() for iid in ids}
    print(f"  -> 推し監督候補IMDb ID: {len(all_fav_dir_imdb_ids):,}本", flush=True)

    # 1. IMDb一次候補抽出（TMDB日本映画Discover ＋ IMDb TSVマルチバケット ＋ オスカー・推し監督カタログ）
    extra_target_ids = all_fav_dir_imdb_ids | set(OSCAR_BEST_PICTURE_IMDB_IDS.keys())
    candidates_by_year, extra_catalog = download_imdb_candidates(
        start_year=start_year,
        end_year=args.end_year,
        candidates_per_year=60,
        include_animation=args.include_animation,
        tmdb_api_key=tmdb_key,
        extra_imdb_ids=extra_target_ids,
        return_extra_catalog=True,
    )

    # 2. OMDbキャッシュ & 既存movies状況読み込み
    print("[2/4] OMDb キャッシュ照合・新作TTL更新＆余剰枠での過去年自動バックフィルを実行中...", flush=True)
    omdb_cache: dict[str, dict[str, Any]] = {}
    existing_movie_rows: list[dict[str, Any]] = []
    existing_movie_counts_by_year: dict[int, int] = defaultdict(int)
    if sb is not None:
        for row in sb.select_all("omdb_cache"):
            omdb_cache[row["imdb_id"]] = row
        existing_movie_rows = sb.select_all(
            "movies",
            select="imdb_id,release_year,year_rank,director,selection_slot,selection_category,ai_summary,mood_tags,country,jp_providers,newly_flatrate_providers,newly_flatrate_at",
        )
        for row in existing_movie_rows:
            yr = row.get("release_year")
            if isinstance(yr, int):
                existing_movie_counts_by_year[yr] += 1

    existing_movies_by_id = {row["imdb_id"]: row for row in existing_movie_rows if row.get("imdb_id")}

    omdb_calls = 0
    new_cache_rows: list[dict[str, Any]] = []
    newly_fetched_years: set[int] = set()
    quota_reached = False
    now_utc = datetime.now(timezone.utc)

    # 既知シードデータをキャッシュに補完（OMDb API上限到達時でも重要作を即時反映するため）
    seed_now_iso = now_utc.isoformat()
    for seed_id, seed_info in KNOWN_OMDB_SEED_DATA.items():
        if seed_id not in omdb_cache:
            seed_row = {
                "imdb_id": seed_id,
                "metascore": seed_info.get("metascore"),
                "rt_score": seed_info.get("rt_score"),
                "awards_text": seed_info.get("awards_text"),
                "director": seed_info.get("director"),
                "country": seed_info.get("country"),
                "language": seed_info.get("language"),
                "fetched_at": seed_now_iso,
            }
            omdb_cache[seed_id] = seed_row
            new_cache_rows.append(seed_row)

    plan = plan_omdb_fetch_and_sync_years(
        candidates_by_year=candidates_by_year,
        omdb_cache=omdb_cache,
        existing_movie_counts_by_year=dict(existing_movie_counts_by_year),
        current_year=current_year,
        mode=args.mode,
        recent_ttl_days=args.recent_ttl_days,
        now_dt=now_utc,
        min_movies_per_year=26,
    )

    # 特別枠（オスカー作品賞 & 推し監督候補）で未キャッシュの適格候補も OMDb 取得キュー末尾に追加
    queued_ids = {c["imdb_id"] for _, c in plan["fetch_queue"]}
    extra_fetch_queue: list[tuple[int, dict[str, Any]]] = []
    for iid in sorted(extra_target_ids):
        if iid in omdb_cache or iid in queued_ids:
            continue
        raw = extra_catalog.get(iid)
        if not raw:
            continue
        if iid in OSCAR_BEST_PICTURE_IMDB_IDS:
            if not is_eligible_oscar_best_picture(raw, min_imdb_rating=OSCAR_MIN_IMDB_RATING):
                continue
        elif not is_eligible_favorite_director_candidate(raw):
            continue
        extra_fetch_queue.append((int(raw["release_year"]), raw))
        queued_ids.add(iid)

    full_fetch_queue = plan["fetch_queue"] + extra_fetch_queue
    print(
        f"  -> 取得計画: 優先1(直近2年)={len(plan['priority1_queue'])}件, "
        f"優先2(過去年・1950〜クラシック含む)={len(plan['priority2_queue'])}件, "
        f"特別枠(オスカー/推し監督)={len(extra_fetch_queue)}件, "
        f"OMDb上限={args.max_omdb_calls}件",
        flush=True,
    )

    processed_fetch_count = 0
    pending_cache_batch: list[dict[str, Any]] = []
    omdb_session = requests.Session()
    for year, cand in full_fetch_queue:
        if quota_reached:
            break
        iid = cand["imdb_id"]
        if omdb_calls >= args.max_omdb_calls:
            remaining_fetch = len(full_fetch_queue) - processed_fetch_count
            print(
                f"  -> 本日のOMDb上限 ({args.max_omdb_calls}件) に到達。途中キャッシュを保存して次の工程へ進みます（残りキュー={remaining_fetch}件）。",
                flush=True,
            )
            quota_reached = True
            break
        try:
            detail = fetch_omdb_detail(iid, omdb_key, session=omdb_session)
            omdb_calls += 1
            processed_fetch_count += 1
            if detail:
                detail["fetched_at"] = datetime.now(timezone.utc).isoformat()
                omdb_cache[iid] = detail
                new_cache_rows.append(detail)
                pending_cache_batch.append(detail)
                newly_fetched_years.add(year)
            if sb is not None and len(pending_cache_batch) >= 50:
                sb.upsert("omdb_cache", pending_cache_batch)
                pending_cache_batch.clear()
                print(
                    f"  -> OMDb途中保存: {omdb_calls}/{len(full_fetch_queue)}件完了",
                    flush=True,
                )
            time.sleep(0.03)
        except Exception as exc:
            print(f"  [WARN] OMDb取得エラー ({iid}): {exc}", file=sys.stderr)
            if "無料枠" in str(exc) or "レート制限" in str(exc):
                quota_reached = True
                break

    if sb is not None and pending_cache_batch:
        sb.upsert("omdb_cache", pending_cache_batch)
        pending_cache_batch.clear()
    if sb is not None and new_cache_rows:
        print(
            f"  -> OMDb新規・再取得キャッシュ保存: {len(new_cache_rows)}件 (API呼出={omdb_calls}件)",
            flush=True,
        )

    # 3. 年ごとのスコアリング & 選出（1980〜は26本 / 1950-1979は5本）+ オスカー・推し監督特別枠 + TMDB日本語・配信取得
    print("[3/4] 年別選出 & オスカー・推し監督特別枠選出 & TMDB日本語・配信情報を取得中...", flush=True)
    all_selected_records: list[dict[str, Any]] = []
    processed_years: dict[int, set[str]] = {}
    now_dt_sync = datetime.now(timezone.utc)
    now_iso = now_dt_sync.isoformat()

    tmdb_session = requests.Session()
    for year in plan["ordered_years_for_sync"]:
        year_cands = candidates_by_year[year]
        if not should_sync_year_movies(
            year=year,
            current_year=current_year,
            mode=args.mode,
            newly_fetched_years=newly_fetched_years,
            existing_movie_counts_by_year=dict(existing_movie_counts_by_year),
        ):
            continue

        # OMDbキャッシュが一定数以上揃っていれば選出を実行（1950-1979年は60%以上、1980〜は30本以上または60%以上）
        cached_count = sum(1 for c in year_cands if c["imdb_id"] in omdb_cache)
        min_required_cached = min(30, math.ceil(len(year_cands) * 0.6)) if year_cands else 0
        if year_cands and cached_count < min_required_cached:
            print(f"  - {year}年: OMDb取得途中 ({cached_count}/{len(year_cands)}) のためスキップ", flush=True)
            continue

        enriched = []
        for c in year_cands:
            od = omdb_cache.get(c["imdb_id"], {})
            merged = {
                **c,
                "metascore": od.get("metascore"),
                "rt_score": od.get("rt_score"),
                "awards_text": od.get("awards_text") or None,
                "awards_bonus": parse_awards_bonus(od.get("awards_text")),
                "director": od.get("director") or None,
                "country": od.get("country") or "",
                "language": od.get("language") or None,
            }
            enriched.append(merged)

        yearly_picks = select_yearly_movies(enriched, year=year, max_indian_per_year=2)
        processed_years[year] = {item["imdb_id"] for item in yearly_picks}
        for item in yearly_picks:
            tmdb_info = fetch_tmdb_jp_metadata(item["imdb_id"], tmdb_key, session=tmdb_session)
            time.sleep(0.02)
            prev_row = existing_movies_by_id.get(item["imdb_id"])
            record = _build_movie_record(item, tmdb_info, prev_row, now_dt_sync, now_iso)
            all_selected_records.append(record)

        print(f"  - {year}年: {len(yearly_picks)}本確定 (OMDbキャッシュ: {cached_count}/{len(year_cands)})", flush=True)

    # 特別枠（オスカー作品賞 + 推し監督枠）: 今回の選出＋既存DBに未収録の作品を追加
    already_present_ids = set(existing_movies_by_id.keys()) | {r["imdb_id"] for r in all_selected_records}
    # 今回同期した年の既存の通常枠が差し替えられた場合に備え、同期済みの年に関しては processed_years を優先する
    for y, pids in processed_years.items():
        for existing_row in existing_movie_rows:
            if existing_row.get("release_year") == y and existing_row["imdb_id"] not in pids:
                # 既存の特別枠（オスカー/推し監督）は保護し、それ以外の旧候補は除外
                if existing_row.get("selection_category") not in (OSCAR_BEST_PICTURE_CATEGORY, FAVORITE_DIRECTOR_CATEGORY):
                    already_present_ids.discard(existing_row["imdb_id"])

    extra_items = select_oscar_and_favorite_director_extras(
        already_selected_ids=already_present_ids,
        extra_catalog=extra_catalog,
        favorite_director_imdb_ids=fav_director_ids_map,
        omdb_cache=omdb_cache,
        max_per_director=4,
        existing_favorite_director_rows=existing_movie_rows,
    )
    if extra_items:
        # year_rank は同年の既存最大ランク + 1 から連番を振る
        max_rank_by_year: dict[int, int] = defaultdict(int)
        for r in existing_movie_rows:
            ry = r.get("release_year")
            rk = r.get("year_rank")
            if isinstance(ry, int) and isinstance(rk, int) and rk > max_rank_by_year[ry]:
                max_rank_by_year[ry] = rk
        for r in all_selected_records:
            ry = r.get("release_year")
            rk = r.get("year_rank")
            if isinstance(ry, int) and isinstance(rk, int) and rk > max_rank_by_year[ry]:
                max_rank_by_year[ry] = rk

        for item in extra_items:
            ry = int(item["release_year"])
            max_rank_by_year[ry] += 1
            item["year_rank"] = max_rank_by_year[ry]
            tmdb_info = fetch_tmdb_jp_metadata(item["imdb_id"], tmdb_key, session=tmdb_session)
            time.sleep(0.02)
            prev_row = existing_movies_by_id.get(item["imdb_id"])
            record = _build_movie_record(item, tmdb_info, prev_row, now_dt_sync, now_iso)
            all_selected_records.append(record)
            if ry in processed_years:
                processed_years[ry].add(item["imdb_id"])

        oscar_added = sum(1 for x in extra_items if x["selection_category"] == OSCAR_BEST_PICTURE_CATEGORY)
        fav_added = sum(1 for x in extra_items if x["selection_category"] == FAVORITE_DIRECTOR_CATEGORY)
        print(
            f"  -> 特別枠追加確定: オスカー作品賞枠={oscar_added}本 / 推し監督枠={fav_added}本",
            flush=True,
        )

    if args.dry_run:
        print(json.dumps(all_selected_records[:10], ensure_ascii=False, indent=2))
        print(f"[DRY-RUN] 合計 {len(all_selected_records)}本を選出しました。")
        return

    assert sb is not None
    watch_status_rows = sb.select_all("user_watch_status", select="imdb_id")
    protected_watch_ids = {row["imdb_id"] for row in watch_status_rows if row.get("imdb_id")}

    # 再選出された年のうち、新しい選出から外れ、かつ user_watch_status / 特別枠 で保護されていない古いレコードを掃除
    stale_ids: list[str] = []
    for row in existing_movie_rows:
        y = row.get("release_year")
        iid = row.get("imdb_id")
        cat = row.get("selection_category")
        if (
            y in processed_years
            and iid
            and iid not in processed_years[y]
            and iid not in protected_watch_ids
            and cat not in (OSCAR_BEST_PICTURE_CATEGORY, FAVORITE_DIRECTOR_CATEGORY)
        ):
            stale_ids.append(iid)

    upsert_rows = preserve_ai_enrichment(all_selected_records, existing_movie_rows)
    if upsert_rows:
        sb.upsert("movies", upsert_rows)
    print(f"  -> Supabase movies 同期完了: {len(upsert_rows)}本", flush=True)

    if stale_ids:
        sb.delete_by_imdb_ids("movies", stale_ids)
        print(f"  -> 選出入れ替えに伴う未評価の旧レコード整理: {len(stale_ids)}本削除（視聴記録ありは保護）", flush=True)

    # 既存収録作の country 未設定行を omdb_cache からバックフィル & web/country_map.json を出力
    backfilled_country = backfill_movies_country_from_cache(sb, omdb_cache)
    if backfilled_country:
        print(f"  -> omdb_cache から既存 movies.country を補完: {backfilled_country}本", flush=True)
    exported_map = export_country_map_json(omdb_cache, upsert_rows)
    print(f"  -> web/country_map.json 更新完了: {len(exported_map)}件", flush=True)

    # 4. 週次モード時は全収録作品の配信状況も一括最新化（＋Supabase無料枠スリープ防止）
    if args.mode == "weekly":
        refresh_all_jp_providers(sb, tmdb_key)

    print("すべての処理が正常に完了しました。", flush=True)


if __name__ == "__main__":
    main()
