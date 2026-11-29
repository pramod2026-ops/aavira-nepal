-- Initial AAVIRA catalogue, inventory, order, payment, and shipping schema.
-- Guest order creation is intentionally not granted to browser roles.
-- A future Edge Function must validate the request and create orders server-side.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to anon, authenticated;

create table if not exists private.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table private.admin_users enable row level security;
revoke all on table private.admin_users from public, anon, authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
set row_security = off
as $$
  select exists (
    select 1
    from private.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function private.set_updated_at() from public, anon, authenticated;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  category text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_slug_not_empty check (length(trim(slug)) > 0),
  constraint products_name_not_empty check (length(trim(name)) > 0),
  constraint products_category_not_empty check (length(trim(category)) > 0)
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  sku text not null unique,
  size text not null,
  color text not null,
  price_npr integer not null check (price_npr > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint product_variants_sku_not_empty check (length(trim(sku)) > 0),
  constraint product_variants_size_not_empty check (length(trim(size)) > 0),
  constraint product_variants_color_not_empty check (length(trim(color)) > 0),
  constraint product_variants_product_size_color_unique unique (product_id, size, color)
);

create index if not exists product_variants_product_id_idx
  on public.product_variants (product_id);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  storage_path text not null,
  alt_text text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint product_images_path_not_empty check (length(trim(storage_path)) > 0)
);

create index if not exists product_images_product_sort_idx
  on public.product_images (product_id, sort_order);

-- Inventory quantities and movement history are not readable by shoppers.
create table if not exists public.inventory (
  variant_id uuid primary key references public.product_variants (id) on delete cascade,
  quantity integer not null default 0 check (quantity >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants (id) on delete restrict,
  quantity_change integer not null check (quantity_change <> 0),
  reason text not null,
  order_id uuid,
  created_at timestamptz not null default now(),
  constraint inventory_movements_reason_not_empty check (length(trim(reason)) > 0)
);

create index if not exists inventory_movements_variant_created_idx
  on public.inventory_movements (variant_id, created_at desc);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'processing', 'dispatched', 'delivered', 'cancelled', 'returned')),
  payment_method text not null
    check (payment_method in ('cod', 'manual_transfer', 'esewa', 'khalti')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'under_review', 'paid', 'failed', 'cancelled', 'refunded')),
  currency char(3) not null default 'NPR' check (currency = 'NPR'),
  subtotal_npr integer not null check (subtotal_npr >= 0),
  delivery_fee_npr integer not null default 0 check (delivery_fee_npr >= 0),
  total_npr integer not null check (total_npr >= 0),
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  delivery_province text not null,
  delivery_district text not null,
  delivery_municipality text not null,
  delivery_ward text,
  delivery_address text not null,
  customer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_customer_name_not_empty check (length(trim(customer_name)) > 0),
  constraint orders_customer_phone_not_empty check (length(trim(customer_phone)) > 0),
  constraint orders_province_not_empty check (length(trim(delivery_province)) > 0),
  constraint orders_district_not_empty check (length(trim(delivery_district)) > 0),
  constraint orders_municipality_not_empty check (length(trim(delivery_municipality)) > 0),
  constraint orders_address_not_empty check (length(trim(delivery_address)) > 0)
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_created_idx on public.orders (status, created_at desc);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  variant_id uuid references public.product_variants (id) on delete set null,
  product_name text not null,
  sku text not null,
  size text not null,
  color text not null,
  unit_price_npr integer not null check (unit_price_npr > 0),
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now()
);

create index if not exists order_items_order_id_idx on public.order_items (order_id);

