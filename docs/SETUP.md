# 🚀 BLOQUE — Instrucciones de Setup y Claude Code
## Repositorio: github.com/Nikolaaa11/ArriendoOficinas
## Carpeta local: C:\Users\DELL\Documents\0.1. Oficina Amparo

---

## PASO 0 — Preparar el entorno (una sola vez)

Abrir **PowerShell** o **Terminal de Windows** y ejecutar:

```powershell
# 1. Verificar requisitos
node --version          # Necesitas v20+, si no: https://nodejs.org
npm --version           # Viene con Node
git --version           # Si no: https://git-scm.com

# 2. Instalar Claude Code
npm install -g @anthropic-ai/claude-code

# 3. Verificar que funciona
claude --version
```

---

## PASO 1 — Clonar el repositorio en la carpeta

```powershell
# Ir a la carpeta de Amparo
cd "C:\Users\DELL\Documents\0.1. Oficina Amparo"

# Clonar el repo (crea subcarpeta ArriendoOficinas)
git clone https://github.com/Nikolaaa11/ArriendoOficinas.git

# Entrar al proyecto
cd ArriendoOficinas
```

> **Si el repo ya existe y tiene contenido:**
> ```powershell
> cd "C:\Users\DELL\Documents\0.1. Oficina Amparo\ArriendoOficinas"
> git pull origin main
> ```

---

## PASO 2 — Copiar el Mega Prompt al proyecto

Copiar el archivo `BLOQUE_MEGA_PROMPT_PRO.md` dentro de la carpeta del proyecto y renombrarlo a `CLAUDE.md`. Claude Code lo leerá automáticamente como instrucciones base.

```powershell
# Asegúrate de estar en la carpeta del proyecto
cd "C:\Users\DELL\Documents\0.1. Oficina Amparo\ArriendoOficinas"

# Copiar el mega prompt (ajusta la ruta de origen según donde lo descargaste)
copy "%USERPROFILE%\Downloads\BLOQUE_MEGA_PROMPT_PRO.md" "CLAUDE.md"
```

> **¿Qué es CLAUDE.md?** Es un archivo especial que Claude Code lee automáticamente al iniciar. Contiene toda la arquitectura, paleta de colores, modelo de datos, y reglas del proyecto. Claude Code lo usará como contexto en cada interacción.

---

## PASO 3 — Iniciar Claude Code

```powershell
# Asegúrate de estar en el directorio correcto
cd "C:\Users\DELL\Documents\0.1. Oficina Amparo\ArriendoOficinas"

# Lanzar Claude Code
claude
```

Se abrirá una interfaz de terminal interactiva. Ahí pegas los prompts de cada sprint.

---

## PASO 4 — SPRINT 1: Fundación

Pegar este prompt completo en Claude Code:

```
Lee el archivo CLAUDE.md que contiene la especificación completa del proyecto BLOQUE.

Ejecuta el SPRINT 1 — Fundación:

1. Inicializa el proyecto Next.js 14+ en ESTE directorio (no crear subcarpeta):
   npx create-next-app@latest . --typescript --tailwind --app --src-dir --use-npm --no-git

2. Instala todas las dependencias:
   - shadcn/ui, Prisma, NextAuth v5, Radix UI, Lucide React
   - date-fns, react-day-picker, recharts, react-hook-form, zod, @hookform/resolvers
   - resend, @react-email/components
   - framer-motion, nuqs
   - class-variance-authority, clsx, tailwind-merge

3. Configura shadcn/ui con el theme "Midnight Ember" del CLAUDE.md:
   - Dark mode por defecto
   - Colores: bg #0C0C0F, accent coral #E8734A, gold #C4A265
   - Fonts: Outfit (headings) + DM Sans (body) via Google Fonts

4. Inicializa Prisma con el schema COMPLETO del CLAUDE.md (todos los 13 modelos)

5. Crea la estructura de carpetas modular:
   src/modules/ (booking, availability, pricing, tenant, notification, payment, analytics)
   src/infrastructure/ (database, auth, storage, cache)
   src/components/ (ui, layout, marketing, booking, dashboard, shared)
   src/hooks/
   src/lib/ (utils.ts, constants.ts, dates.ts, validators.ts, api-client.ts)
   src/config/ (site.ts, navigation.ts, env.ts)
   src/types/

6. Crea los layouts:
   - Root layout con Outfit + DM Sans font loading
   - (marketing) layout con Navbar + Footer
   - (dashboard) layout con Sidebar + TopBar
   - (portal) layout con nav simplificado

7. Implementa theme system con CSS variables + toggle dark/light

8. Crea config/env.ts con validación Zod de env vars

9. Crea seed.ts con datos iniciales:
   - 1 oficina "Oficina Metro Manquehue" con dirección en Las Condes
   - 2 blocks: AM (08:00-14:00) y PM (14:00-20:00)
   - Pricing: lun-vie $35.000 AM, $35.000 PM; sáb $25.000
   - Amenities: WiFi, Kitchenette, Sala de Espera, Escritorio, Dirección Comercial
   - 1 admin user: admin@bloque.cl

10. Componentes base: Navbar, Footer, Sidebar, TopBar, LoadingSpinner, EmptyState, PageHeader

Sigue la arquitectura hexagonal del CLAUDE.md estrictamente.
Al terminar haz: git add . && git commit -m "Sprint 1: Fundación - scaffold, prisma, auth, layouts, theme"
```

