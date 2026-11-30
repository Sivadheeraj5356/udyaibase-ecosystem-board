# Ecosystem Board - AI Startups & Roles

A small, working demo app built with **Next.js (App Router), TypeScript and Node API routes**, with a clean dark UI in plain CSS.

Built by Siva Dheeraj as a hands-on companion to his application for Udyaibase's Software Engineering Intern role. It mirrors the idea of an ecosystem board that connects AI startups, talent and open roles.

## What it does

- Lists demo AI startups with sector, stage, location and open role counts
- Filters the board by sector through a REST API route
- Shows live stats (startups, open roles, actively hiring)

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

## API

```
GET /api/startups                  -> all startups
GET /api/startups?sector=DevTools  -> filtered by sector
```

## Notes

- Data is seeded demo data inside `app/api/startups/route.ts`. In production this would be served from Postgres.
- No accounts, no tracking, no paid services required.
