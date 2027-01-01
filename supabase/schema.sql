-- Besu Platform Database Schema (Supabase / PostgreSQL)

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'creator' check (role in ('brand', 'agency', 'creator')),
  company_name text,
  verified boolean not null default false,
  balance_cents bigint not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  title text not null,
  brand_name text not null,
  category text not null default 'Tech & SaaS',
  description text not null,
  format text not null default 'clipping' check (format in ('clipping', 'sound', 'slideshow', 'logo', 'ugc')),
  payout_model text not null default 'cpm' check (payout_model in ('cpm', 'per_post', 'retainer', 'prize_pool')),
  cpm_cents integer not null default 150,
  min_payout_cents integer not null default 1000,
  max_payout_cents integer not null default 250000,
  budget_cents bigint not null default 100000,
  spent_cents bigint not null default 0,
  platforms text[] not null default array['tiktok', 'instagram', 'youtube'],
  visibility text not null default 'public' check (visibility in ('public', 'application', 'private')),
  status text not null default 'active' check (status in ('active', 'paused', 'completed')),
  rules text,
  reference_assets_url text,
  participants_count integer not null default 0,
  total_views bigint not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.campaign_members (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  creator_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'joined' check (status in ('joined', 'pending', 'rejected')),
  joined_at timestamptz not null default now(),
  unique (campaign_id, creator_id)
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  creator_id uuid not null references public.profiles(id) on delete cascade,
  platform text not null check (platform in ('tiktok', 'instagram', 'youtube')),
  video_url text not null,
  views_count bigint not null default 0,
  bot_score integer not null default 2,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  payout_cents integer not null default 0,
  reviewer_note text,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_members enable row level security;
alter table public.submissions enable row level security;

-- Public read for active public campaigns
create policy "Public campaigns are viewable by everyone"
  on public.campaigns for select
  using (visibility = 'public' and status = 'active');

-- Owners can manage their own campaigns
create policy "Owners can manage their campaigns"
  on public.campaigns for all
  using (auth.uid() = owner_id);

-- Users can read and update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Creators can view/insert their own memberships & submissions
create policy "Creators can manage own memberships"
  on public.campaign_members for all
  using (auth.uid() = creator_id);

create policy "Creators can manage own submissions"
  on public.submissions for all
  using (auth.uid() = creator_id);
