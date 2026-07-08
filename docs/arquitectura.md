# Arquitectura

```txt
Cliente -> Cloudflare -> Nginx Azure -> Azure Backend / AWS Backend -> Supabase
```

Correo:

```txt
Correo externo -> ImprovMX -> correo institucional/personal
```

Seguridad:

- SSH con clave.
- HTTPS con Cloudflare.
- AWS puerto 3000 idealmente limitado a la IP pública de Azure.
- `.env` no se sube a GitHub.
