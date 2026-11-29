"""
Core Cinema Archive - スコアリング & 年別ハイブリッド26本選出ロジック
"""

from __future__ import annotations

import math
import re
from typing import Any


# 各年26本のうち、総合上位12本を除いた基本ジャンル・地域代表枠（8本）
GENRE_PICK_BUCKETS: list[tuple[str, int]] = [
    ("ホラー・スリラー枠", 2),
    ("SF・アクション枠", 2),
    ("非英語圏枠", 2),
    ("犯罪・ミステリー・コメディ枠", 2),
]

CULT_PICK_CATEGORY = "観客カルト枠"
CULT_PICK_QUOTA = 3
JP_LIVE_PICK_CATEGORY = "邦画実写枠"
JP_LIVE_PICK_QUOTA = 2
JP_ANIME_PICK_CATEGORY = "日本アニメ枠"
JP_ANIME_PICK_QUOTA = 1
JAPAN_PICK_CATEGORY = JP_LIVE_PICK_CATEGORY
JAPAN_PICK_QUOTA = JP_LIVE_PICK_QUOTA + JP_ANIME_PICK_QUOTA

CLASSIC_NON_EN_CATEGORY = "邦画・非英語圏クラシック枠"
OSCAR_BEST_PICTURE_CATEGORY = "オスカー作品賞枠"
FAVORITE_DIRECTOR_CATEGORY = "推し監督枠"
OSCAR_MIN_IMDB_RATING = 7.3

# 1980〜2026年（第52回〜第98回）アカデミー賞「作品賞」受賞作 IMDb ID 一覧
OSCAR_BEST_PICTURE_IMDB_IDS: dict[str, str] = {
    "tt0079417": "Kramer vs. Kramer (1979 / 52nd)",
    "tt0081283": "Ordinary People (1980 / 53rd)",
    "tt0082158": "Chariots of Fire (1981 / 54th)",
    "tt0083987": "Gandhi (1982 / 55th)",
    "tt0086425": "Terms of Endearment (1983 / 56th)",
    "tt0086879": "Amadeus (1984 / 57th)",
    "tt0089755": "Out of Africa (1985 / 58th)",
    "tt0091763": "Platoon (1986 / 59th)",
    "tt0093389": "The Last Emperor (1987 / 60th)",
    "tt0095953": "Rain Man (1988 / 61st)",
    "tt0097239": "Driving Miss Daisy (1989 / 62nd)",
    "tt0099348": "Dances with Wolves (1990 / 63rd)",
    "tt0102926": "The Silence of the Lambs (1991 / 64th)",
    "tt0105695": "Unforgiven (1992 / 65th)",
    "tt0108052": "Schindler's List (1993 / 66th)",
    "tt0109830": "Forrest Gump (1994 / 67th)",
    "tt0112573": "Braveheart (1995 / 68th)",
    "tt0116209": "The English Patient (1996 / 69th)",
    "tt0120338": "Titanic (1997 / 70th)",
    "tt0138097": "Shakespeare in Love (1998 / 71st)",
    "tt0169547": "American Beauty (1999 / 72nd)",
    "tt0172495": "Gladiator (2000 / 73rd)",
    "tt0268978": "A Beautiful Mind (2001 / 74th)",
    "tt0299658": "Chicago (2002 / 75th)",
    "tt0167260": "The Lord of the Rings: The Return of the King (2003 / 76th)",
    "tt0405159": "Million Dollar Baby (2004 / 77th)",
    "tt0375679": "Crash (2005 / 78th)",
    "tt0407887": "The Departed (2006 / 79th)",
    "tt0477348": "No Country for Old Men (2007 / 80th)",
    "tt1010048": "Slumdog Millionaire (2008 / 81st)",
    "tt0887912": "The Hurt Locker (2008-2009 / 82nd)",
    "tt1504320": "The King's Speech (2010 / 83rd)",
    "tt1655442": "The Artist (2011 / 84th)",
    "tt1024648": "Argo (2012 / 85th)",
    "tt2024544": "12 Years a Slave (2013 / 86th)",
    "tt2562232": "Birdman (2014 / 87th)",
    "tt1895587": "Spotlight (2015 / 88th)",
    "tt4975722": "Moonlight (2016 / 89th)",
    "tt5580390": "The Shape of Water (2017 / 90th)",
    "tt6966692": "Green Book (2018 / 91st)",
    "tt6751668": "Parasite (2019 / 92nd)",
    "tt9770150": "Nomadland (2020 / 93rd)",
    "tt10366460": "CODA (2021 / 94th)",
    "tt6710474": "Everything Everywhere All at Once (2022 / 95th)",
    "tt15398776": "Oppenheimer (2023 / 96th)",
    "tt28607951": "Anora (2024 / 97th)",
    "tt30144839": "One Battle After Another (2025 / 98th)",
}

