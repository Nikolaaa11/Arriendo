# 🏢 BLOQUE — Plataforma de Arriendo de Oficinas

**Tu oficina, a tu hora.**

Plataforma SaaS para gestionar el arriendo de oficinas y espacios profesionales por bloques horarios AM/PM, con calendario en tiempo real, pagos integrados, y panel administrativo completo.

## 🚀 Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** NextAuth.js v5
- **Email:** Resend + React Email
- **Payments:** Mercado Pago (Chile)
- **Deploy:** Vercel

## 📁 Arquitectura

```
src/
├── app/              # Next.js App Router (UI Layer)
├── modules/          # Lógica de negocio (Domain Layer)
├── infrastructure/   # DB, Auth, Storage (Infrastructure Layer)
├── components/       # Componentes React
├── hooks/            # Custom React hooks
├── lib/              # Utilidades compartidas
├── config/           # Configuración global
└── types/            # TypeScript types
```

## 🏗️ Setup

```bash
npm install
cp .env.example .env.local   # Completar variables
npx prisma migrate dev       # Crear tablas
npx prisma db seed           # Datos iniciales
npm run dev                  # → http://localhost:3000
```

## 📋 Sprints

- [x] Sprint 1: Fundación (scaffold, prisma, auth, layouts)
- [ ] Sprint 2: Landing + Calendario de disponibilidad
- [ ] Sprint 3: Sistema de reservas
- [ ] Sprint 4: Panel de administración
- [ ] Sprint 5: Pagos + Deploy

## 📄 Documentación

- [`CLAUDE.md`](./CLAUDE.md) — Especificación técnica completa
- [`docs/SETUP.md`](./docs/SETUP.md) — Instrucciones de setup paso a paso

## 📞 Contacto

WhatsApp: [+56 9 6303 7492](https://wa.me/56963037492)
