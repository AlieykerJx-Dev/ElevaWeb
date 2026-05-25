# Eleva Tu Estilo — Catálogo Web V16

Evolución de V15: redes sociales dinámicas, orden por stock y despliegue Netlify.

## Novedades V16

- **Redes sociales**: `SocialButtons.jsx` lee `social_networks` (`is_active: true`) con iconos de `react-icons`.
- **Orden de productos**: con stock primero; agotados al final (`sortProductsByStock`).
- **UI**: footer en desktop; barra flotante de redes en móvil.

## Variables de entorno

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Comandos

```bash
npm install
npm run dev
npm run build
```

## Git

```bash
git remote -v   # origin → repositorio Eleva
```