HORROR_THRILLER_GENRES = {"Horror", "Thriller"}
SCIFI_ACTION_GENRES = {"Sci-Fi", "Action", "Adventure", "Fantasy"}
CRIME_MYSTERY_COMEDY_GENRES = {"Crime", "Mystery", "Comedy"}


def parse_awards_bonus(awards_text: str | None) -> float:
    """
    OMDb API の Awards 文字列から映画賞ボーナス（0.0〜10.0点）を算出する。
    例: "Won 4 Oscars. 38 wins & 72 nominations total"
    """
    if not awards_text or awards_text.strip().upper() == "N/A":
        return 0.0

    text = awards_text.strip()
    lower = text.lower()

    # アカデミー賞・三大映画祭（カンヌ/ヴェネツィア/ベルリン）受賞
    if re.search(r"won\s+\d+\s+oscar", lower) or any(
        kw in lower for kw in ("palme d'or", "golden lion", "golden bear")
    ):
        return 10.0

    # アカデミー賞ノミネート・BAFTA受賞・ゴールデングローブ受賞
    if re.search(r"nominated\s+for\s+\d+\s+oscar", lower) or re.search(
        r"won\s+\d+\s+(bafta|golden globe)", lower
    ):
        return 5.0

    # 総受賞数による加点
    wins_match = re.search(r"(\d+)\s+win", lower)
    total_wins = int(wins_match.group(1)) if wins_match else 0
    if total_wins >= 15:
        return 4.0
    if total_wins >= 5:
        return 2.5
    if total_wins >= 1:
        return 1.0

    return 0.0


def compute_composite_score(
    imdb_rating: float | None,
    metascore: int | None,
    rt_score: int | None,
    awards_bonus: float = 0.0,
    imdb_votes: int | None = None,
) -> float:
    """
    批評家評価（最大50点）＋観客評価（最大40点）＋映画賞ボーナス（最大10点）
    の100点満点合成スコアを返す。
    - 批評家スコアが両方欠損している作品のうち、投票数が 80,000 未満のローカル偏重作品は
      信頼度ペナルティ（×0.82）を適用して不当な上位独占を防ぐ。
    - 逆に世界的ヒット（25万票以上）や批評家絶賛作（RT>=90 かつ Meta>=80）には
      僅かな浸透・完成度ボーナス（最大+2.5点、imdb_votes 指定時のみ）を加味する。
    """
    audience_100 = float(imdb_rating) * 10.0 if imdb_rating is not None else 0.0
    awards = max(0.0, min(10.0, float(awards_bonus)))

    critic_scores = [float(s) for s in (metascore, rt_score) if s is not None]
    if critic_scores:
        critic_100 = sum(critic_scores) / len(critic_scores)
        base_score = critic_100 * 0.50 + audience_100 * 0.40
    else:
        # 批評家スコア欠損時のフォールバック（極端な過大評価を防ぎつつ名作を救済）
        base_score = (audience_100 * 0.90) * 0.97
        if imdb_votes is not None and int(imdb_votes) < 80000:
            # 国際的な批評家スコアが一切なく投票数も少ないローカル偏重作品の偏りを抑制
            base_score *= 0.82

    # 世界的ヒット・批評家絶賛の浸透ボーナス（既存単体テストの後方互換性のため imdb_votes 指定時のみ）
    reach_bonus = 0.0
    if imdb_votes is not None:
        votes = int(imdb_votes)
        if votes >= 500000:
            reach_bonus += 1.5
        elif votes >= 250000:
            reach_bonus += 1.0
        if metascore is not None and rt_score is not None and metascore >= 80 and rt_score >= 90:
            reach_bonus += 1.0

    score = base_score + awards + reach_bonus
    return round(min(100.0, max(0.0, score)), 2)


