-- Migration: one-time access links for the investor data room
-- Applied:   NOT YET. Apply to both Supabase projects BEFORE setting
--            DATA_ROOM_VERIFY_EMAIL=true.
--            Runbook: docs/deployment/data-room-storage.md.
--
-- One row per emailed link. The token itself is never stored, only its SHA-256
-- hash, so reading this table does not let anyone open the room. `used_at`
-- doubles as the record that the person controls the address on the request.
--
-- The cascade is what keeps the retention promise: when the 24-month purge
-- deletes a request, its links go with it, and this table holds no personal
-- data of its own.
--
-- Re-runnable-safe throughout.

create table if not exists public.data_room_access_links (
  token_hash text primary key,
  request_id uuid not null
               references public.data_room_requests (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at    timestamptz
);

create index if not exists data_room_access_links_request_id_idx
  on public.data_room_access_links (request_id);

-- RLS on with no policy, plus revokes: only the server's service-role key can
-- touch this table. The browser key can neither read nor create links.
alter table public.data_room_access_links enable row level security;
revoke all on table public.data_room_access_links from anon, authenticated;
grant select, insert, update on table public.data_room_access_links to service_role;