---

## PASO 5 — SPRINT 2: Landing + Disponibilidad

```
Ejecuta el SPRINT 2 — Landing + Disponibilidad:

1. Landing page completa en app/(marketing)/page.tsx:
   - Hero inmersivo: gradient overlay sobre foto, título "Tu oficina, a tu hora"
   - Sección galería: grid 3 cols responsive con lightbox
   - Sección beneficios: 4 cards (ubicación, flexibilidad, todo incluido, profesionalismo)
   - Amenidades como chips con iconos Lucide
   - Tabla de precios AM/PM por día
   - Google Maps embed (Metro Manquehue, Las Condes)
   - Formulario de contacto funcional
   - WhatsApp floating button (+56963037492)

2. AvailabilityCalendar componente con react-day-picker:
   - Verde = disponible, Rojo = ocupado, Amarillo = pendiente
   - Click en día muestra bloques AM/PM disponibles
   - Fetch desde GET /api/availability

3. API Routes:
   - GET /api/availability?officeId=X&month=YYYY-MM
   - POST /api/contact (envía email con Resend)

4. Página /disponibilidad con calendario interactivo

5. Animaciones sutiles con Framer Motion: fade-in en secciones, parallax hero

6. SEO: metadata + OG tags en cada página

Al terminar: git add . && git commit -m "Sprint 2: Landing page + calendario disponibilidad"
git push origin main
```

---

## PASO 6 — SPRINT 3: Reservas

```
Ejecuta el SPRINT 3 — Sistema de Reservas:

1. Módulo booking completo (src/modules/booking/):
   - booking.service.ts: create, confirm, cancel, complete, getById, getByUser
   - booking.validation.ts: schemas Zod para input/output
   - booking.errors.ts: BlockNotAvailable, InvalidDate, BookingNotFound
   - booking.repository.ts: interface
   - infrastructure/database/booking.repository.impl.ts: implementación Prisma
   - Tests unitarios para el service

2. Módulo availability (src/modules/availability/):
   - availability.service.ts: getAvailability, isBlockAvailable
   - Tests unitarios

3. Módulo notification (src/modules/notification/):
   - notification.service.ts
   - email.adapter.ts con Resend
   - Templates: booking-confirmed.tsx, booking-pending.tsx, booking-cancelled.tsx

4. API Routes:
   - POST /api/bookings (crear reserva, validar disponibilidad)
   - GET /api/bookings (mis reservas, auth required)
   - GET /api/bookings/[id]
   - PATCH /api/bookings/[id]/cancel

5. Componentes:
   - BookingForm: stepper 3 pasos (bloque → datos → confirmar)
   - BlockSelector: visual AM/PM con estados
   - BookingConfirmation: resumen + código de reserva

6. Portal arrendatario:
   - /mi-cuenta: dashboard personal
   - /mi-cuenta/mis-reservas: tabla con filtros
   - /mi-cuenta/perfil: editar datos

Al terminar: git add . && git commit -m "Sprint 3: Sistema de reservas + portal arrendatario"
git push origin main
```

---

## PASO 7 — SPRINT 4: Admin Panel

```
Ejecuta el SPRINT 4 — Panel de Administración:

1. Dashboard /dashboard:
   - 4 StatsCards animadas (reservas mes, ingresos, ocupación %, arrendatarios)
   - OccupancyChart: barras AM/PM por día (Recharts)
   - RevenueChart: línea últimos 6 meses
   - RecentBookings: últimas 5 con status badge

2. /dashboard/reservas:
   - BookingsTable: filtros (estado, fecha, nombre), sort, paginación server-side
   - Acciones: aprobar, cancelar, marcar pagado, nota admin
   - Modal detalle completo

3. /dashboard/calendario:
   - Vista mensual con bloques AM/PM como eventos
   - Color por estado

4. /dashboard/arrendatarios:
   - TenantsTable con historial, contacto WhatsApp

5. /dashboard/configuracion:
   - PricingEditor: tabla editable precios × día
   - BlockedDatesManager: bloquear fechas
   - PhotoManager: upload + drag reorder
   - Textos del landing editables

6. API Routes admin (todas con middleware RBAC):
   - GET/PATCH /api/admin/bookings/[id]
   - GET /api/admin/tenants
   - GET/POST /api/admin/pricing
   - POST/DELETE /api/admin/blocked-dates
   - GET /api/admin/stats
   - POST /api/admin/photos

Al terminar: git add . && git commit -m "Sprint 4: Admin panel completo"
git push origin main
```

---

## PASO 8 — SPRINT 5: Pagos + Polish + Deploy