INDIAN_LANGUAGE_CODES = {"hi", "ta", "te", "ml", "kn", "pa", "mr", "gu", "bn"}
INDIAN_LANGUAGE_NAMES = {
    "hindi",
    "tamil",
    "telugu",
    "malayalam",
    "kannada",
    "punjabi",
    "marathi",
    "bengali",
}


def is_indian_movie(c: dict[str, Any]) -> bool:
    """
    製作国または原語・主要言語からインド映画かどうかを判定する。
    """
    country = str(c.get("country") or "").strip().lower()
    if country and country != "n/a":
        countries = [part.strip() for part in country.split(",")]
        if any(part == "india" or "india" in part for part in countries):
            return True

    orig_lang = str(c.get("original_language") or "").strip().lower()
    if orig_lang and orig_lang != "n/a":
        first_orig = orig_lang.split(",")[0].strip()
        if first_orig in INDIAN_LANGUAGE_CODES or first_orig in INDIAN_LANGUAGE_NAMES:
            return True

    lang = str(c.get("language") or "").strip().lower()
    if lang and lang != "n/a":
        first_lang = lang.split(",")[0].strip()
        if first_lang in INDIAN_LANGUAGE_CODES or first_lang in INDIAN_LANGUAGE_NAMES:
            return True

    return False


def is_japanese_movie(c: dict[str, Any]) -> bool:
    """
    原語・主要言語が日本語('ja'/'japanese')、または原語情報がない場合に先頭製作国が'Japan'かを判定する。
    ハリウッド映画の「United States, Japan」共同製作表記で英語作品が日本映画枠に誤爆するのを防ぐ。
    """
    orig_lang = str(c.get("original_language") or "").strip().lower()
    if orig_lang and orig_lang != "n/a":
        first_orig = orig_lang.split(",")[0].strip()
        if first_orig in ("ja", "japanese"):
            return True
        # original_language が明示的に日本語以外（例: 'en', 'ko'）なら日本映画ではない
        return False

    lang = str(c.get("language") or "").strip().lower()
    if lang and lang != "n/a":
        first_lang = lang.split(",")[0].strip()
        if first_lang in ("ja", "japanese"):
            return True
        return False

    country = str(c.get("country") or "").strip().lower()
    if country and country != "n/a":
        countries = [part.strip() for part in country.split(",") if part.strip()]
        if countries and countries[0] == "japan":
            return True

    return False


def is_animation_movie(c: dict[str, Any]) -> bool:
    """genres に Animation（大文字小文字不問）が含まれるかを判定する。"""
    genres = c.get("genres") or []
    return any(str(g).strip().lower() == "animation" for g in genres)


def compute_cult_score(imdb_rating: float | None, imdb_votes: int | None) -> float:
    """
    観客カルト枠用スコア: Metascore・映画賞を使わず IMDb評価と投票数のみで算出。
      cult_score = imdb_rating * 10 + min(15.0, math.log10(imdb_votes) * 3.0)
    """
    rating = float(imdb_rating or 0.0)
    votes = max(1, int(imdb_votes or 0))
    return rating * 10.0 + min(15.0, math.log10(votes) * 3.0)


def compute_jp_score(imdb_rating: float | None, imdb_votes: int | None) -> float:
    """
    日本映画枠用スコア（主にアニメ・一般比較用）: 海外Metascoreの低さで不当に落ちないよう IMDb評価と投票数で算出。
      jp_score = imdb_rating * 10 + min(10.0, math.log10(max(imdb_votes, 1)) * 2.0)
    """
    rating = float(imdb_rating or 0.0)
    votes = max(1, int(imdb_votes or 0))
    return rating * 10.0 + min(10.0, math.log10(votes) * 2.0)


