create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'customer'
    check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id bigint generated always as identity primary key,
  name text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id bigint primary key,
  category_id bigint references public.categories(id),
  name text not null,
  image text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.product_items (
  id uuid primary key default gen_random_uuid(),
  product_id bigint not null references public.products(id) on delete cascade,
  group_name text not null,
  item_name text not null,
  price bigint not null check (price >= 0),
  note text default '',
  active boolean not null default true
);

create table if not exists public.discount_codes (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  discount_type text not null check (discount_type in ('fixed','percentage')),
  discount_value bigint not null default 0 check (discount_value >= 0),
  active boolean not null default true,
  starts_at timestamptz,
  expires_at timestamptz,
  max_uses integer,
  used_count integer not null default 0,
  flash_claim boolean not null default false
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_id uuid not null references auth.users(id),
  product_id bigint references public.products(id),
  product_name text not null,
  item_name text not null,
  player_id text not null,
  server_id text default '',
  price bigint not null,
  discount bigint not null default 0,
  total bigint not null,
  discount_code text,
  status text not null default 'MENUNGGU PEMBAYARAN'
    check (status in (
      'MENUNGGU PEMBAYARAN',
      'MENUNGGU VERIFIKASI',
      'DIPROSES',
      'DONE',
      'DITOLAK',
      'DIBATALKAN'
    )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  method text not null default 'QRIS',
  status text not null default 'BELUM KONFIRMASI',
  confirmed_at timestamptz,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.banners (
  id bigint generated always as identity primary key,
  image_url text not null,
  active boolean not null default true,
  sort_order integer not null default 0
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb
);

create index if not exists orders_user_idx on public.orders(user_id);
create index if not exists orders_created_idx on public.orders(created_at desc);
create index if not exists product_items_product_idx on public.product_items(product_id);
create index if not exists payments_order_idx on public.payments(order_id);

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists(
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.create_profile()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  insert into public.profiles(id,email,role)
  values(new.id,new.email,'customer')
  on conflict(id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.create_profile();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_items enable row level security;
alter table public.discount_codes enable row level security;
alter table public.orders enable row level security;
alter table public.payments enable row level security;
alter table public.banners enable row level security;
alter table public.site_settings enable row level security;

create policy "profiles read own or admin" on public.profiles
for select to authenticated
using (id=auth.uid() or public.is_admin());

create policy "profiles admin update" on public.profiles
for update to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "public read categories" on public.categories
for select to anon,authenticated using (true);

create policy "public read products" on public.products
for select to anon,authenticated using (active=true or public.is_admin());

create policy "public read items" on public.product_items
for select to anon,authenticated using (active=true or public.is_admin());

create policy "admin manage categories" on public.categories
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "admin manage products" on public.products
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "admin manage items" on public.product_items
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "public read active discounts" on public.discount_codes
for select to anon,authenticated using (active=true);

create policy "admin manage discounts" on public.discount_codes
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "customer read own orders" on public.orders
for select to authenticated using (user_id=auth.uid() or public.is_admin());

create policy "admin update orders" on public.orders
for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "customer read own payments" on public.payments
for select to authenticated
using (
  exists(select 1 from public.orders o
    where o.id=payments.order_id and o.user_id=auth.uid())
  or public.is_admin()
);

create policy "admin manage payments" on public.payments
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "public read banners" on public.banners
for select to anon,authenticated using (active=true or public.is_admin());

create policy "admin manage banners" on public.banners
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "public read settings" on public.site_settings
for select to anon,authenticated using (true);

create policy "admin manage settings" on public.site_settings
for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.categories,public.products,public.product_items,
  public.discount_codes,public.banners,public.site_settings to anon,authenticated;

grant select on public.profiles,public.orders,public.payments to authenticated;
grant update on public.orders to authenticated;
grant update on public.profiles to authenticated;

create or replace function public.create_store_order(
  p_product_id bigint,
  p_item_name text,
  p_player_id text,
  p_server_id text default '',
  p_discount_code text default null
)
returns json
language plpgsql security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_product public.products%rowtype;
  v_item public.product_items%rowtype;
  v_discount public.discount_codes%rowtype;
  v_order_id uuid;
  v_order_number text;
  v_discount_amount bigint := 0;
  v_total bigint;
  v_now timestamptz := now();
begin
  if v_user is null then
    raise exception 'Silakan login terlebih dahulu';
  end if;

  if length(trim(coalesce(p_player_id,''))) < 1 then
    raise exception 'Player ID wajib diisi';
  end if;

  select * into v_product from public.products
  where id=p_product_id and active=true;

  if not found then raise exception 'Produk tidak tersedia'; end if;

  select * into v_item from public.product_items
  where product_id=p_product_id
    and item_name=p_item_name and active=true
  limit 1;

  if not found then raise exception 'Nominal tidak tersedia'; end if;

  if p_discount_code is not null then
    select * into v_discount from public.discount_codes
    where upper(code)=upper(trim(p_discount_code))
      and active=true
    for update;

    if not found then raise exception 'Kode diskon tidak valid'; end if;

    if v_discount.starts_at is not null and v_now < v_discount.starts_at then
      raise exception 'Promo belum dimulai';
    end if;

    if v_discount.expires_at is not null and v_now > v_discount.expires_at then
      raise exception 'Promo sudah berakhir';
    end if;

    if v_discount.max_uses is not null
      and v_discount.used_count >= v_discount.max_uses then
      raise exception 'Kuota diskon habis';
    end if;

    if v_discount.flash_claim then
      if (extract(hour from v_now at time zone 'Asia/Jakarta') <> 22)
        or (extract(minute from v_now at time zone 'Asia/Jakarta') <> 0)
        or (extract(second from v_now at time zone 'Asia/Jakarta') > 0.1) then
        raise exception 'Promo flash hanya berlaku pada waktu klaim yang ditentukan';
      end if;
    end if;

    if v_discount.discount_type='percentage' then
      v_discount_amount := floor(v_item.price * v_discount.discount_value / 100.0);
    else
      v_discount_amount := v_discount.discount_value;
    end if;

    v_discount_amount := least(v_item.price,greatest(0,v_discount_amount));

    update public.discount_codes
    set used_count=used_count+1 where id=v_discount.id;
  end if;

  v_total := greatest(0,v_item.price-v_discount_amount);
  v_order_number := 'DGS-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,12));

  insert into public.orders(
    order_number,user_id,product_id,product_name,item_name,
    player_id,server_id,price,discount,total,discount_code
  ) values (
    v_order_number,v_user,v_product.id,v_product.name,p_item_name,
    trim(p_player_id),coalesce(p_server_id,''),v_item.price,
    v_discount_amount,v_total,p_discount_code
  ) returning id into v_order_id;

  insert into public.payments(order_id) values(v_order_id);

  return json_build_object(
    'id',v_order_id,
    'order_number',v_order_number,
    'total',v_total
  );
end;
$$;

revoke all on function public.create_store_order(bigint,text,text,text,text) from public;
grant execute on function public.create_store_order(bigint,text,text,text,text) to authenticated;

create or replace function public.submit_payment_confirmation(p_order_id uuid)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  update public.orders
  set status='MENUNGGU VERIFIKASI',updated_at=now()
  where id=p_order_id
    and user_id=auth.uid()
    and status='MENUNGGU PEMBAYARAN';

  if not found then raise exception 'Pesanan tidak ditemukan atau sudah dikonfirmasi'; end if;

  update public.payments
  set status='MENUNGGU VERIFIKASI',confirmed_at=now()
  where order_id=p_order_id;
end;
$$;

revoke all on function public.submit_payment_confirmation(uuid) from public;
grant execute on function public.submit_payment_confirmation(uuid) to authenticated;

alter publication supabase_realtime add table public.orders;

update public.profiles
set role = 'admin'
where email = 'EMAIL_ADMIN_KAMU';