```
Ejecuta el SPRINT 5 — Pagos, Polish y Deploy:

1. Mercado Pago:
   - modules/payment/mercadopago.adapter.ts
   - Crear preferencia al confirmar booking
   - Webhook POST /api/webhooks/payment
   - Botón "Pagar" en portal arrendatario

2. Notificaciones:
   - Reminder 24h antes (Vercel Cron)
   - Email a admin en nueva reserva
   - Email a tenant en cambio de estado

3. Reportes /dashboard/reportes:
   - Ocupación por mes, ingresos, top arrendatarios
   - Export CSV

4. Tests:
   - Vitest: unit tests services (≥80% coverage)
   - Playwright: E2E flujo reserva + flujo admin

5. Performance:
   - ISR en landing (revalidate: 3600)
   - Dynamic imports para charts/calendar
   - next/image optimization
   - Loading skeletons

6. Deploy config:
   - vercel.json
   - .github/workflows/ci.yml (lint + test + build)
   - Env vars documentadas

Al terminar: git add . && git commit -m "Sprint 5: Pagos, tests, performance, deploy ready"
git push origin main
```

---

## COMANDOS DE REFERENCIA RÁPIDA

```powershell
# ═══ NAVEGACIÓN ═══
cd "C:\Users\DELL\Documents\0.1. Oficina Amparo\ArriendoOficinas"

# ═══ CLAUDE CODE ═══
claude                              # Iniciar Claude Code
claude --resume                     # Retomar última sesión

# ═══ DESARROLLO ═══
npm run dev                         # Dev server → http://localhost:3000
npm run build                       # Build producción
npm run lint                        # Linter

# ═══ BASE DE DATOS ═══
npx prisma migrate dev              # Crear/aplicar migraciones
npx prisma db seed                  # Cargar datos iniciales
npx prisma studio                   # GUI de la DB → http://localhost:5555
npx prisma generate                 # Regenerar cliente

# ═══ TESTS ═══
npm run test                        # Unit tests (Vitest)
npm run test:coverage               # Con coverage
npm run test:e2e                    # E2E (Playwright)

# ═══ GIT ═══
git status                          # Ver cambios
git add .                           # Stage todo
git commit -m "descripción"         # Commit
git push origin main                # Push a GitHub
git log --oneline -10               # Últimos 10 commits

# ═══ VERCEL (deploy) ═══
npx vercel                          # Deploy preview
npx vercel --prod                   # Deploy producción
```

---

## ESTRUCTURA DE ARCHIVOS EN LA CARPETA

```
C:\Users\DELL\Documents\0.1. Oficina Amparo\
├── ArriendoOficinas\                    ← Repositorio Git
│   ├── CLAUDE.md                        ← Mega Prompt (Claude Code lo lee)
│   ├── .env.local                       ← Variables de entorno (NO commitear)
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.mjs
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   └── src/
│       ├── app/                         ← Páginas Next.js
│       ├── modules/                     ← Lógica de negocio
│       ├── infrastructure/              ← DB, Auth, Storage
│       ├── components/                  ← UI Components
│       ├── hooks/                       ← Custom hooks
│       ├── lib/                         ← Utilidades
│       ├── config/                      ← Configuración
│       └── types/                       ← TypeScript types
├── Flyers/                              ← Flyers de marketing (los que creamos)
└── Fotos Oficina/                       ← Fotos originales
```

---

## TROUBLESHOOTING

| Problema | Solución |
|----------|----------|
| `claude` no se reconoce | `npm install -g @anthropic-ai/claude-code` y reiniciar terminal |
| Error de permisos npm en Windows | Ejecutar PowerShell como Administrador |
| `git push` pide credenciales | Configurar: `git config --global credential.helper manager` |
| Prisma no conecta a DB | Verificar `DATABASE_URL` en `.env.local` |
| `npm run dev` falla | Borrar `node_modules` y `npm install` de nuevo |
| Puerto 3000 ocupado | `npx kill-port 3000` o usar `npm run dev -- -p 3001` |
| Claude Code pierde contexto | Verificar que `CLAUDE.md` existe en la raíz del proyecto |
| Build falla en Vercel | Revisar env vars en Vercel Dashboard → Settings → Environment Variables |

---

## SECUENCIA COMPLETA (resumen)

```
1.  Abrir PowerShell
2.  cd "C:\Users\DELL\Documents\0.1. Oficina Amparo"
3.  git clone https://github.com/Nikolaaa11/ArriendoOficinas.git
4.  cd ArriendoOficinas
5.  Copiar BLOQUE_MEGA_PROMPT_PRO.md → CLAUDE.md
6.  claude
7.  Pegar prompt Sprint 1 → esperar → verificar con npm run dev
8.  Pegar prompt Sprint 2 → esperar → verificar landing
9.  Pegar prompt Sprint 3 → esperar → verificar reservas
10. Pegar prompt Sprint 4 → esperar → verificar admin
11. Pegar prompt Sprint 5 → esperar → verificar pagos + tests
12. git push origin main
13. npx vercel --prod → 🚀 Live!
```