def compute_jp_live_score(imdb_rating: float | None, imdb_votes: int | None) -> float:
    """
    邦画実写枠用スコア: 英語圏での投票数の少なさ（1,500〜数千票規模の名作）で過度に不利にならないよう
    評価重視（投票数補正を最大8.0点・係数1.6）で算出する。
      jp_live_score = imdb_rating * 10 + min(8.0, math.log10(max(imdb_votes, 1)) * 1.6)
    """
    rating = float(imdb_rating or 0.0)
    votes = max(1, int(imdb_votes or 0))
    return rating * 10.0 + min(8.0, math.log10(votes) * 1.6)


def _is_non_english(movie: dict[str, Any]) -> bool:
    lang = (movie.get("original_language") or movie.get("language") or "").strip().lower()
    if not lang or lang == "n/a":
        return False
    # TMDBのISOコード（ja, ko, fr等）またはOMDbの言語文字列（"Japanese, English"等）両対応
    first_lang = lang.split(",")[0].strip()
    return first_lang not in ("en", "english")


def _matches_bucket(movie: dict[str, Any], bucket_name: str) -> bool:
    genres = set(movie.get("genres") or [])
    if bucket_name == "ホラー・スリラー枠":
        return bool(genres & HORROR_THRILLER_GENRES)
    if bucket_name == "SF・アクション枠":
        return bool(genres & SCIFI_ACTION_GENRES)
    if bucket_name == "非英語圏枠":
        return _is_non_english(movie)
    if bucket_name == "犯罪・ミステリー・コメディ枠":
        return bool(genres & CRIME_MYSTERY_COMEDY_GENRES)
    return False


