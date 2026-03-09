-- ==========================================
-- 1. PROFILES TABLE
-- ==========================================
-- Create profiles table to store additional user information
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  avatar_url text,
  role text default 'user',
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies
create policy "Public profiles are viewable by everyone" 
  on public.profiles for select 
  using (true);

create policy "Users can insert their own profile" 
  on public.profiles for insert 
  with check (auth.uid() = id);

create policy "Users can update own profile" 
  on public.profiles for update 
  using (auth.uid() = id);

-- ==========================================
-- 2. PRODUCTS TABLE
-- ==========================================
-- Create products table for the e-commerce store
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  short_description text,
  description text,
  price decimal(10, 2) not null,
  sizes text[] default '{}',
  colors text[] default '{}',
  images jsonb default '[]',
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.products enable row level security;

-- Policies
create policy "Products are viewable by everyone" 
  on public.products for select 
  using (true);

create policy "Admins can manage products" 
  on public.products for all 
  using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'admin'
    )
  );

-- ==========================================
-- 3. AUTH TRIGGER
-- ==========================================
-- Automatically create a profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, avatar_url)
  values (
    new.id, 
    new.raw_user_meta_data->>'name', 
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Drop trigger if exists and recreate
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ==========================================
-- 4. STORAGE POLICIES (AVATARS & PRODUCTS)
-- ==========================================

-- Policy to allow public to view avatars
create policy "Allow public viewing of avatars"
on storage.objects for select
using ( bucket_id = 'avatars' );

-- Policy to allow anyone to upload avatars (required for Signup flow)
create policy "Allow public upload of avatars"
on storage.objects for insert
with check ( bucket_id = 'avatars' );

-- Policy to allow public to view products
create policy "Allow public viewing of products"
on storage.objects for select
using ( bucket_id = 'products' );

-- Policy to allow admins to manage products images
create policy "Allow admin management of products"
on storage.objects for all
using (
  bucket_id = 'products' 
  and exists (
    select 1 from public.profiles 
    where id = auth.uid() and role = 'admin'
  )
);
