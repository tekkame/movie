-- ============================================================================
-- Core Cinema Archive - Supabase PostgreSQL Schema (v9 Multi-User Family)
-- ============================================================================
-- セットアップ手順:
-- 1. Supabase ダッシュボードの「SQL Editor」を開く
-- 2. このSQL全体を実行する（auth.uid() = user_id ベースのマルチユーザーRLS）
-- 3. 初回ログインしたユーザーの UUID に対して user_profiles / user_watch_status を紐付ける
-- ============================================================================

-- 1. 映画マスターテーブル（GitHub Actions のバッチが自動更新）
CREATE TABLE IF NOT EXISTS public.movies (
  imdb_id                  TEXT PRIMARY KEY,
  tmdb_id                  INTEGER,
  release_year             INTEGER NOT NULL,
  year_rank                INTEGER NOT NULL,
  title_ja                 TEXT NOT NULL,
  title_en                 TEXT NOT NULL,
  original_title           TEXT,
  original_language        TEXT,
  poster_url               TEXT,
  backdrop_url             TEXT,
  runtime_minutes          INTEGER,
  genres                   TEXT[] NOT NULL DEFAULT '{}',
  director                 TEXT,
  selection_slot           TEXT NOT NULL CHECK (selection_slot IN ('top12', 'genre_pick')),
  selection_category       TEXT NOT NULL,
  composite_score          NUMERIC(5, 2) NOT NULL,
  imdb_rating              NUMERIC(3, 1),
  imdb_votes               INTEGER,
  metascore                INTEGER,
  rt_score                 INTEGER,
  awards_text              TEXT,
  awards_bonus             NUMERIC(4, 1) NOT NULL DEFAULT 0,
  jp_providers             JSONB NOT NULL DEFAULT '{"flatrate": [], "rent": [], "buy": [], "link": null}'::jsonb,
  overview_ja              TEXT,
  country                  TEXT,
  newly_flatrate_providers TEXT[] DEFAULT '{}',
  newly_flatrate_at        TIMESTAMPTZ,
  -- Phase 2: 自宅PCのローカルLLMが後から同期するカラム（Phase 1ではNULL）
  ai_summary               TEXT,
  ai_catchcopy             TEXT,
  mood_tags                TEXT[] DEFAULT '{}',
  vibe_scores              JSONB,
  similar_ids              TEXT[] NOT NULL DEFAULT '{}',
  map_x                    DOUBLE PRECISION,
  map_y                    DOUBLE PRECISION,
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_movies_year_rank
  ON public.movies (release_year DESC, year_rank ASC);

CREATE INDEX IF NOT EXISTS idx_movies_composite_score
  ON public.movies (composite_score DESC);

CREATE INDEX IF NOT EXISTS idx_movies_selection_slot
  ON public.movies (selection_slot);

CREATE INDEX IF NOT EXISTS idx_movies_genres_gin
  ON public.movies USING GIN (genres);

CREATE INDEX IF NOT EXISTS idx_movies_jp_providers_gin
  ON public.movies USING GIN (jp_providers);

-- 2. OMDb API キャッシュテーブル（無料枠1日1,000件制限を跨いで安全に初回構築するため）
CREATE TABLE IF NOT EXISTS public.omdb_cache (
  imdb_id      TEXT PRIMARY KEY,
  metascore    INTEGER,
  rt_score     INTEGER,
  awards_text  TEXT,
  director     TEXT,
  country      TEXT,
  language     TEXT,
  fetched_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. 家族メンバー・プロフィール＆好みプロファイルテーブル
CREATE TABLE IF NOT EXISTS public.user_profiles (
  user_id       UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name  TEXT NOT NULL DEFAULT 'メンバー',
  avatar_emoji  TEXT NOT NULL DEFAULT '🎬',
  taste_profile JSONB NOT NULL DEFAULT '{"critics_weight":0.4,"audience_weight":0.5,"awards_weight":0.1,"genre_weights":{},"favorite_directors":[],"avoid_directors":[],"avoid_director_penalty":-8.0,"preferred_decades":[],"jp_anime_bonus":0}'::jsonb,
  is_default    BOOLEAN NOT NULL DEFAULT false,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. 視聴ステータス・個人評価テーブル（ユーザーごとに分離・複合主キー）
CREATE TABLE IF NOT EXISTS public.user_watch_status (
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  imdb_id         TEXT NOT NULL REFERENCES public.movies(imdb_id) ON DELETE CASCADE,
  status          TEXT NOT NULL DEFAULT 'unwatched' CHECK (status IN ('unwatched', 'watchlist', 'watched')),
  my_rating       SMALLINT CHECK (my_rating IS NULL OR (my_rating >= 1 AND my_rating <= 5)),
  personal_rank   INTEGER,
  watched_at      DATE,
  impression_tags TEXT[] DEFAULT '{}',
  memo            TEXT,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, imdb_id)
);

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS country TEXT;

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS newly_flatrate_providers TEXT[] DEFAULT '{}';

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS newly_flatrate_at TIMESTAMPTZ;

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS ai_catchcopy TEXT;

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS vibe_scores JSONB;

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS similar_ids TEXT[] NOT NULL DEFAULT '{}';

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS map_x DOUBLE PRECISION;

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS map_y DOUBLE PRECISION;

ALTER TABLE public.user_watch_status
  ADD COLUMN IF NOT EXISTS impression_tags TEXT[] DEFAULT '{}';

ALTER TABLE public.user_watch_status
  ADD COLUMN IF NOT EXISTS personal_rank INTEGER;

ALTER TABLE public.user_watch_status
  ADD COLUMN IF NOT EXISTS watched_at DATE;

CREATE INDEX IF NOT EXISTS idx_user_watch_status_personal_rank
  ON public.user_watch_status (user_id, personal_rank ASC)
  WHERE personal_rank IS NOT NULL;

-- ============================================================================
-- Row Level Security (RLS) 設定
-- ・movies 閲覧: ログイン不要で誰でも可能
-- ・user_profiles / user_watch_status 閲覧: 家族共有表示のため anon / authenticated で可能（メール非公開）
-- ・user_profiles / user_watch_status 書き込み: 本人（auth.uid() = user_id）のみ許可
-- ============================================================================

ALTER TABLE public.movies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.omdb_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_watch_status ENABLE ROW LEVEL SECURITY;

-- movies: 誰でも閲覧可（更新はGitHub Actionsのservice_roleキーで行う）
DROP POLICY IF EXISTS "movies_public_read" ON public.movies;
CREATE POLICY "movies_public_read"
  ON public.movies
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- omdb_cache: service_roleのみ利用（RLS有効・ポリシーなし＝外部非公開）

-- user_profiles: 家族プロフィールは閲覧可、作成・更新・削除は本人のみ
DROP POLICY IF EXISTS "user_profiles_public_read" ON public.user_profiles;
CREATE POLICY "user_profiles_public_read"
  ON public.user_profiles
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "user_profiles_owner_insert" ON public.user_profiles;
CREATE POLICY "user_profiles_owner_insert"
  ON public.user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "user_profiles_owner_update" ON public.user_profiles;
CREATE POLICY "user_profiles_owner_update"
  ON public.user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "user_profiles_owner_delete" ON public.user_profiles;
CREATE POLICY "user_profiles_owner_delete"
  ON public.user_profiles
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- user_watch_status: 家族間の視聴ステータス閲覧は可、作成・更新・削除は本人のみ
DROP POLICY IF EXISTS "watch_status_public_read" ON public.user_watch_status;
DROP POLICY IF EXISTS "watch_status_public_select" ON public.user_watch_status;
DROP POLICY IF EXISTS "watch_status_owner_write" ON public.user_watch_status;
DROP POLICY IF EXISTS "watch_status_owner_insert" ON public.user_watch_status;
DROP POLICY IF EXISTS "watch_status_owner_update" ON public.user_watch_status;
DROP POLICY IF EXISTS "watch_status_owner_delete" ON public.user_watch_status;

CREATE POLICY "watch_status_public_read"
  ON public.user_watch_status
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "watch_status_owner_insert"
  ON public.user_watch_status
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "watch_status_owner_update"
  ON public.user_watch_status
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "watch_status_owner_delete"
  ON public.user_watch_status
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON public.movies TO anon, authenticated;
GRANT SELECT ON public.user_profiles TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.user_profiles TO authenticated;
GRANT SELECT ON public.user_watch_status TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.user_watch_status TO authenticated;
GRANT ALL ON public.movies, public.omdb_cache, public.user_profiles, public.user_watch_status TO service_role;

-- 本番DB定義と一致させるため、未認証(anon)ロールからの書き込み権限を明示的に剥奪
REVOKE INSERT, UPDATE, DELETE ON public.user_profiles FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.user_watch_status FROM anon;