def select_yearly_top25(
    candidates: list[dict[str, Any]],
    target_count: int = 26,
    top_n: int = 12,
    max_indian_per_year: int = 2,
    cult_quota: int = CULT_PICK_QUOTA,
    jp_live_quota: int = JP_LIVE_PICK_QUOTA,
    jp_anime_quota: int = JP_ANIME_PICK_QUOTA,
    japan_quota: int | None = None,
) -> list[dict[str, Any]]:
    """
    1年分の候補リストから、総合上位12本＋既存ジャンル代表枠8本＋
    観客カルト枠3本＋邦画実写枠2本＋日本アニメ枠1本のハイブリッド編成で最大26本を選出し、
    year_rank (1..26) を付与して返す。
    - is_manual_pick == True の作品は年別TOP26へ無条件で優先選出する。
    - 1年の中でインド映画（is_indian_movie）は合計最大 max_indian_per_year 本までに制限する。
    - 後方互換性のため japan_quota が明示指定された場合（例: 0）は邦画実写枠・日本アニメ枠を制御する。
    """
    if japan_quota is not None:
        if japan_quota <= 0:
            jp_live_quota = 0
            jp_anime_quota = 0
        else:
            jp_live_quota = min(JP_LIVE_PICK_QUOTA, japan_quota)
            jp_anime_quota = max(0, japan_quota - jp_live_quota)

    scored: list[dict[str, Any]] = []
    for item in candidates:
        m = dict(item)
        if "awards_bonus" not in m or m["awards_bonus"] is None:
            m["awards_bonus"] = parse_awards_bonus(m.get("awards_text"))
        if "composite_score" not in m or m["composite_score"] is None:
            m["composite_score"] = compute_composite_score(
                imdb_rating=m.get("imdb_rating"),
                metascore=m.get("metascore"),
                rt_score=m.get("rt_score"),
                awards_bonus=m["awards_bonus"],
                imdb_votes=m.get("imdb_votes"),
            )
        scored.append(m)

    # 総合スコア降順（同点時は投票数降順）
    scored.sort(
        key=lambda x: (float(x["composite_score"]), int(x.get("imdb_votes") or 0)),
        reverse=True,
    )

    selected: list[dict[str, Any]] = []
    selected_ids: set[str] = set()
    indian_count = 0

    def _can_pick(movie: dict[str, Any], allow_over_indian_cap: bool = False) -> bool:
        if movie["imdb_id"] in selected_ids:
            return False
        if not allow_over_indian_cap and is_indian_movie(movie) and indian_count >= max_indian_per_year:
            return False
        return True

    def _add_selected(movie: dict[str, Any], slot: str, category: str) -> None:
        nonlocal indian_count
        entry = dict(movie)
        entry["selection_slot"] = slot
        entry["selection_category"] = category
        selected.append(entry)
        selected_ids.add(entry["imdb_id"])
        if is_indian_movie(entry):
            indian_count += 1

    # 0. manual_picks.txt 指定作品を無条件で優先確保
    manual_picks = [m for m in scored if m.get("is_manual_pick") is True]
    for movie in manual_picks:
        if len(selected) >= target_count:
            break
        if movie["imdb_id"] in selected_ids:
            continue
        _add_selected(movie, "genre_pick", "注目・代表ピックアップ")

    # 1. 総合上位12本を確定（インド映画は年間 max_indian_per_year 本まで）
    top12_count = sum(1 for m in selected if m.get("selection_slot") == "top12")
    for movie in scored:
        if len(selected) >= target_count or top12_count >= top_n:
            break
        if not _can_pick(movie):
            continue
        _add_selected(movie, "top12", "総合TOP12")
        top12_count += 1

    # 2. 既存ジャンル・非英語圏代表枠（8本）を補完
    remaining_pool = [m for m in scored if m["imdb_id"] not in selected_ids]

    for bucket_name, quota in GENRE_PICK_BUCKETS:
        picked_in_bucket = 0
        for movie in remaining_pool:
            if len(selected) >= target_count or picked_in_bucket >= quota:
                break
            if not _can_pick(movie):
                continue
            if _matches_bucket(movie, bucket_name):
                _add_selected(movie, "genre_pick", bucket_name)
                picked_in_bucket += 1

    # 3. 🔥 観客カルト人気枠（3本）
    # Metascoreや映画賞を一切使わず、未選出候補（imdb_votes >= 30,000 かつ imdb_rating >= 7.0）から
    # cult_score 上位 cult_quota 本を選出（インド映画上限キャップは継続）
    if cult_quota > 0 and len(selected) < target_count:
        cult_pool = [
            m
            for m in scored
            if m["imdb_id"] not in selected_ids
            and int(m.get("imdb_votes") or 0) >= 30000
            and float(m.get("imdb_rating") or 0.0) >= 7.0
        ]
        cult_pool.sort(
            key=lambda x: (
                compute_cult_score(x.get("imdb_rating"), x.get("imdb_votes")),
                int(x.get("imdb_votes") or 0),
                float(x.get("imdb_rating") or 0.0),
            ),
            reverse=True,
        )
        picked_cult = 0
        for movie in cult_pool:
            if len(selected) >= target_count or picked_cult >= cult_quota:
                break
            if not _can_pick(movie):
                continue
            _add_selected(movie, "genre_pick", CULT_PICK_CATEGORY)
            picked_cult += 1

    # 4a. 🇯🇵 邦画実写枠（2本）
    # 未選出候補のうち、日本映画（原語 ja 優先）かつ Animation を含まない作品から
    # 評価重視の jp_live_score 上位 jp_live_quota 本を選出
    if jp_live_quota > 0 and len(selected) < target_count:
        jp_live_pool = [
            m
            for m in scored
            if m["imdb_id"] not in selected_ids
            and is_japanese_movie(m)
            and not is_animation_movie(m)
        ]
        jp_live_pool.sort(
            key=lambda x: (
                compute_jp_live_score(x.get("imdb_rating"), x.get("imdb_votes")),
                float(x.get("imdb_rating") or 0.0),
                int(x.get("imdb_votes") or 0),
            ),
            reverse=True,
        )
        picked_jp_live = 0
        for movie in jp_live_pool:
            if len(selected) >= target_count or picked_jp_live >= jp_live_quota:
                break
            if not _can_pick(movie):
                continue
            _add_selected(movie, "genre_pick", JP_LIVE_PICK_CATEGORY)
            picked_jp_live += 1

    # 4b. 🎌 日本アニメ枠（1本）
    # 未選出候補のうち、日本映画かつ Animation ジャンルを含む作品から上位 jp_anime_quota 本を選出
    if jp_anime_quota > 0 and len(selected) < target_count:
        jp_anime_pool = [
            m
            for m in scored
            if m["imdb_id"] not in selected_ids
            and is_japanese_movie(m)
            and is_animation_movie(m)
        ]
        jp_anime_pool.sort(
            key=lambda x: (
                compute_jp_score(x.get("imdb_rating"), x.get("imdb_votes")),
                int(x.get("imdb_votes") or 0),
                float(x.get("imdb_rating") or 0.0),
            ),
            reverse=True,
        )
        picked_jp_anime = 0
        for movie in jp_anime_pool:
            if len(selected) >= target_count or picked_jp_anime >= jp_anime_quota:
                break
            if not _can_pick(movie):
                continue
            _add_selected(movie, "genre_pick", JP_ANIME_PICK_CATEGORY)
            picked_jp_anime += 1

    # 5. もし枠に空きが残った場合は総合スコア次点から補充
    for movie in scored:
        if len(selected) >= target_count:
            break
        if not _can_pick(movie):
            continue
        _add_selected(movie, "genre_pick", "総合次点枠")

    # 6. 非インド映画だけでは target_count に達しない極端なケースのみキャップを緩めて補充
    if len(selected) < target_count:
        for movie in scored:
            if len(selected) >= target_count:
                break
            if not _can_pick(movie, allow_over_indian_cap=True):
                continue
            _add_selected(movie, "genre_pick", "総合次点枠")

    # 最終表示順: 総合TOP12をスコア順 → ジャンル代表枠・ピックアップをスコア順
    selected.sort(
        key=lambda x: (
            0 if x["selection_slot"] == "top12" else 1,
            -float(x["composite_score"]),
            -int(x.get("imdb_votes") or 0),
        )
    )
    for idx, entry in enumerate(selected, start=1):
        entry["year_rank"] = idx

    return selected


