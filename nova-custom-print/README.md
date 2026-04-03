# Nova Custom Print - Next.js + Vercel starter

Proyecto base para el sitio web de un emprendimiento de personalización con:

- Frontend comercial
- Página About Us
- Página de Servicios
- Módulo de Cotizaciones
- Módulo de Compras directas
- Backend con API Routes para productos, órdenes demo y cotización

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Vercel-ready

## Ejecutar localmente

```bash
npm install
npm run dev
```

## Deploy en Vercel

1. Sube este proyecto a GitHub.
2. Conecta el repo a Vercel.
3. Vercel detectará Next.js automáticamente.
4. Define `NEXT_PUBLIC_SITE_URL` en producción con el dominio final.

## Siguientes pasos recomendados

- Agregar base de datos real (Supabase/PostgreSQL)
- Agregar carga de archivos (Vercel Blob o S3)
- Integrar pagos (Stripe o pasarela local)
- Conectar notificaciones por email/WhatsApp
- Crear carrito persistente
- Crear panel admin real con autenticación
