# Proyecto Final MultiCloud

Arquitectura MultiCloud usando Cloudflare, Azure, AWS, Supabase e ImprovMX.

## URLs

* Página principal: https://proyectomulticloud.dev
* Página principal www: https://www.proyectomulticloud.dev
* API balanceada: https://api.proyectomulticloud.dev
* API con base de datos: https://api.proyectomulticloud.dev/db

## Arquitectura

```txt
Usuario
  |
Cloudflare DNS + HTTPS
  |
Nginx en Azure
  |-----------------------------|
Backend Azure Node.js       Backend AWS Node.js
  |-----------------------------|
            Supabase PostgreSQL
```

## Servicios usados

|Parte|Servicio|
|-|-|
|Dominio|proyectomulticloud.dev|
|DNS / HTTPS|Cloudflare|
|Backend 1|Azure VM Ubuntu|
|Backend 2|AWS EC2 Amazon Linux|
|Balanceador|Nginx en Azure|
|Base de datos|Supabase PostgreSQL|
|Correo|ImprovMX|

## Endpoints

```txt
GET https://api.proyectomulticloud.dev
GET https://api.proyectomulticloud.dev/db
```

## Pruebas

Balanceo:

```bash
for i in {1..10}; do curl -s https://api.proyectomulticloud.dev | grep -o '"proveedor":"\[^"]\*"'; echo; done
```

Balanceo + base de datos:

```bash
for i in {1..10}; do curl -s https://api.proyectomulticloud.dev/db | grep -o '"proveedor":"\[^"]\*"' | head -1; done
```

## Variables de entorno

Crear `.env` en cada backend:

```env
DATABASE\_URL=postgresql://usuario:password@host:6543/postgres
```



