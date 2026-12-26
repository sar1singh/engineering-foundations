# Sarwan Labs hub (local)

Next.js hub + two placeholder demo containers. No Caddy locally; add Caddy/another proxy on a VPS later for subdomains and TLS.

## Run
```bash
docker compose up -d --build
```
- Hub: http://localhost:3000
- Booking demo: http://localhost:3001
- Outbox demo: http://localhost:3002

Hub routes: `/work`, `/work/[slug]`, `/learn`, `/lab`, `/d/[slug]`.
Learning notes live in `content/learning.ts`; project content in `content/projects.ts`.

## Notes
- Demos are placeholders (nginx static pages) until the real apps are containerized.
- `/d/[slug]` embeds the demo in an iframe; “Open full” opens its own port.
- Private repos/diagram uploads need a GitHub token later (server-side).
