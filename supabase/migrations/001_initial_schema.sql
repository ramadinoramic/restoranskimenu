-- MenuGen Database Schema
-- Run: supabase db push

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ═══ PROFILES ═══
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  name text,
  plan text not null default 'free' check (plan in ('free', 'paid', 'annual')),
  ai_used integer not null default 0,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select using (
    exists (select 1 from public.profiles where id = auth.uid() and is_admin = true)
  );

create policy "Admins can update all profiles"
  on public.profiles for update using (
    exists (select 1 from public.profiles where id = auth.uid() and is_admin = true)
  );

-- ═══ RESTAURANTS ═══
create table public.restaurants (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  city text,
  type text,
  languages text[] not null default '{hr}',
  logo_url text,
  slug text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.restaurants enable row level security;

create policy "Users can CRUD own restaurants"
  on public.restaurants for all using (auth.uid() = owner_id);

create policy "Public can view restaurants by slug"
  on public.restaurants for select using (slug is not null);

-- ═══ CATEGORIES ═══
create table public.categories (
  id uuid default uuid_generate_v4() primary key,
  restaurant_id uuid references public.restaurants(id) on delete cascade not null,
  name_hr text not null,
  name_en text,
  name_de text,
  name_it text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

create policy "Users can CRUD own categories"
  on public.categories for all using (
    exists (select 1 from public.restaurants where id = restaurant_id and owner_id = auth.uid())
  );

create policy "Public can view categories"
  on public.categories for select using (true);

-- ═══ MENU ITEMS ═══
create table public.menu_items (
  id uuid default uuid_generate_v4() primary key,
  restaurant_id uuid references public.restaurants(id) on delete cascade not null,
  category_id uuid references public.categories(id) on delete set null,

  -- Names per language
  name_hr text not null,
  name_en text,
  name_de text,
  name_it text,

  -- Descriptions per language
  desc_hr text,
  desc_en text,
  desc_de text,
  desc_it text,

  -- Delivery descriptions
  wolt_desc text,
  glovo_desc text,

  -- Metadata
  price decimal(10,2) not null default 0,
  image_url text,
  allergens text[] default '{}',
  badge text check (badge in ('season', 'daily', null)),
  is_active boolean not null default true,
  sort_order integer not null default 0,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.menu_items enable row level security;

create policy "Users can CRUD own menu items"
  on public.menu_items for all using (
    exists (select 1 from public.restaurants where id = restaurant_id and owner_id = auth.uid())
  );

create policy "Public can view active items"
  on public.menu_items for select using (is_active = true);

-- ═══ AI GENERATIONS LOG ═══
create table public.ai_generations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  menu_item_id uuid references public.menu_items(id) on delete set null,
  input_text text not null,
  output_json jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.ai_generations enable row level security;

create policy "Users can view own generations"
  on public.ai_generations for all using (auth.uid() = user_id);

-- ═══ QR SCANS TRACKING ═══
create table public.qr_scans (
  id uuid default uuid_generate_v4() primary key,
  restaurant_id uuid references public.restaurants(id) on delete cascade not null,
  scanned_at timestamptz not null default now(),
  user_agent text,
  language text
);

alter table public.qr_scans enable row level security;

create policy "Anyone can insert scans"
  on public.qr_scans for insert with check (true);

create policy "Owners can view own scans"
  on public.qr_scans for select using (
    exists (select 1 from public.restaurants where id = restaurant_id and owner_id = auth.uid())
  );

-- ═══ FUNCTIONS ═══

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-generate slug
create or replace function public.generate_slug()
returns trigger as $$
begin
  if new.slug is null then
    new.slug := lower(regexp_replace(new.name, '[^a-zA-Z0-9]', '-', 'g'));
    -- Ensure uniqueness
    while exists (select 1 from public.restaurants where slug = new.slug and id != new.id) loop
      new.slug := new.slug || '-' || substr(md5(random()::text), 1, 4);
    end loop;
  end if;
  return new;
end;
$$ language plpgsql;

create trigger before_restaurant_insert
  before insert or update on public.restaurants
  for each row execute procedure public.generate_slug();

-- Updated_at trigger
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_profiles_updated_at before update on public.profiles
  for each row execute procedure public.update_updated_at();
create trigger update_restaurants_updated_at before update on public.restaurants
  for each row execute procedure public.update_updated_at();
create trigger update_menu_items_updated_at before update on public.menu_items
  for each row execute procedure public.update_updated_at();

-- ═══ INDEXES ═══
create index idx_restaurants_owner on public.restaurants(owner_id);
create index idx_restaurants_slug on public.restaurants(slug);
create index idx_menu_items_restaurant on public.menu_items(restaurant_id);
create index idx_menu_items_category on public.menu_items(category_id);
create index idx_categories_restaurant on public.categories(restaurant_id);
create index idx_qr_scans_restaurant on public.qr_scans(restaurant_id);
create index idx_ai_generations_user on public.ai_generations(user_id);

-- ═══ STORAGE ═══
insert into storage.buckets (id, name, public) values ('logos', 'logos', true);
insert into storage.buckets (id, name, public) values ('menu-images', 'menu-images', true);

create policy "Users can upload logos"
  on storage.objects for insert with check (bucket_id = 'logos' and auth.role() = 'authenticated');
create policy "Users can upload menu images"
  on storage.objects for insert with check (bucket_id = 'menu-images' and auth.role() = 'authenticated');
create policy "Public can view logos"
  on storage.objects for select using (bucket_id = 'logos');
create policy "Public can view menu images"
  on storage.objects for select using (bucket_id = 'menu-images');
