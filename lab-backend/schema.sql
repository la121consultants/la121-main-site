create table public.website_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('support', 'cv', 'website', 'work', 'partner')),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 200),
  phone text check (char_length(phone) <= 30),
  need text not null check (char_length(need) between 1 and 4000),
  page text check (char_length(page) <= 200),
  emailed_at timestamptz,
  listed_at timestamptz
);

comment on table public.website_requests is 'Sign-ups from the forms on la121consultants.co.uk. Only the website-request and website-daily-signups functions use it.';

create index website_requests_created_at_idx on public.website_requests (created_at);
create index website_requests_unlisted_idx on public.website_requests (created_at) where listed_at is null;

-- Holds personal details: no policies, so only the functions (service role) can read or write.
alter table public.website_requests enable row level security;
revoke all on public.website_requests from anon, authenticated;

select cron.schedule(
  'website-daily-signups',
  '0 18 * * *',
  $$
  select net.http_post(
    url := 'https://iklfateashawdziisnoa.supabase.co/functions/v1/website-daily-signups',
    headers := '{"Content-Type": "application/json"}'::jsonb,
    body := '{}'::jsonb
  );
  $$
);

-- The eBook files. Private: buyers get a link that lasts an hour from the website-ebooks function.
insert into storage.buckets (id, name, public) values ('website-ebooks', 'website-ebooks', false);

-- Buyers who closed the page before it loaded still get their eBook by email.
select cron.schedule(
  'website-ebook-emails',
  '*/15 * * * *',
  $$
  select net.http_post(
    url := 'https://iklfateashawdziisnoa.supabase.co/functions/v1/website-ebooks',
    headers := '{"Content-Type": "application/json"}'::jsonb,
    body := '{"action": "email"}'::jsonb
  );
  $$
);
