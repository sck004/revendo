# Revendo

Cuentas de la reventa de iPhones: stock, ventas, cuotas, destacados y beneficios.

- **App:** se publica con GitHub Pages desde esta carpeta (HTML, CSS y JavaScript, sin compilar).
- **Datos:** en Supabase (PostgreSQL). Solo puede entrar la cuenta dueña; el resto de registros se rechaza.
- **Esquema de la base de datos:** `supabase/schema.sql`.

La clave que aparece en `app.js` es la clave *publicable* de Supabase: es pública por diseño y no da acceso a ningún dato sin iniciar sesión.
