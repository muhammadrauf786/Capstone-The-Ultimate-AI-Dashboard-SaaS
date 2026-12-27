# AI SaaS Dashboard: Next.js Command Palette Sketch

Next.js sketch of a SaaS dashboard shell with draggable metric widgets and an AI command palette that maps natural language to three action names.

Full write-up: https://muhammadrauf.com/ai-saas-dashboard-nextjs-command-palette/

## Honest scope, read first

Checked on 2026-12-27 by static trace. The dashboard page and chat route contain escaped template literals and cannot load as committed. There is no root layout, global stylesheet, Tailwind or PostCSS config, TypeScript config for the path alias, lockfile, or test. Dependencies, the app, the model, and billing were not run.

This is not a launchable SaaS. Authentication is declared as a dependency and never used, the dashboard is reachable directly, and the sidebar shows a fixed Demo User on a Pro Plan. Stripe exists only as a label and a customer ID column: no Stripe dependency, checkout, portal, signed webhooks, subscription state, or entitlements. The Drizzle schema defines users and metrics tables with no connection and no queries, no tenant or organisation table, and an integer uptime column that cannot hold the displayed value. Widgets show three hardcoded numbers, drag order is not persisted, sidebar links and sign out and header search do nothing, and dark mode only restyles part of the shell.

The command palette confirmation modal for destructive actions is a good instinct, but export and delete are alert boxes: no PDF is generated and no data is deleted. The chat route has no authentication, tenant resolution, rate limit, usage metering, or audit log. Mock mapping is substring matching where export beats delete and remove dark mode maps to delete. Live model action text is returned without server side allowlist validation.

## What exists

- Landing page and dashboard shell components
- Draggable widget grid with three hardcoded metrics
- Command palette with suggested actions and a destructive confirmation modal
- Chat route sketch mapping prompts to EXPORT_REPORT, DELETE_DATA, or TOGGLE_THEME
- Drizzle users and metrics schema definitions

## Installation

```bash
git clone https://github.com/muhammadrauf786/Capstone-The-Ultimate-AI-Dashboard-SaaS.git
cd Capstone-The-Ultimate-AI-Dashboard-SaaS
npm install
npm run dev
```

The documented start will fail until syntax, root layout, styling config, path alias, and lockfile are repaired. Do not expose the chat route publicly: it is unauthenticated and can spend model tokens.

## Safer build order

1. Repair syntax and launch files, add lockfile, build and smoke tests.
2. Authentication, organisations, server resolved tenant and role, tenant scoped queries, row level security.
3. Database connection, migrations, real metric definitions, persisted widget layout.
4. Stripe checkout, portal, signed webhooks, subscription state, entitlements, per tenant usage metering and budgets.
5. Typed tool calls with server allowlist, argument validation, permission checks, confirmation bound to action and tenant, real export and deletion, audit log.
6. Label mock mode, remove fake success alerts, make dead controls work or disappear.

## Testing

Needed coverage: clean build, cross tenant access denial, webhook signature and replay handling, destructive command without confirmation, prompt injection through command text, usage limit enforcement, layout persistence.

## Limitations

- Dashboard and chat route cannot load; launch config files missing; no lockfile or tests
- No authentication, tenant isolation, billing system, database connection, or real metrics
- Hardcoded widgets, unpersisted layout, dead navigation and controls, partial dark mode
- Fake export and delete alerts behind a confirmation modal
- Open chat route, substring mock ordering traps, unvalidated model action text

## Contributing

See CONTRIBUTING.md. Synthetic data only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
