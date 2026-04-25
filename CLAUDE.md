# Sun Massage — SMEV
Mobile-first wellness booking site + admin panel. Next.js 14 App Router · TypeScript · Tailwind 3.4 · Supabase · Resend · Vercel.

## Commands
npm run dev          # localhost:3000
npm run build
npm run lint
npm run test         # Vitest (Phase 2+)
npx supabase db push # push migrations to remote

## Structure
app/
  (public)/page.tsx        # home — all marketing sections
  booking/page.tsx         # 4-step booking flow
  whatsapp-demo/page.tsx   # M6 mockup (Phase 3)
  admin/                   # auth-gated owner panel
  actions/                 # all Server Actions
lib/
  supabase.ts              # createServerClient + createBrowserClient
  resend.ts                # Resend client init
  slots.ts                 # availability computation
  types.ts                 # shared TypeScript types
components/
  ui/                      # Button, Card, Input, etc.
  booking/                 # multi-step booking components
  admin/                   # admin panel components

## Conventions (non-default only)
Server Components by default. 'use client' only for hooks or browser APIs.
All DB mutations via Server Actions in app/actions/. No client-side Supabase fetch.
Supabase: always import from lib/supabase.ts. Never instantiate inline.
Env: NEXT_PUBLIC_ prefix only for browser-safe values.
Brand tokens in tailwind.config.ts: gold #B8860B · sage #8FAF7E · cream #F5F0E8 · charcoal #2C2C2C.
All copy in German. No i18n layer.
IMPORTANT: Do not install shadcn/ui or any UI component library.
IMPORTANT: Do not use SUPABASE_SERVICE_ROLE_KEY in any client component.
IMPORTANT: Do not commit .env.local. All secrets live in Vercel project settings.

## Reference docs
### PRD — SMEV-PRD-001 (Notion)
Read when: starting any phase or verifying acceptance criteria.
### Supabase JS — https://supabase.com/docs/reference/javascript
Read when: writing any Supabase query, auth call, or Server Action.
### Resend + Next.js — https://resend.com/docs/send-with-nextjs
Read when: implementing email in Phase 3.
