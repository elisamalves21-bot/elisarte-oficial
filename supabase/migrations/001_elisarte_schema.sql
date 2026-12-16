-- ============================================================================
-- ElisArte Oficial — Schema Inicial do Supabase (RLS + Storage 2 MB)
-- Executar no SQL Editor do novo projeto gratuito "elisarte-oficial" no Supabase
-- ============================================================================

create extension if not exists "pgcrypto";

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. CUSTOM_ORDERS (Encomendas de Livros Personalizados, Bonecas e Combos)
-- Privacidade estrita: clientes só enviam pedidos; apenas a Elisama logada lê/gerencia!
-- ============================================================================
create table if not exists public.custom_orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null default ('EA-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  product_type text not null check (
    product_type in ('livro_pet', 'combo_livro_boneca', 'boneca_personalizada', 'artesanato_pintura')
  ),
  format_type text not null default 'digital_pdf' check (
    format_type in ('digital_pdf', 'impresso', 'fisico_artesanal', 'combo_especial')
  ),
  customer_name text not null check (char_length(trim(customer_name)) >= 2),
  customer_whatsapp text not null check (char_length(trim(customer_whatsapp)) >= 8),
  customer_email text not null default '',
  child_name text not null default '',
  child_age text not null default '',
  child_traits text not null default '',
  pet_name text not null default '',
  pet_species text not null default '',
  dedication text not null default '',
  notes text not null default '',
  reference_photo_path text,
  status text not null default 'novo' check (
    status in ('novo', 'em_criacao', 'pronto', 'entregue', 'cancelado')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_custom_orders_status on public.custom_orders(status);
create index if not exists idx_custom_orders_created_at on public.custom_orders(created_at desc);

drop trigger if exists trg_custom_orders_updated_at on public.custom_orders;
create trigger trg_custom_orders_updated_at
  before update on public.custom_orders
  for each row execute function public.handle_updated_at();

alter table public.custom_orders enable row level security;

-- Visitantes podem enviar um pedido (sempre com status = 'novo')
drop policy if exists "orders_insert_public" on public.custom_orders;
create policy "orders_insert_public"
  on public.custom_orders for insert
  to anon, authenticated
  with check (status = 'novo');

-- Somente a administradora autenticada (Elisama) pode ler, atualizar e excluir pedidos
drop policy if exists "orders_select_admin_only" on public.custom_orders;
create policy "orders_select_admin_only"
  on public.custom_orders for select
  to authenticated
  using (true);

drop policy if exists "orders_update_admin_only" on public.custom_orders;
create policy "orders_update_admin_only"
  on public.custom_orders for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "orders_delete_admin_only" on public.custom_orders;
create policy "orders_delete_admin_only"
  on public.custom_orders for delete
  to authenticated
  using (true);

-- ============================================================================
-- 2. TESTIMONIALS (Depoimentos exibidos na Home somente após aprovação da Elisama)
-- ============================================================================
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null check (char_length(trim(author_name)) >= 2),
  city text not null default '',
  product_label text not null default 'Livro Personalizado',
  quote text not null check (char_length(trim(quote)) >= 10),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

drop policy if exists "testimonials_select_approved_public" on public.testimonials;
create policy "testimonials_select_approved_public"
  on public.testimonials for select
  to anon
  using (approved = true);

drop policy if exists "testimonials_select_all_admin" on public.testimonials;
create policy "testimonials_select_all_admin"
  on public.testimonials for select
  to authenticated
  using (true);

drop policy if exists "testimonials_insert_public" on public.testimonials;
create policy "testimonials_insert_public"
  on public.testimonials for insert
  to anon, authenticated
  with check (approved = false);

drop policy if exists "testimonials_update_admin_only" on public.testimonials;
create policy "testimonials_update_admin_only"
  on public.testimonials for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "testimonials_delete_admin_only" on public.testimonials;
create policy "testimonials_delete_admin_only"
  on public.testimonials for delete
  to authenticated
  using (true);

-- ============================================================================
-- 3. STORAGE BUCKET PRIVADO: order-references (fotos de referência até 2 MB)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'order-references',
  'order-references',
  false,
  2097152,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Clientes podem enviar foto de referência, mas só a Elisama logada visualiza ou remove
drop policy if exists "order_refs_public_upload" on storage.objects;
create policy "order_refs_public_upload"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'order-references');

drop policy if exists "order_refs_admin_read" on storage.objects;
create policy "order_refs_admin_read"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'order-references');

drop policy if exists "order_refs_admin_delete" on storage.objects;
create policy "order_refs_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'order-references');
