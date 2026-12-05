"""
Core Cinema Archive - 映画星座マップ（Embedding類似度 & 2D座標）生成スクリプト

LM Studio / OpenAI互換 `/embeddings` エンドポイントを使用して、
Supabase `public.movies` の全作品の埋め込みベクトルを取得し、
  1. L2正規化コサイン類似度 ＋ ジャンルJaccard再ランキング上位10件の `similar_ids`
  2. numpy のみの PCA(50次元) + t-SNE（2次元射影）＋ 5.0〜95.0 正規化 ＋ 軽い反発(de-overlap) による `map_x`, `map_y`
を計算して Supabase に保存します。

使い方例（LM Studio）:
  export LOCAL_LLM_BASE_URL="http://localhost:1234/v1"
  export LOCAL_EMBED_MODEL="text-embedding-nomic-embed-text-v1.5"
  python pipeline/build_constellation.py
"""

from __future__ import annotations

import argparse
import os
import sys
from typing import Any, Mapping, Sequence

import numpy as np
import requests
from dotenv import load_dotenv

DEFAULT_EMBED_MODEL = "text-embedding-nomic-embed-text-v1.5"
NOMIC_TASK_PREFIX = "clustering: "
DEFAULT_TOP_K = 10
DEFAULT_GENRE_WEIGHT = 0.15
SELECT_FIELDS = (
    "imdb_id,title_ja,title_en,original_title,release_year,country,"
    "director,genres,mood_tags,ai_catchcopy,ai_summary,overview_ja"
)


def normalize_supabase_url(url: str) -> str:
    cleaned = (url or "").strip().rstrip("/")
    if cleaned.endswith("/rest/v1"):
        cleaned = cleaned[: -len("/rest/v1")].rstrip("/")
    return cleaned


def build_supabase_headers(api_key: str, extra: dict[str, str] | None = None) -> dict[str, str]:
    headers: dict[str, str] = {
        "apikey": api_key,
        "Content-Type": "application/json",
    }
    if not api_key.startswith("sb_"):
        headers["Authorization"] = f"Bearer {api_key}"
    if extra:
        headers.update(extra)
    return headers


def build_embedding_text(movie: Mapping[str, Any]) -> str:
    """
    映画1本分の埋め込み入力テキストを組み立てる純粋関数。
    nomic-embed-text 系モデル向けに 'clustering: ' タスクプレフィックスを付与し、
    英語ジャンル・監督・英題・ムードタグ・あらすじ・キャッチコピーを構造化して配置する。
    """
    title_en = str(movie.get("title_en") or "").strip()
    title_ja = str(movie.get("title_ja") or "").strip()
    original_title = str(movie.get("original_title") or "").strip()
    director = str(movie.get("director") or "").strip()
    if director in ("不明", "unknown", "Unknown"):
        director = ""
    genres = ", ".join(str(g).strip() for g in (movie.get("genres") or []) if str(g).strip())
    mood_tags = ", ".join(str(t).strip() for t in (movie.get("mood_tags") or []) if str(t).strip())
    catchcopy = str(movie.get("ai_catchcopy") or "").strip()
    summary = str(movie.get("ai_summary") or "").strip()
    overview_en = str(movie.get("overview_en") or movie.get("overview") or "").strip()
    overview_ja = str(movie.get("overview_ja") or "").strip()
    overview = overview_en or overview_ja
    release_year = str(movie.get("release_year") or "").strip()
    country = str(movie.get("country") or "").strip()

    if title_en and title_ja and title_en != title_ja:
        title_line = f"Title: {title_en} ({title_ja})"
    elif title_en or title_ja or original_title:
        title_line = f"Title: {title_en or title_ja or original_title}"
    else:
        title_line = ""

    parts = [
        title_line,
        f"Genres: {genres}" if genres else "",
        f"Director: {director}" if director else "",
        f"Mood: {mood_tags}" if mood_tags else "",
        f"Catchcopy: {catchcopy}" if catchcopy else "",
        f"Overview: {overview}" if overview else "",
        f"Summary: {summary}" if summary and summary != overview else "",
        f"Year: {release_year}" if release_year else "",
        f"Country: {country}" if country else "",
    ]
    body = "\n".join(p for p in parts if p)
    if not body:
        body = str(movie.get("imdb_id") or "movie")
    return f"{NOMIC_TASK_PREFIX}{body}"


