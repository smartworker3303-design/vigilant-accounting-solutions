-- ============================================================================
-- Vigilant Accounting Solutions — Blogs Backend Schema (Supabase)
-- Safe & standalone: Does NOT touch or modify the existing `inquiries` table.
-- Run this script once in your Supabase Dashboard -> SQL Editor.
-- ============================================================================

-- 1. Create `public.blogs` table
create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null,
  category text not null default 'Tax Strategy & Compliance',
  tags text[] not null default '{}',
  cover_image_url text not null default '',
  author_name text not null default 'Vigilant Editorial Team',
  author_role text not null default 'Senior Accounting & Tax Advisor',
  meta_title text not null default '',
  meta_description text not null default '',
  reading_time_minutes integer not null default 1,
  status text not null default 'draft' check (status in ('draft', 'published', 'unpublished')),
  is_featured boolean not null default false,
  published_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Helpful indexes for public blog queries and admin filtering
create index if not exists idx_blogs_status_published_at
  on public.blogs (status, published_at desc);

create index if not exists idx_blogs_category
  on public.blogs (category);

create index if not exists idx_blogs_updated_at
  on public.blogs (updated_at desc);

-- 3. Auto-update `updated_at` timestamp on row updates
create or replace function public.set_blogs_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_blogs_updated_at on public.blogs;
create trigger trg_blogs_updated_at
  before update on public.blogs
  for each row
  execute function public.set_blogs_updated_at();

-- 4. Enable Row Level Security (RLS)
alter table public.blogs enable row level security;

-- Public visitors can ONLY view published blog posts
drop policy if exists "Public can read published blogs" on public.blogs;
create policy "Public can read published blogs"
  on public.blogs
  for select
  to anon, authenticated
  using (status = 'published');

-- Authenticated admin users can view all posts (published, draft, unpublished)
drop policy if exists "Authenticated admins can read all blogs" on public.blogs;
create policy "Authenticated admins can read all blogs"
  on public.blogs
  for select
  to authenticated
  using (true);

-- Authenticated admin users can create, update, and delete blog posts
drop policy if exists "Authenticated admins can insert blogs" on public.blogs;
create policy "Authenticated admins can insert blogs"
  on public.blogs
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admins can update blogs" on public.blogs;
create policy "Authenticated admins can update blogs"
  on public.blogs
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admins can delete blogs" on public.blogs;
create policy "Authenticated admins can delete blogs"
  on public.blogs
  for delete
  to authenticated
  using (true);

-- 5. Storage bucket for blog images uploaded from device
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view blog images" on storage.objects;
create policy "Public can view blog images"
  on storage.objects
  for select
  to public
  using (bucket_id = 'blog-images');

drop policy if exists "Authenticated admins can upload blog images" on storage.objects;
create policy "Authenticated admins can upload blog images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'blog-images');

drop policy if exists "Authenticated admins can update blog images" on storage.objects;
create policy "Authenticated admins can update blog images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'blog-images')
  with check (bucket_id = 'blog-images');

drop policy if exists "Authenticated admins can delete blog images" on storage.objects;
create policy "Authenticated admins can delete blog images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'blog-images');
