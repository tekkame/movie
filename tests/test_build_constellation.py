"""
build_constellation.py のコサイン類似度・PCA・座標正規化の単体テスト
"""

from __future__ import annotations

import unittest
from unittest.mock import MagicMock, patch

import numpy as np

from pipeline import build_constellation as bc


class TestBuildConstellation(unittest.TestCase):
    def test_compute_top_k_similar_ids_excludes_self_and_ranks_by_cosine(self) -> None:
        ids = ["ttA", "ttB", "ttC", "ttD"]
        embeddings = np.array(
            [
                [1.0, 0.0, 0.0],   # ttA
                [0.95, 0.05, 0.0], # ttB (closest to ttA)
                [0.5, 0.5, 0.0],   # ttC
                [-1.0, 0.0, 0.0],  # ttD (opposite)
            ],
            dtype=np.float64,
        )
        res = bc.compute_top_k_similar_ids(ids, embeddings, top_k=2)
        self.assertEqual(len(res), 4)
        self.assertEqual(res[0], ["ttB", "ttC"])
        self.assertNotIn("ttA", res[0])
        self.assertEqual(res[3][0], "ttC")
        self.assertNotIn("ttD", res[3])

    def test_compute_top_k_similar_ids_handles_small_or_zero_vectors(self) -> None:
        res_single = bc.compute_top_k_similar_ids(["tt1"], np.array([[1.0, 2.0]]), top_k=5)
        self.assertEqual(res_single, [[]])

        res_zero = bc.compute_top_k_similar_ids(
            ["tt1", "tt2"],
            np.array([[0.0, 0.0], [1.0, 0.0]]),
            top_k=5,
        )
        self.assertEqual(res_zero[0], ["tt2"])
        self.assertEqual(res_zero[1], ["tt1"])

    def test_project_pca_2d_and_normalize_and_repel_bounds(self) -> None:
        # 完全に重なった点を含む入力でも [5.0, 95.0] の範囲内に収まり、近接点が分離されること
        embeddings = np.array(
            [
                [1.0, 0.0, 0.0, 0.0],
                [1.0, 0.0, 0.0, 0.0],  # tt2 == tt1 (overlap test)
                [0.0, 1.0, 0.0, 0.0],
                [-1.0, -1.0, 0.5, 0.0],
                [0.2, -0.8, 0.9, 0.1],
            ],
            dtype=np.float64,
        )
        pca = bc.project_pca_2d(embeddings)
        self.assertEqual(pca.shape, (5, 2))

        coords = bc.normalize_and_repel_coords(pca, low=5.0, high=95.0, min_dist=2.0, iterations=30)
        self.assertEqual(coords.shape, (5, 2))
        self.assertTrue(np.all(coords >= 5.0))
        self.assertTrue(np.all(coords <= 95.0))
        dist_01 = float(np.linalg.norm(coords[0] - coords[1]))
        self.assertGreater(dist_01, 0.05)

    def test_build_constellation_payloads_end_to_end(self) -> None:
        movies = [
            {"imdb_id": f"tt{i}", "title_ja": f"映画{i}", "genres": ["Drama"]}
            for i in range(7)
        ]
        rng = np.random.default_rng(42)
        embs = rng.normal(size=(7, 16))
        payloads = bc.build_constellation_payloads(movies, embs, top_k=5)
        self.assertEqual(len(payloads), 7)
        for idx, p in enumerate(payloads):
            self.assertEqual(p["imdb_id"], f"tt{idx}")
            self.assertEqual(len(p["similar_ids"]), 5)
            self.assertNotIn(p["imdb_id"], p["similar_ids"])
            self.assertGreaterEqual(p["map_x"], 5.0)
            self.assertLessEqual(p["map_x"], 95.0)
            self.assertGreaterEqual(p["map_y"], 5.0)
            self.assertLessEqual(p["map_y"], 95.0)

    def test_fetch_all_movies_paginates_past_1000(self) -> None:
        page1 = [{"imdb_id": f"tt{i:04d}"} for i in range(1000)]
        page2 = [{"imdb_id": "tt1000"}, {"imdb_id": "tt1001"}]

        r1 = MagicMock()
        r1.raise_for_status = MagicMock()
        r1.json.return_value = page1
        r2 = MagicMock()
        r2.raise_for_status = MagicMock()
        r2.json.return_value = page2

        with patch.object(bc.requests, "get", side_effect=[r1, r2]) as mock_get:
            rows = bc.fetch_all_movies("https://demo.supabase.co", {"apikey": "k"}, page_size=1000)

        self.assertEqual(len(rows), 1002)
        self.assertEqual(mock_get.call_count, 2)

    def test_build_embedding_text_uses_clustering_prefix_and_rich_fields(self) -> None:
        movie = {
            "imdb_id": "tt0816692",
            "title_en": "Interstellar",
            "title_ja": "インターステラー",
            "genres": ["Adventure", "Sci-Fi"],
            "director": "Christopher Nolan",
            "mood_tags": ["重厚サスペンス", "余韻ドラマ"],
            "ai_catchcopy": "宇宙の謎を解き明かす169分の冒険",
            "overview_en": "A team of explorers travel through a wormhole in space.",
            "overview_ja": "近未来の地球...",
            "release_year": 2014,
            "country": "United States",
        }
        text = bc.build_embedding_text(movie)
        self.assertTrue(text.startswith("clustering: "))
        self.assertIn("Title: Interstellar (インターステラー)", text)
        self.assertIn("Genres: Adventure, Sci-Fi", text)
        self.assertIn("Director: Christopher Nolan", text)
        self.assertIn("Mood: 重厚サスペンス, 余韻ドラマ", text)
        self.assertIn("Catchcopy: 宇宙の謎を解き明かす169分の冒険", text)
        self.assertIn("Overview: A team of explorers travel through a wormhole in space.", text)

        movie_ja_only = {
            "imdb_id": "tt0000001",
            "title_ja": "テスト映画",
            "director": "不明",
            "genres": ["Drama"],
            "overview_ja": "日本語あらすじ",
        }
        text_ja = bc.build_embedding_text(movie_ja_only)
        self.assertTrue(text_ja.startswith("clustering: "))
        self.assertNotIn("不明", text_ja)
        self.assertIn("Overview: 日本語あらすじ", text_ja)

    def test_l2_normalize_and_genre_overlap_rerank_prevents_cross_genre_neighbors(self) -> None:
        embs = np.array(
            [
                [3.0, 4.0, 0.0],     # origin (norm 5) -> unit [0.6, 0.8, 0.0]
                [0.61, 0.79, 0.05],  # slightly higher raw cosine, but wrong genre
                [0.58, 0.80, 0.14],  # slightly lower cosine, but shares Horror genre
                [0.0, 0.0, 0.0],     # zero vector edge case
            ],
            dtype=np.float64,
        )
        unit = bc.l2_normalize_embeddings(embs)
        self.assertAlmostEqual(float(np.linalg.norm(unit[0])), 1.0, places=6)
        self.assertAlmostEqual(float(np.linalg.norm(unit[3])), 0.0, places=6)

        ids = ["tt_origin", "tt_cross_genre", "tt_same_genre", "tt_zero"]
        genres = [["Horror"], ["Drama", "Crime"], ["Horror", "Thriller"], ["Drama"]]

        # Without genre rerank, raw cosine puts tt_cross_genre first
        no_rerank = bc.compute_top_k_similar_ids(ids, unit, top_k=2, genres_list=None)
        self.assertEqual(no_rerank[0][0], "tt_cross_genre")

        # With genre Jaccard rerank, tt_same_genre wins
        with_rerank = bc.compute_top_k_similar_ids(
            ids, unit, top_k=2, genres_list=genres, genre_weight=0.15
        )
        self.assertEqual(with_rerank[0][0], "tt_same_genre")

    def test_project_tsne_2d_preserves_clusters_and_normalizes_to_bounds(self) -> None:
        rng = np.random.default_rng(123)
        cluster_a = rng.normal(loc=0.0, scale=0.05, size=(12, 16))
        cluster_a[:, 0] += 3.0
        cluster_b = rng.normal(loc=0.0, scale=0.05, size=(12, 16))
        cluster_b[:, 1] += 3.0
        cluster_b[:, 0] -= 2.0
        embs = np.vstack([cluster_a, cluster_b])

        proj_1 = bc.project_tsne_2d(embs, pca_dims=16, perplexity=5.0, n_iter=150)
        proj_2 = bc.project_tsne_2d(embs, pca_dims=16, perplexity=5.0, n_iter=150)
        self.assertEqual(proj_1.shape, (24, 2))
        self.assertTrue(np.all(np.isfinite(proj_1)))
        np.testing.assert_allclose(proj_1, proj_2, atol=1e-9)

        # Raw t-SNE should tightly group intra-cluster points relative to inter-cluster distance
        raw_ca = np.mean(proj_1[:12], axis=0)
        raw_cb = np.mean(proj_1[12:], axis=0)
        raw_inter = float(np.linalg.norm(raw_ca - raw_cb))
        raw_intra_a = float(np.mean(np.linalg.norm(proj_1[:12] - raw_ca, axis=1)))
        raw_intra_b = float(np.mean(np.linalg.norm(proj_1[12:] - raw_cb, axis=1)))
        self.assertGreater(raw_inter, (raw_intra_a + raw_intra_b) * 2.0)

        coords = bc.normalize_and_repel_coords(proj_1, low=5.0, high=95.0, min_dist=1.6, iterations=24)
        self.assertTrue(np.all(coords >= 5.0))
        self.assertTrue(np.all(coords <= 95.0))

        # After normalization + repulsion, every point remains closer to its own cluster centroid
        centroid_a = np.mean(coords[:12], axis=0)
        centroid_b = np.mean(coords[12:], axis=0)
        inter_dist = float(np.linalg.norm(centroid_a - centroid_b))
        intra_a = float(np.mean(np.linalg.norm(coords[:12] - centroid_a, axis=1)))
        intra_b = float(np.mean(np.linalg.norm(coords[12:] - centroid_b, axis=1)))
        self.assertGreater(inter_dist, intra_a + intra_b)
        for pt in coords[:12]:
            self.assertLess(float(np.linalg.norm(pt - centroid_a)), float(np.linalg.norm(pt - centroid_b)))
        for pt in coords[12:]:
            self.assertLess(float(np.linalg.norm(pt - centroid_b)), float(np.linalg.norm(pt - centroid_a)))

    def test_build_constellation_payloads_default_top_k_10(self) -> None:
        movies = [
            {"imdb_id": f"tt{i:02d}", "title_en": f"Movie {i}", "genres": ["Sci-Fi"]}
            for i in range(14)
        ]
        rng = np.random.default_rng(7)
        embs = rng.normal(size=(14, 16))
        payloads = bc.build_constellation_payloads(movies, embs)
        self.assertEqual(len(payloads), 14)
        for p in payloads:
            self.assertEqual(len(p["similar_ids"]), 10)
            self.assertNotIn(p["imdb_id"], p["similar_ids"])
            self.assertGreaterEqual(p["map_x"], 5.0)
            self.assertLessEqual(p["map_x"], 95.0)
            self.assertGreaterEqual(p["map_y"], 5.0)
            self.assertLessEqual(p["map_y"], 95.0)


if __name__ == "__main__":
    unittest.main()

