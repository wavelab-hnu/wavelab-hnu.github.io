-- Rankings for the Water Cycle Match game (play-match.html). Run once in Supabase → SQL Editor.
-- score = total of the player's best score on each cleared level (8 levels).
create table if not exists water_match_scores (
  id bigint generated always as identity primary key,
  nickname text not null check (char_length(btrim(nickname)) between 1 and 12),
  score integer not null check (score between 0 and 400000),
  created_at timestamptz not null default now()
);
create index if not exists water_match_scores_score_idx on water_match_scores (score desc, created_at);
alter table water_match_scores enable row level security;

-- Visitors may read and add scores only (no update/delete; remove bad rows in Table Editor).
drop policy if exists "read scores" on water_match_scores;
create policy "read scores" on water_match_scores for select to anon, authenticated using (true);
drop policy if exists "add scores" on water_match_scores;
create policy "add scores" on water_match_scores for insert to anon, authenticated with check (true);
grant select, insert on water_match_scores to anon, authenticated;
