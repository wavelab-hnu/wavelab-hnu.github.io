-- View counter for the Study posts (run once in Supabase → SQL Editor)
-- id = the post's id in assets/data/*.json (e.g. "2026-12-13", "our-2026-…", "hyd-01-…")
create table if not exists post_views (
  id text primary key,
  hits bigint not null default 0
);
alter table post_views enable row level security;  -- no policies: visitors can't touch the table directly

-- The only way in: count one view (when p_id is given) and return every post's count, e.g. {"2026-12-13": 5}.
-- Ids must look like a post id (lowercase letters, digits, hyphens, at most 80 characters),
-- and new rows stop being added past 20 000 rows, so visitors can't fill the table with junk.
create or replace function post_view(p_id text default null)
returns json
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_id is not null and p_id ~ '^[a-z0-9][a-z0-9-]{0,79}$' then
    update post_views set hits = hits + 1 where id = p_id;
    if not found and (select count(*) from post_views) < 20000 then
      insert into post_views (id, hits) values (p_id, 1)
      on conflict (id) do update set hits = post_views.hits + 1;
    end if;
  end if;
  return coalesce((select json_object_agg(id, hits) from post_views), '{}'::json);
end $$;

revoke all on function post_view(text) from public;
grant execute on function post_view(text) to anon, authenticated;
