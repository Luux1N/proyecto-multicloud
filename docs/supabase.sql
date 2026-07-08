create table if not exists visitas (
  id bigserial primary key,
  proveedor text not null,
  servidor text not null,
  fecha timestamptz default now()
);

insert into visitas (proveedor, servidor)
values ('Supabase', 'base-de-datos-multicloud');

select * from visitas;