create table if not exists public.payment_records (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete restrict,
  method text not null check (method in ('cod', 'manual_transfer', 'esewa', 'khalti')),
  status text not null default 'pending'
    check (status in ('pending', 'under_review', 'verified', 'failed', 'cancelled', 'refunded')),
  amount_npr integer not null check (amount_npr >= 0),
  provider_reference text,
  verified_by uuid references auth.users (id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists payment_records_order_id_idx on public.payment_records (order_id);

create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete restrict,
  courier_name text not null,
  tracking_number text,
  status text not null default 'pending'
    check (status in ('pending', 'booked', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned', 'cancelled')),
  dispatched_at timestamptz,
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint shipments_courier_not_empty check (length(trim(courier_name)) > 0)
);

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function private.set_updated_at();

drop trigger if exists product_variants_set_updated_at on public.product_variants;
create trigger product_variants_set_updated_at
  before update on public.product_variants
  for each row execute function private.set_updated_at();

drop trigger if exists inventory_set_updated_at on public.inventory;
create trigger inventory_set_updated_at
  before update on public.inventory
  for each row execute function private.set_updated_at();

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function private.set_updated_at();

drop trigger if exists shipments_set_updated_at on public.shipments;
create trigger shipments_set_updated_at
  before update on public.shipments
  for each row execute function private.set_updated_at();

create index if not exists shipments_order_id_idx on public.shipments (order_id);

-- Enable RLS on every table reachable through the exposed public schema.
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.inventory enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_records enable row level security;
alter table public.shipments enable row level security;

-- Published product information is the only anonymous read access.
drop policy if exists products_read_published_or_admin on public.products;
create policy products_read_published_or_admin
  on public.products for select to anon, authenticated
  using (is_published or (select private.is_admin()));

drop policy if exists products_admin_manage on public.products;
create policy products_admin_manage
  on public.products for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists variants_read_active_published_or_admin on public.product_variants;
create policy variants_read_active_published_or_admin
  on public.product_variants for select to anon, authenticated
  using (
    (select private.is_admin())
    or (
      is_active
      and exists (
        select 1 from public.products
        where products.id = product_variants.product_id
          and products.is_published
      )
    )
  );

drop policy if exists variants_admin_manage on public.product_variants;
create policy variants_admin_manage
  on public.product_variants for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists product_images_read_published_or_admin on public.product_images;
create policy product_images_read_published_or_admin
  on public.product_images for select to anon, authenticated
  using (
    (select private.is_admin())
    or exists (
      select 1 from public.products
      where products.id = product_images.product_id
        and products.is_published
    )
  );

drop policy if exists product_images_admin_manage on public.product_images;
create policy product_images_admin_manage
  on public.product_images for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- Stock, orders, customer data, payments, and shipments are administrator-only.
drop policy if exists inventory_admin_manage on public.inventory;
create policy inventory_admin_manage
  on public.inventory for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists inventory_movements_admin_manage on public.inventory_movements;
create policy inventory_movements_admin_manage
  on public.inventory_movements for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists orders_admin_manage on public.orders;
create policy orders_admin_manage
  on public.orders for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists order_items_admin_manage on public.order_items;
create policy order_items_admin_manage
  on public.order_items for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists payment_records_admin_manage on public.payment_records;
create policy payment_records_admin_manage
  on public.payment_records for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists shipments_admin_manage on public.shipments;
create policy shipments_admin_manage
  on public.shipments for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- Remove broad/default privileges, then grant only what the policies protect.
revoke all on table
  public.products,
  public.product_variants,
  public.product_images,
  public.inventory,
  public.inventory_movements,
  public.orders,
  public.order_items,
  public.payment_records,
  public.shipments
from public, anon, authenticated;

grant select on table public.products, public.product_variants, public.product_images
  to anon, authenticated;
grant insert, update, delete on table
  public.products, public.product_variants, public.product_images,
  public.inventory, public.inventory_movements,
  public.orders, public.order_items, public.payment_records, public.shipments
to authenticated;
grant all on table
  public.products, public.product_variants, public.product_images,
  public.inventory, public.inventory_movements,
  public.orders, public.order_items, public.payment_records, public.shipments
to service_role;
