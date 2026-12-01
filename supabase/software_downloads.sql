-- Download counter for the Software tab (run once in Supabase → SQL Editor)
create table if not exists software_downloads (
  id text primary key,            -- same as the program's id in data.js (SOFTWARE)
  hits bigint not null default 0
);
alter table software_downloads enable row level security;  -- no policies: visitors can't touch the table directly

-- Programs that are counted. Add a row here when a new program goes on the Software tab.
insert into software_downloads (id) values ('memo-board') on conflict (id) do nothing;

-- The only way in: count one download (when p_id is given) and return every program's count, e.g. {"memo-board": 12}.
-- An id that is not in the table is ignored, so visitors can't create rows.
create or replace function software_download(p_id text default null)
returns json
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_id is not null then
    update software_downloads set hits = hits + 1 where id = p_id;
  end if;
  return coalesce((select json_object_agg(id, hits) from software_downloads), '{}'::json);
end $$;

revoke all on function software_download(text) from public;
grant execute on function software_download(text) to anon, authenticated;