def l2_normalize_embeddings(embeddings: np.ndarray) -> np.ndarray:
    """
    埋め込み行列 (N, D) を各行 L2 ノルム 1.0 に正規化する純粋関数（ゼロベクトルは 0 のまま保持）。
    """
    mat = np.asarray(embeddings, dtype=np.float64)
    if mat.ndim != 2:
        raise ValueError("embeddings must be a 2D array")
    if mat.shape[0] == 0:
        return mat.copy()
    norms = np.linalg.norm(mat, axis=1, keepdims=True)
    safe_norms = np.where(norms > 1e-12, norms, 1.0)
    unit = mat / safe_norms
    zero_mask = norms[:, 0] <= 1e-12
    if np.any(zero_mask):
        unit[zero_mask] = 0.0
    return unit


def compute_genre_jaccard_matrix(genres_list: Sequence[Sequence[str]]) -> np.ndarray:
    """
    各映画のジャンル配列から pairwise Jaccard 類似度行列 (N, N) を計算する純粋関数。
    """
    n = len(genres_list)
    if n == 0:
        return np.zeros((0, 0), dtype=np.float64)
    sets = [
        {str(g).strip().lower() for g in (gs or []) if str(g).strip()}
        for gs in genres_list
    ]
    mat = np.zeros((n, n), dtype=np.float64)
    for i in range(n):
        gi = sets[i]
        if not gi:
            continue
        mat[i, i] = 1.0
        for j in range(i + 1, n):
            gj = sets[j]
            if not gj:
                continue
            inter = len(gi & gj)
            if inter > 0:
                val = inter / len(gi | gj)
                mat[i, j] = val
                mat[j, i] = val
    return mat


def compute_top_k_similar_ids(
    imdb_ids: Sequence[str],
    embeddings: np.ndarray,
    top_k: int = DEFAULT_TOP_K,
    genres_list: Sequence[Sequence[str]] | None = None,
    genre_weight: float = DEFAULT_GENRE_WEIGHT,
) -> list[list[str]]:
    """
    各映画の埋め込みベクトルからコサイン類似度（＋任意のジャンルJaccard再ランキング）
    上位 top_k 件の imdb_id リストを返す純粋関数（自己除外）。
    """
    n = len(imdb_ids)
    if n == 0:
        return []
    mat = np.asarray(embeddings, dtype=np.float64)
    if mat.ndim != 2 or mat.shape[0] != n:
        raise ValueError("embeddings shape does not match imdb_ids length")
    if n == 1 or top_k <= 0:
        return [[] for _ in range(n)]

    unit = l2_normalize_embeddings(mat)
    sim_matrix = unit @ unit.T
    if genres_list is not None and genre_weight != 0.0:
        if len(genres_list) != n:
            raise ValueError("genres_list length does not match imdb_ids length")
        genre_jacc = compute_genre_jaccard_matrix(genres_list)
        sim_matrix = sim_matrix + float(genre_weight) * genre_jacc
    np.fill_diagonal(sim_matrix, -np.inf)

    k = min(top_k, n - 1)
    result: list[list[str]] = []
    for i in range(n):
        row = sim_matrix[i]
        # 高スコア順（同点時はインデックス順で決定的）
        order = np.argsort(-row, kind="mergesort")[:k]
        result.append([str(imdb_ids[int(j)]) for j in order])
    return result