def target_count_for_year(year: int) -> int:
    """年代別の標準収録目標本数を返す（1950〜1979年は5本、1980年〜現在は26本）。"""
    return 5 if 1950 <= int(year) <= 1979 else 26


def select_yearly_classic_top5(
    candidates: list[dict[str, Any]],
    target_count: int = 5,
    top_n: int = 3,
    cult_quota: int = 1,
    non_en_quota: int = 1,
    max_indian_per_year: int = 1,
) -> list[dict[str, Any]]:
    """
    1950〜1979年「映画史殿堂クラシック」向けの年別5本選出ロジック:
      - 総合TOP3 (`selection_slot = 'top12'`, `selection_category = '総合TOP12'`)
      - 🔥 観客カルト枠 1本 (`selection_slot = 'genre_pick'`, `selection_category = '観客カルト枠'`)
      - 🇯🇵 邦画・非英語圏クラシック枠 1本 (`selection_slot = 'genre_pick'`, `selection_category = '邦画・非英語圏クラシック枠'`)
    """
    scored: list[dict[str, Any]] = []
    for item in candidates:
        m = dict(item)
        if "awards_bonus" not in m or m["awards_bonus"] is None:
            m["awards_bonus"] = parse_awards_bonus(m.get("awards_text"))
        if "composite_score" not in m or m["composite_score"] is None:
            m["composite_score"] = compute_composite_score(
                imdb_rating=m.get("imdb_rating"),
                metascore=m.get("metascore"),
                rt_score=m.get("rt_score"),
                awards_bonus=m["awards_bonus"],
                imdb_votes=m.get("imdb_votes"),
            )
        scored.append(m)

    scored.sort(
        key=lambda x: (float(x["composite_score"]), int(x.get("imdb_votes") or 0)),
        reverse=True,
    )

    selected: list[dict[str, Any]] = []
    selected_ids: set[str] = set()
    indian_count = 0

    def _can_pick(movie: dict[str, Any], allow_over_indian_cap: bool = False) -> bool:
        if movie["imdb_id"] in selected_ids:
            return False
        if not allow_over_indian_cap and is_indian_movie(movie) and indian_count >= max_indian_per_year:
            return False
        return True

    def _add_selected(movie: dict[str, Any], slot: str, category: str) -> None:
        nonlocal indian_count
        entry = dict(movie)
        entry["selection_slot"] = slot
        entry["selection_category"] = category
        selected.append(entry)
        selected_ids.add(entry["imdb_id"])
        if is_indian_movie(entry):
            indian_count += 1

    # 0. manual_picks.txt 指定作品を優先確保
    for movie in scored:
        if movie.get("is_manual_pick") is True:
            if len(selected) >= target_count:
                break
            if movie["imdb_id"] not in selected_ids:
                _add_selected(movie, "genre_pick", "注目・代表ピックアップ")

    # 1. 総合TOP3
    top_count = sum(1 for m in selected if m.get("selection_slot") == "top12")
    for movie in scored:
        if len(selected) >= target_count or top_count >= top_n:
            break
        if not _can_pick(movie):
            continue
        _add_selected(movie, "top12", "総合TOP12")
        top_count += 1

    # 2. 🔥 観客カルト枠 1本（投票数とIMDb評価重視）
    if cult_quota > 0 and len(selected) < target_count:
        cult_pool = [
            m
            for m in scored
            if m["imdb_id"] not in selected_ids
            and int(m.get("imdb_votes") or 0) >= 15000
            and float(m.get("imdb_rating") or 0.0) >= 7.0
        ]
        cult_pool.sort(
            key=lambda x: (
                compute_cult_score(x.get("imdb_rating"), x.get("imdb_votes")),
                int(x.get("imdb_votes") or 0),
                float(x.get("imdb_rating") or 0.0),
            ),
            reverse=True,
        )
        picked_cult = 0
        for movie in cult_pool:
            if len(selected) >= target_count or picked_cult >= cult_quota:
                break
            if not _can_pick(movie):
                continue
            _add_selected(movie, "genre_pick", CULT_PICK_CATEGORY)
            picked_cult += 1

    # 3. 🇯🇵 邦画・非英語圏クラシック枠 1本（日本映画を僅かに優遇しつつ非英語圏の名作を選出）
    if non_en_quota > 0 and len(selected) < target_count:
        non_en_pool = [
            m
            for m in scored
            if m["imdb_id"] not in selected_ids
            and (is_japanese_movie(m) or _is_non_english(m))
        ]
        non_en_pool.sort(
            key=lambda x: (
                float(x["composite_score"]) + (3.0 if is_japanese_movie(x) else 0.0),
                compute_jp_live_score(x.get("imdb_rating"), x.get("imdb_votes")),
                int(x.get("imdb_votes") or 0),
            ),
            reverse=True,
        )
        picked_non_en = 0
        for movie in non_en_pool:
            if len(selected) >= target_count or picked_non_en >= non_en_quota:
                break
            if not _can_pick(movie):
                continue
            _add_selected(movie, "genre_pick", CLASSIC_NON_EN_CATEGORY)
            picked_non_en += 1

    # 4. 残り枠があれば総合スコア次点から補充
    for movie in scored:
        if len(selected) >= target_count:
            break
        if not _can_pick(movie):
            continue
        _add_selected(movie, "genre_pick", "総合次点枠")

    if len(selected) < target_count:
        for movie in scored:
            if len(selected) >= target_count:
                break
            if not _can_pick(movie, allow_over_indian_cap=True):
                continue
            _add_selected(movie, "genre_pick", "総合次点枠")

    selected.sort(
        key=lambda x: (
            0 if x["selection_slot"] == "top12" else 1,
            -float(x["composite_score"]),
            -int(x.get("imdb_votes") or 0),
        )
    )
    for idx, entry in enumerate(selected, start=1):
        entry["year_rank"] = idx

    return selected


