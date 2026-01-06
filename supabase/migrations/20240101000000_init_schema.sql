-- Create a table for public profiles
create table if not exists profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  website text
);

alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Projects table
create table if not exists projects (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  status text default 'active',
  type text default 'default',
  level text default 'basic',
  user_id uuid references auth.users not null
);

alter table projects enable row level security;

create policy "Users can view their own projects" on projects
  for select using (auth.uid() = user_id);

create policy "Users can insert their own projects" on projects
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own projects" on projects
  for update using (auth.uid() = user_id);

create policy "Users can delete their own projects" on projects
  for delete using (auth.uid() = user_id);

-- Blocks table (Project items)
create table if not exists blocks (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  project_id uuid references projects(id) on delete cascade not null,
  type text not null,
  content text,
  metadata jsonb,
  "order" integer default 0
);

alter table blocks enable row level security;

create policy "Users can view blocks of their projects" on blocks
  for select using (
    exists (
      select 1 from projects
      where projects.id = blocks.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Users can insert blocks to their projects" on blocks
  for insert with check (
    exists (
      select 1 from projects
      where projects.id = blocks.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Users can update blocks of their projects" on blocks
  for update using (
    exists (
      select 1 from projects
      where projects.id = blocks.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Users can delete blocks of their projects" on blocks
  for delete using (
    exists (
      select 1 from projects
      where projects.id = blocks.project_id
      and projects.user_id = auth.uid()
    )
  );

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger the function every time a user is created
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