def project_pca_components(embeddings: np.ndarray, n_components: int = 50) -> np.ndarray:
    """
    numpy の SVD を用いた決定的な PCA 射影（(N, D) -> (N, min(n_components, N, D))）。
    """
    mat = np.asarray(embeddings, dtype=np.float64)
    if mat.ndim != 2:
        raise ValueError("embeddings must be a 2D array")
    n, d = mat.shape
    dims = max(1, int(n_components))
    if n == 0:
        return np.zeros((0, min(dims, d) if d > 0 else dims), dtype=np.float64)
    if n == 1:
        return np.zeros((1, dims), dtype=np.float64)

    centered = mat - np.mean(mat, axis=0, keepdims=True)
    if d == 0 or np.allclose(centered, 0.0):
        return np.zeros((n, dims), dtype=np.float64)

    u, s, _vt = np.linalg.svd(centered, full_matrices=False)
    actual_dims = min(dims, u.shape[1], len(s))
    coords = np.zeros((n, actual_dims), dtype=np.float64)
    for k in range(actual_dims):
        col = u[:, k] * s[k]
        # 符号の不定性を決定的（最大絶対値要素が正）に固定
        max_idx = int(np.argmax(np.abs(col)))
        if col[max_idx] < 0:
            col = -col
        coords[:, k] = col
    return coords


def project_pca_2d(embeddings: np.ndarray) -> np.ndarray:
    """
    numpy の SVD を用いた決定的な 2D PCA 射影（(N, D) -> (N, 2)）。
    """
    mat = np.asarray(embeddings, dtype=np.float64)
    if mat.ndim != 2:
        raise ValueError("embeddings must be a 2D array")
    n = mat.shape[0]
    if n == 0:
        return np.zeros((0, 2), dtype=np.float64)
    if n == 1:
        return np.array([[50.0, 50.0]], dtype=np.float64)
    proj = project_pca_components(mat, n_components=2)
    if proj.shape[1] < 2:
        out = np.zeros((n, 2), dtype=np.float64)
        out[:, : proj.shape[1]] = proj
        return out
    return proj[:, :2]


