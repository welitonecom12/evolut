-- Add missing columns to match TypeScript interfaces

alter table projects 
add column if not exists strategic_fields jsonb default '{}'::jsonb,
add column if not exists tags text[] default '{}';

alter table blocks
add column if not exists tags text[] default '{}';
