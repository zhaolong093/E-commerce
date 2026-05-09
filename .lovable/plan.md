## Lreturns — Frontend Build Plan

A complete mocked-data frontend for "Lreturns", a returns management platform. All 7 screens, shared components, and polish in one pass. No backend — `[BACKEND HOOK]` markers left in code as TODOs for later wiring.

### Stack adaptation
- TanStack Start (file-based routing under `src/routes/`) instead of React Router.
- Zustand for auth + UI state. Mock login: any valid email + 8+ char password sets a fake user/token in localStorage and redirects to `/dashboard`.
- shadcn/ui (already installed) + Tailwind v4 design tokens in `src/styles.css`.
- All charts hand-built with CSS / inline SVG — no chart library.
- Lucide icons (already in repo via shadcn).

### Design system (added to `src/styles.css`)
Light + dark tokens in oklch:
- `--primary` indigo #6366F1, `--primary-foreground` white
- `--brand-navy` #0F172A (login hero, dark bg)
- `--success` emerald, `--warning` amber, `--destructive` red
- `--background` slate-50, `--card` white; dark mode: slate-900 / slate-800
- Radii: card 12px, input 8px, button 6px
- Fonts: Sora (headings), Inter (body) via Google Fonts `<link>` in `__root.tsx`
- Shadows, focus ring, skeleton pulse keyframes, page-transition keyframes

### Routes (files under `src/routes/`)
```
__root.tsx              shell: providers, fonts, toaster, head
index.tsx               redirect → /dashboard if auth, else /login
login.tsx               public, split-screen
_app.tsx                authenticated layout (sidebar + topbar + Outlet)
_app/dashboard.tsx
_app/returns.tsx
_app/returns.$id.tsx
_app/customers.tsx
_app/customers.$id.tsx  stub "coming soon"
_app/products.tsx       stub
_app/reports.tsx
_app/settings.tsx       vertical tabs (6 sections)
404 handled by __root notFoundComponent
```
`_app` route's `beforeLoad` checks Zustand auth; redirects to `/login` if missing. `/login` redirects to `/dashboard` if already authed.

### State (Zustand stores in `src/stores/`)
- `auth-store.ts` — `{ user, token, isAuthenticated, role, login(), logout() }`, persists to `localStorage` key `lreturns_token` + `lreturns_user`
- `ui-store.ts` — sidebar collapsed, theme (light/dark), notification panel open, command palette open

### Mock data (`src/lib/mock/`)
`returns.ts`, `customers.ts`, `activity.ts`, `notifications.ts`, `team.ts`, `reports.ts` — typed arrays of realistic seed data used by every screen.

### Shared components (`src/components/`)
- `layout/AppSidebar.tsx` — collapsible (240→64px), active state with indigo bar, mobile drawer, mobile bottom tab bar
- `layout/Topbar.tsx` — page title + date, global search trigger (⌘K), notification bell w/ badge, user avatar dropdown (Profile, Settings, Theme toggle, Logout)
- `layout/PageHeader.tsx` — title + subtitle + actions slot
- `common/StatusBadge.tsx`, `ReasonBadge.tsx`, `KpiCard.tsx`, `EmptyState.tsx`, `ConfirmDialog.tsx`, `SkeletonRow.tsx`
- `common/CommandPalette.tsx` — ⌘K modal w/ debounced search across mock returns/customers/products
- `common/NotificationPanel.tsx` — slide-in sheet from right
- `charts/DonutChart.tsx`, `BarChart.tsx`, `Sparkline.tsx` — pure SVG
- `auth/ProtectedRoute` handled at `_app` route level
- `brand/Logo.tsx` — circular arrow + "Lreturns" wordmark

### Per-screen scope (matches uploaded spec)
1. **Login** — split hero w/ animated stat cards + form (validation, show/hide pw, Google/Microsoft buttons stubbed, mock submit)
2. **Dashboard** — 4 KPI cards, donut chart of return reasons, recent returns table w/ filters, right-rail quick actions (create return, pending approvals, activity timeline)
3. **Returns list** — filter strip (search, status pills, date range, sort), full table w/ bulk select + floating action bar, pagination
4. **Return detail** — breadcrumb, status timeline, product/reason/photos cards, notes timeline w/ add-note, right rail customer/order/refund-calculator cards, print stylesheet
5. **Customers** — stat chips, sortable table, flagged styling, row → stub profile
6. **Reports** — date-range presets, two trend bar charts, three breakdown cards, detailed table w/ CSV download
7. **Settings** — 6 vertical tabs (General, Return Policy, Notifications, Team Members + invite modal, Integrations grid, Security w/ password strength)

### Shared UX (final polish pass)
- Page transitions (fade + 8px slide), button micro-interactions
- Skeletons on all tables/KPIs (toggle via short setTimeout to simulate fetch)
- Sonner toasts, confirmation dialogs for destructive actions
- Dark mode toggle wired via `document.documentElement.classList`
- Mobile: sidebar → drawer + bottom tab bar; tables horizontal-scroll with edge fade; KPIs stack
- 404 page styled per spec
- `<title>Lreturns</title>`, emoji 🔄 favicon, per-route head metadata

### Out of scope (explicit)
- No real auth, no Lovable Cloud — all data is mock arrays in memory
- No real CSV export beyond a tiny browser-side blob download
- Customer/Product detail pages are stubs
- File uploads in Settings are visual only

### What you'll see when done
A complete clickable app: login → dashboard → drill into returns → manage customers/reports/settings, with dark mode, mobile layout, and command palette. Every backend integration point is a TODO comment ready to swap in real APIs.