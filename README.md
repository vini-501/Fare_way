# FareWay

FareWay is a full-stack trip bidding platform for outstation travel. Travelers can post trip requirements and compare driver offers, while drivers can browse open requests and place bids through a dedicated dashboard.

## Stack

- Next.js 16 + React 19 frontend
- Tailwind CSS 4 and shadcn/ui components
- Express backend API
- PostgreSQL-ready backend structure in `backend/src/db`

## What the app does

- Landing page with role selection for travelers and drivers
- Traveler dashboard for posting trips and reviewing bids
- Driver dashboard for discovering trips and submitting offers
- Local demo state in the frontend with backend scaffolding already included

## Project structure

```text
app/                  Next.js app routes
components/           Shared UI and role-specific components
hooks/                Frontend hooks
lib/                  Types, utilities, and mock data
public/               Static assets including landing-page imagery
backend/src/          Express app, routes, controllers, and DB setup
```

## Getting started

1. Install dependencies:

```bash
pnpm install
```

2. Start the frontend:

```bash
pnpm dev
```

3. In a separate terminal, start the backend when needed:

```bash
pnpm run dev:backend
```

Frontend runs at `http://localhost:3000`.

## Scripts

- `pnpm dev` - start the Next.js development server
- `pnpm build` - build the frontend for production
- `pnpm start` - run the production frontend
- `pnpm run dev:backend` - run the Express backend with `nodemon`
- `pnpm run start:backend` - run the Express backend with Node.js

## Notes

- Role selection is currently stored in `localStorage`.
- The frontend includes mock/demo flows.
- Backend docs already in the repo include API and setup references:
  - `BACKEND_README.md`
  - `BACKEND_API_REFERENCE.md`
  - `BACKEND_SETUP_MANUAL.md`

## Git setup

This project can be initialized locally with:

```bash
git init
git add .
git commit -m "Initial commit"
```