def select_yearly_movies(
    candidates: list[dict[str, Any]],
    year: int,
    max_indian_per_year: int = 2,
) -> list[dict[str, Any]]:
    """年代に応じて 1950〜1979年は5本枠、1980年〜現在は26本枠で自動選出する。"""
    if 1950 <= int(year) <= 1979:
        return select_yearly_classic_top5(candidates, target_count=5, max_indian_per_year=1)
    return select_yearly_top25(candidates, target_count=26, top_n=12, max_indian_per_year=max_indian_per_year)


def is_eligible_oscar_best_picture(
    movie: dict[str, Any],
    min_imdb_rating: float = OSCAR_MIN_IMDB_RATING,
) -> bool:
    """アカデミー賞作品賞受賞作のうち IMDb >= 7.3 を満たすもののみ収録対象にする。"""
    iid = str(movie.get("imdb_id") or "").strip()
    if iid not in OSCAR_BEST_PICTURE_IMDB_IDS:
        return False
    rating = movie.get("imdb_rating")
    if rating is None:
        return False
    return float(rating) >= min_imdb_rating


def select_yearly_top26(
    candidates: list[dict[str, Any]],
    target_count: int = 26,
    top_n: int = 12,
    max_indian_per_year: int = 2,
    cult_quota: int = CULT_PICK_QUOTA,
    jp_live_quota: int = JP_LIVE_PICK_QUOTA,
    jp_anime_quota: int = JP_ANIME_PICK_QUOTA,
) -> list[dict[str, Any]]:
    """年別ハイブリッド26本選出（TOP12 + ジャンル8 + 観客カルト3 + 邦画実写2 + 日本アニメ1）のエイリアス。"""
    return select_yearly_top25(
        candidates=candidates,
        target_count=target_count,
        top_n=top_n,
        max_indian_per_year=max_indian_per_year,
        cult_quota=cult_quota,
        jp_live_quota=jp_live_quota,
        jp_anime_quota=jp_anime_quota,
    )


