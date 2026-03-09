# Project: Payload CMS Multi-Tenant Website

@AGENTS.md

## Project-Specific Context

This is a multi-tenant website built on the Payload CMS **website template**, with `@payloadcms/plugin-multi-tenant` layered on top.

### Multi-Tenant Architecture
- **Tenant-scoped collections**: Pages, Posts (plugin auto-adds `tenant` relationship field)
- **Global (shared) collections**: Categories, Media
- **Global configs**: Header, Footer
- **Tenants collection**: `src/collections/Tenants/index.ts` — name, slug, domain, allowPublicRead

### Access Control
- `src/access/isSuperAdmin.ts` — checks `user.roles?.includes('super-admin')`
- `src/utilities/getUserTenantIDs.ts` — extracts tenant IDs from user's tenants array
- `src/utilities/extractID.ts` — resolves object-or-ID to ID string
- Plugin handles tenant-scoped filtering automatically on read/update

### Development
- **Package manager**: npm (not pnpm)
- **Database**: MongoDB via `docker compose up -d` on port 27017
- **Dev server**: `npm run dev` (runs locally, not in Docker)

### Key Commands
- `npm run dev` — start dev server
- `npm run generate:importmap` — regenerate after component/plugin changes
- `npm run generate:types` — regenerate after schema changes
- `npx tsc --noEmit` — validate TypeScript correctness

### Seed Data
- Trigger via admin panel "seed database" link or `/api/seed` endpoint
- Demo credentials: `demo@payloadcms.com` / `demo` (super-admin)
- Creates 3 tenants: gold, silver, bronze
- Creates sample pages and posts per tenant
