-- Stores opt-in requests for Draft Zenith's free 14-day targeted book recommendation.
-- Submissions are accepted only by the server using the Supabase service-role key.
create table if not exists public.book_recommendation_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) <= 254),
  book_reference text not null check (char_length(book_reference) between 1 and 2048),
  reader_reach_goal text not null check (char_length(reader_reach_goal) between 1 and 1200),
  consent boolean not null default false check (consent = true),
  source text not null default 'website_popup',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.book_recommendation_requests enable row level security;

-- No anon/authenticated policies are created. Browser clients cannot read or write
-- these leads directly; the server endpoint uses the service-role key.
revoke all on table public.book_recommendation_requests from anon, authenticated;
grant all on table public.book_recommendation_requests to service_role;