def select_yearly_top20(
    candidates: list[dict[str, Any]],
    target_count: int = 20,
    top_n: int = 12,
    max_indian_per_year: int = 2,
    cult_quota: int | None = None,
    jp_live_quota: int | None = None,
    jp_anime_quota: int | None = None,
    japan_quota: int | None = None,
) -> list[dict[str, Any]]:
    """
    後方互換ラッパー:
      - target_count <= 20 かつ quota 未指定の場合は従来通り 12 + 8 の20本構成。
      - target_count >= 25 または quota 指定時はカルト3 + 邦画実写2 + 日本アニメ1構成を適用する。
    """
    if cult_quota is None:
        resolved_cult = CULT_PICK_QUOTA if target_count >= 25 else 0
    else:
        resolved_cult = cult_quota

    if japan_quota is not None:
        resolved_jp_live = min(JP_LIVE_PICK_QUOTA, japan_quota) if japan_quota > 0 else 0
        resolved_jp_anime = max(0, japan_quota - resolved_jp_live) if japan_quota > 0 else 0
    else:
        if jp_live_quota is None:
            resolved_jp_live = JP_LIVE_PICK_QUOTA if target_count >= 25 else 0
        else:
            resolved_jp_live = jp_live_quota
        if jp_anime_quota is None:
            resolved_jp_anime = JP_ANIME_PICK_QUOTA if target_count >= 26 else (1 if target_count == 25 and resolved_jp_live > 0 else 0)
        else:
            resolved_jp_anime = jp_anime_quota

    return select_yearly_top25(
        candidates=candidates,
        target_count=target_count,
        top_n=top_n,
        max_indian_per_year=max_indian_per_year,
        cult_quota=resolved_cult,
        jp_live_quota=resolved_jp_live,
        jp_anime_quota=resolved_jp_anime,
    )