def project_tsne_2d(
    embeddings: np.ndarray,
    pca_dims: int = 50,
    perplexity: float = 30.0,
    n_iter: int = 300,
    learning_rate: float | None = None,
) -> np.ndarray:
    """
    numpy のみの決定的な PCA(<=50次元) + t-SNE による 2D 射影（(N, D) -> (N, 2)）。
    局所近傍構造を保ちつつ、PCA-2D 初期化により再現性と大域配置を両立する。
    """
    unit = l2_normalize_embeddings(embeddings)
    n, d = unit.shape
    if n == 0:
        return np.zeros((0, 2), dtype=np.float64)
    if n == 1:
        return np.array([[50.0, 50.0]], dtype=np.float64)
    if n <= 3 or d == 0 or np.allclose(unit - np.mean(unit, axis=0, keepdims=True), 0.0):
        return project_pca_2d(unit)

    x_pca = project_pca_components(unit, n_components=min(pca_dims, n, d))
    if x_pca.shape[1] == 0 or np.allclose(x_pca, 0.0):
        return project_pca_2d(unit)

    # 2D 初期化（決定的）
    if x_pca.shape[1] >= 2:
        y = x_pca[:, :2].copy()
    else:
        y = np.zeros((n, 2), dtype=np.float64)
        y[:, 0] = x_pca[:, 0]
    std0 = float(np.std(y[:, 0]))
    if std0 > 1e-12:
        y = (y / std0) * 1e-4
    else:
        angles = np.linspace(0.0, 2.0 * np.pi, n, endpoint=False)
        y = np.column_stack([np.cos(angles), np.sin(angles)]) * 1e-4

    # 50D空間のペアワイズ距離二乗
    sum_x = np.sum(x_pca ** 2, axis=1)
    dist_sq = np.maximum(sum_x[:, None] + sum_x[None, :] - 2.0 * (x_pca @ x_pca.T), 0.0)
    np.fill_diagonal(dist_sq, 0.0)
    off_diag_mask = ~np.eye(n, dtype=bool)

    eff_perp = min(float(perplexity), max(1.0, (n - 1) / 3.0))
    target_entropy = np.log(max(1.0001, eff_perp))

    beta = np.ones(n, dtype=np.float64)
    beta_min = np.full(n, -np.inf, dtype=np.float64)
    beta_max = np.full(n, np.inf, dtype=np.float64)

    for _ in range(40):
        p_raw = np.exp(-dist_sq * beta[:, None])
        p_raw = np.where(off_diag_mask, p_raw, 0.0)
        sum_p = np.maximum(np.sum(p_raw, axis=1, keepdims=True), 1e-12)
        p = p_raw / sum_p
        entropy = np.log(sum_p[:, 0]) + beta * np.sum(dist_sq * p, axis=1)
        diff = entropy - target_entropy
        too_high = diff > 1e-5
        too_low = diff < -1e-5
        if not (np.any(too_high) or np.any(too_low)):
            break
        beta_min = np.where(too_high, beta, beta_min)
        beta_max = np.where(too_low, beta, beta_max)
        beta = np.where(
            too_high,
            np.where(np.isinf(beta_max), beta * 2.0, 0.5 * (beta + beta_max)),
            np.where(
                too_low,
                np.where(np.isinf(beta_min), beta * 0.5, 0.5 * (beta + beta_min)),
                beta,
            ),
        )

    p_cond = np.exp(-dist_sq * beta[:, None])
    p_cond = np.where(off_diag_mask, p_cond, 0.0)
    p_cond = p_cond / np.maximum(np.sum(p_cond, axis=1, keepdims=True), 1e-12)
    p_sym = (p_cond + p_cond.T) / (2.0 * n)
    p_sym = np.where(off_diag_mask, np.maximum(p_sym, 1e-12), 0.0)

    dy = np.zeros_like(y)
    gains = np.ones_like(y)
    exag_iters = min(80, max(1, n_iter // 3))
    eff_lr = (
        float(learning_rate)
        if learning_rate is not None
        else min(200.0, max(12.0, float(n) * 0.6))
    )

    for it in range(max(1, n_iter)):
        exag = 4.0 if it < exag_iters else 1.0
        momentum = 0.5 if it < exag_iters else 0.8
        sum_y = np.sum(y ** 2, axis=1)
        inv_dist = 1.0 / (1.0 + np.maximum(sum_y[:, None] + sum_y[None, :] - 2.0 * (y @ y.T), 0.0))
        np.fill_diagonal(inv_dist, 0.0)
        q_mat = np.where(off_diag_mask, np.maximum(inv_dist / np.maximum(np.sum(inv_dist), 1e-12), 1e-12), 0.0)
        pq_num = (p_sym * exag - q_mat) * inv_dist
        grad = 4.0 * (np.sum(pq_num, axis=1, keepdims=True) * y - pq_num @ y)
        gains = np.where((grad > 0.0) != (dy > 0.0), gains + 0.2, gains * 0.8)
        gains = np.maximum(gains, 0.01)
        dy = momentum * dy - eff_lr * (gains * grad)
        y = y + dy
        y = y - np.mean(y, axis=0, keepdims=True)

    return y


def normalize_and_repel_coords(
    coords: np.ndarray,
    low: float = 5.0,
    high: float = 95.0,
    min_dist: float = 1.6,
    iterations: int = 24,
) -> np.ndarray:
    """
    2次元座標を [low, high] に正規化し、近接点の重なりを軽く反発させて見やすく配置する純粋関数。
    """
    pts = np.asarray(coords, dtype=np.float64).copy()
    if pts.ndim != 2 or pts.shape[1] != 2:
        raise ValueError("coords must have shape (N, 2)")
    n = pts.shape[0]
    if n == 0:
        return pts
    mid = (low + high) * 0.5
    if n == 1:
        return np.array([[mid, mid]], dtype=np.float64)

    def _rescale(arr: np.ndarray) -> np.ndarray:
        out = arr.copy()
        for axis in (0, 1):
            col = out[:, axis]
            c_min = float(np.min(col))
            c_max = float(np.max(col))
            span = c_max - c_min
            if span <= 1e-12:
                out[:, axis] = mid
            else:
                out[:, axis] = low + (col - c_min) / span * (high - low)
        return out

    pts = _rescale(pts)

    # 軽い反発ステップ（O(N^2) でも N~1000 で数ミリ秒）
    for _ in range(max(0, iterations)):
        diff = pts[:, None, :] - pts[None, :, :]  # (N, N, 2)
        dist_sq = np.sum(diff ** 2, axis=-1)
        np.fill_diagonal(dist_sq, np.inf)
        dist = np.sqrt(dist_sq)

        close_mask = dist < min_dist
        if not np.any(close_mask):
            break

        # 完全一致する点には微小な決定論的オフセットを与える
        zero_mask = close_mask & (dist <= 1e-9)
        if np.any(zero_mask):
            ii, jj = np.where(zero_mask)
            for idx_i, idx_j in zip(ii.tolist(), jj.tolist()):
                if idx_i < idx_j:
                    angle = ((idx_i * 7 + idx_j * 13) % 360) * (np.pi / 180.0)
                    diff[idx_i, idx_j, 0] = np.cos(angle) * 1e-3
                    diff[idx_i, idx_j, 1] = np.sin(angle) * 1e-3
                    diff[idx_j, idx_i, 0] = -diff[idx_i, idx_j, 0]
                    diff[idx_j, idx_i, 1] = -diff[idx_i, idx_j, 1]
                    dist[idx_i, idx_j] = 1e-3
                    dist[idx_j, idx_i] = 1e-3

        safe_dist = np.where(np.isfinite(dist) & (dist > 1e-6), dist, 1.0)
        overlap = np.where(close_mask, (min_dist - dist) / safe_dist, 0.0)
        push = np.sum(diff * overlap[:, :, None], axis=1) * 0.25
        pts = np.clip(pts + push, low, high)

    pts = _rescale(pts)
    return np.clip(pts, low, high)


def fetch_all_movies(sb_url: str, headers: dict[str, str], page_size: int = 1000) -> list[dict[str, Any]]:
    """
    Supabase から全映画をページネーションして取得する（1000件超対応）。
    """
    rows: list[dict[str, Any]] = []
    offset = 0
    while True:
        req_headers = {
            **headers,
            "Range-Unit": "items",
            "Range": f"{offset}-{offset + page_size - 1}",
        }
        resp = requests.get(
            f"{sb_url}/rest/v1/movies",
            headers=req_headers,
            params={
                "select": SELECT_FIELDS,
                "order": "release_year.desc,year_rank.asc",
            },
            timeout=30,
        )
        resp.raise_for_status()
        batch = resp.json()
        if not batch:
            break
        rows.extend(batch)
        if len(batch) < page_size:
            break
        offset += len(batch)
    return rows


def fetch_embeddings_batched(
    llm_url: str,
    embed_model: str,
    api_key: str,
    texts: Sequence[str],
    batch_size: int = 32,
) -> np.ndarray:
    """
    OpenAI互換 `{LOCAL_LLM_BASE_URL}/embeddings` をバッチ呼び出しして (N, D) 配列を返す。
    """
    vectors: list[list[float]] = []
    endpoint = f"{llm_url.rstrip('/')}/embeddings"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }

    total = len(texts)
    for start in range(0, total, batch_size):
        chunk = list(texts[start : start + batch_size])
        resp = requests.post(
            endpoint,
            headers=headers,
            json={
                "model": embed_model,
                "input": chunk,
            },
            timeout=120,
        )
        resp.raise_for_status()
        data = resp.json().get("data") or []
        # OpenAI互換仕様では index 順とは限らないため index でソート
        data_sorted = sorted(data, key=lambda item: int(item.get("index", 0)))
        if len(data_sorted) != len(chunk):
            raise RuntimeError(
                f"Embedding count mismatch: expected {len(chunk)}, got {len(data_sorted)}"
            )
        for item in data_sorted:
            vectors.append([float(x) for x in item["embedding"]])
        print(f"  -> Embeddings 取得進捗: {min(start + len(chunk), total)}/{total}件", flush=True)

    return np.asarray(vectors, dtype=np.float64)


def save_constellation_updates(
    sb_url: str,
    headers: dict[str, str],
    updates: Sequence[dict[str, Any]],
) -> int:
    """
    映画ごとに `similar_ids`, `map_x`, `map_y` を PATCH で保存する（全行一様キーで PGRST102 回避）。
    """
    saved = 0
    with requests.Session() as session:
        session.headers.update(headers)
        for idx, row in enumerate(updates, start=1):
            imdb_id = row["imdb_id"]
            payload = {
                "similar_ids": list(row["similar_ids"]),
                "map_x": round(float(row["map_x"]), 4),
                "map_y": round(float(row["map_y"]), 4),
            }
            resp = session.patch(
                f"{sb_url}/rest/v1/movies",
                params={"imdb_id": f"eq.{imdb_id}"},
                json=payload,
                timeout=30,
            )
            resp.raise_for_status()
            saved += 1
            if saved % 100 == 0 or saved == len(updates):
                print(f"  -> Supabase 保存進捗: {saved}/{len(updates)}件", flush=True)
    return saved


def build_constellation_payloads(
    movies: Sequence[Mapping[str, Any]],
    embeddings: np.ndarray,
    top_k: int = DEFAULT_TOP_K,
    genre_weight: float = DEFAULT_GENRE_WEIGHT,
) -> list[dict[str, Any]]:
    """
    映画一覧と埋め込み行列から、保存用ペイロード（imdb_id, similar_ids, map_x, map_y）を組み立てる純粋関数。
    """
    if not movies:
        return []
    imdb_ids = [str(m["imdb_id"]) for m in movies]
    genres_list = [m.get("genres") or [] for m in movies]
    unit_embeddings = l2_normalize_embeddings(embeddings)
    similar_lists = compute_top_k_similar_ids(
        imdb_ids,
        unit_embeddings,
        top_k=top_k,
        genres_list=genres_list,
        genre_weight=genre_weight,
    )
    projected = project_tsne_2d(unit_embeddings)
    coords = normalize_and_repel_coords(projected, low=5.0, high=95.0)

    payloads: list[dict[str, Any]] = []
    for i, imdb_id in enumerate(imdb_ids):
        payloads.append(
            {
                "imdb_id": imdb_id,
                "similar_ids": similar_lists[i],
                "map_x": round(float(coords[i, 0]), 4),
                "map_y": round(float(coords[i, 1]), 4),
            }
        )
    return payloads


def main() -> None:
    load_dotenv()
    parser = argparse.ArgumentParser(description="映画のEmbeddingから類似作品IDと2D星座マップ座標を生成・保存")
    parser.add_argument("--batch-size", type=int, default=32, help="Embedding API 1回のバッチ件数")
    parser.add_argument("--top-k", type=int, default=DEFAULT_TOP_K, help="保存する類似映画の件数")
    parser.add_argument("--genre-weight", type=float, default=DEFAULT_GENRE_WEIGHT, help="ジャンルJaccard再ランキングの重み")
    parser.add_argument("--dry-run", action="store_true", help="Supabaseへ保存せず先頭数件のみ表示")
    args = parser.parse_args()

    sb_url = normalize_supabase_url(os.getenv("SUPABASE_URL", ""))
    sb_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    llm_url = os.getenv("LOCAL_LLM_BASE_URL", "http://localhost:11434/v1")
    embed_model = os.getenv("LOCAL_EMBED_MODEL", DEFAULT_EMBED_MODEL).strip() or DEFAULT_EMBED_MODEL
    llm_key = os.getenv("LOCAL_LLM_API_KEY", "ollama")

    if not sb_url or not sb_key:
        raise SystemExit("エラー: SUPABASE_URL と SUPABASE_SERVICE_ROLE_KEY を設定してください。")

    headers = build_supabase_headers(sb_key)
    movies = fetch_all_movies(sb_url, headers)
    print(f"対象映画取得完了: {len(movies)}件（Embeddingモデル: {embed_model}）", flush=True)
    if not movies:
        return

    texts = [build_embedding_text(m) for m in movies]
    embeddings = fetch_embeddings_batched(
        llm_url=llm_url,
        embed_model=embed_model,
        api_key=llm_key,
        texts=texts,
        batch_size=max(1, args.batch_size),
    )

    payloads = build_constellation_payloads(
        movies,
        embeddings,
        top_k=max(1, args.top_k),
        genre_weight=args.genre_weight,
    )

    if args.dry_run:
        for item in payloads[:5]:
            print(f"[DRY-RUN] {item}", flush=True)
        print(f"[DRY-RUN] 合計 {len(payloads)}件の星座座標・類似IDを計算しました。", flush=True)
        return

    saved = save_constellation_updates(sb_url, headers, payloads)
    print(f"星座マップの同期が完了しました: {saved}件", flush=True)


if __name__ == "__main__":
    if sys.stdout.encoding != "utf-8":
        sys.stdout.reconfigure(encoding="utf-8")
    main()

