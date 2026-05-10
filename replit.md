# Traveloop

A premium dark futuristic travel planning SaaS app built as a React + Vite frontend with mock data, powered by a Node/Express API server with an AI suggestions endpoint.

## Run & Operate

- `pnpm --filter @workspace/traveloop run dev` — run the Traveloop web app (via workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (via workflow)
- `pnpm --filter @workspace/traveloop run typecheck` — typecheck the frontend
- `pnpm --filter @workspace/api-server run typecheck` — typecheck the API server
- `pnpm run typecheck` — full typecheck across all packages

The app runs at the root path `/` in the preview pane.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- React 19 + Vite 7 (frontend-only, no backend auth)
- Node.js + Express 5 (API server at `/api`)
- React Router v7 (BrowserRouter with basename from BASE_URL)
- Framer Motion — page + component animations
- dnd-kit — drag-and-drop itinerary builder
- Recharts — budget pie/area/bar charts, spending area chart
- shadcn/ui components (card, button, input, label, badge, progress, toast, etc.)
- Lucide React — icons
- Mock data only (localStorage auth, no real database)

## Where things live

```
artifacts/traveloop/src/
  pages/
    auth/          LoginPage, SignupPage
    dashboard/     DashboardPage (overview stats + charts + AI briefing)
    trips/         TripsPage (grid/list view), TripFormPage (3-step wizard)
    itinerary/     ItineraryPage (dnd-kit drag-drop builder + AI suggestions + route optimizer)
    budget/        BudgetPage (pie + area + bar charts + AI insight panel)
    checklist/     ChecklistPage (packing list per category)
    notes/         NotesPage (split-pane notes editor with pin/edit)
    community/     CommunityPage (feed, trending, tags, likes, save, stats)
    profile/       ProfilePage (stats, achievements, edit)
    admin/         AdminPage (user growth chart, activity log)
    share/         PublicSharePage (public itinerary viewer + CTA)
    ai/            AIPlannerPage (AI-powered trip brief generator)
  layouts/
    AppLayout.tsx  (sidebar nav + topbar + AI Planner shortcut, mobile hamburger)
    AuthLayout.tsx (centered auth card with animated bg glows)
  routes/
    AppRouter.tsx  (all route definitions)
    PrivateRoute.tsx (auth guard via localStorage)
  mock/
    trips.ts       3 sample trips
    itineraries.ts day-by-day activities per trip
    budgets.ts     categories, expenses, timeline per trip
    community.ts   6 posts, trending destinations
    checklists.ts  5 packing categories with items
    notes.ts       notes per trip
    users.ts       mock profile, achievements
  hooks/
    useAuth.ts     localStorage auth (traveloop_is_logged_in, traveloop_user)
    useTrips.ts    trips state (useState wrapping MOCK_TRIPS)
    useLocalStorage.ts  generic localStorage hook

artifacts/api-server/src/
  routes/
    health.ts      GET /api/health
    ai.ts          POST /api/ai/suggest — AI trip suggestions by destination
    index.ts       router composition
  lib/
    logger.ts      pino logger singleton
  index.ts         server entry point
  app.ts           Express app setup
```

## Architecture decisions

- Frontend-only auth with mock data — no backend auth needed for the SaaS demo
- Auth is localStorage-based; any valid email/password combo logs in
- Routes are nested under PrivateRoute; /share/:id is a public route
- AI Planner page calls POST /api/ai/suggest (in-memory data, no external AI)
- dnd-kit used for per-day activity reordering in ItineraryPage
- Recharts charts styled to match the dark theme via custom Tooltip/axis styles
- AppLayout has a collapsible mobile sidebar via Framer Motion AnimatePresence
- Budget page has 3 chart types: donut (by category), area (timeline), bar (budget vs spent)

## Product

- **Dashboard** — trip stats, spending chart, AI Briefing, Recent Activity, Next Departure
- **Trips** — grid/list view with filter, status badges, links to sub-pages
- **Trip Form** — 3-step wizard (name/destination → dates → budget)
- **Itinerary Builder** — drag-and-drop day/activity editor + AI suggestions + Route Optimizer panel
- **Budget Dashboard** — donut chart, area timeline, bar comparison, AI insight panel, expense log
- **Packing Checklist** — per-category progress, add/remove items
- **Notes & Journal** — split-pane editor with pin, search, and tag support
- **Community** — social feed with likes/save/share, tag filters, trending destinations, stats
- **AI Planner** — type a destination, get AI-curated experiences ranked by score
- **Profile** — editable bio, stats grid, achievements, recent countries
- **Admin Analytics** — user growth chart, trip activity bar chart, live log
- **Public Share** — read-only itinerary view with signup CTA

## API Endpoints

- `GET /api/health` — health check
- `POST /api/ai/suggest` — body: `{ destination, budget?, days? }` → AI trip brief with curated experiences
  - Built-in destinations: Tokyo, Paris, Seoul
  - Falls back to generic suggestions for any other destination

## Design tokens

- Background: `#06070A` (near-black)
- Card: `#111318`
- Border: `#22252E`
- Primary: `#8B5CF6` (purple)
- Secondary: `#6D28D9`
- Text: `#F8FAFC`
- Muted: `#94A3B8`

## User preferences

- Dark futuristic aesthetic, always dark (no light mode)
- No emojis in UI
- "Mission control" / sci-fi copy tone throughout
- Framer Motion animations on all page transitions and card reveals

## Gotchas

- TypeScript passes with `tsc --noEmit`; always run typecheck before assuming compilation is fine
- useTrips uses `useState(MOCK_TRIPS)` — state resets on page refresh (by design, no persistence)
- BASE_URL from Vite env must be stripped of trailing slash for BrowserRouter basename
- Itinerary drag-and-drop is per-day only (activities can't be moved between days in current impl)
- API server uses ESM modules (`"type": "module"` in package.json) — use import/export syntax
- AI endpoint has destination lookup for Tokyo/Paris/Seoul; others get generic suggestions
