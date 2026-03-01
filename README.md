# Onde Group — Website

Corporate website for **Onde Group**: intelligent software ecosystems built for growth. Built with Next.js, React 19, and Tailwind CSS.

---

## Overview

This repository contains the public-facing website for Onde Group. It showcases the company’s solutions (enterprise platforms, custom software, cloud & infrastructure, API & integrations, security & compliance, performance & optimization), team, and contact information. The design system uses a dark theme (`#0D1117`), indigo accents, and Space Grotesk for headings.

---

## Tech Stack

| Category    | Stack |
|------------|--------|
| Framework  | [Next.js](https://nextjs.org) 16 (App Router) |
| UI         | React 19, [Tailwind CSS](https://tailwindcss.com) 4 |
| Animation  | [Framer Motion](https://www.framer.com/motion/) |
| Forms      | [React Hook Form](https://react-hook-form.com), [Zod](https://zod.dev) |
| Maps       | [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/) |
| Fonts      | Space Grotesk, Inter (Next.js font optimization) |

---

## Prerequisites

- **Node.js** 18+ (recommended: 20+)
- **npm** (or yarn / pnpm)

---

## Getting Started

### 1. Clone and install

```bash
git clone <repository-url>
cd advalue   # or your project folder name
npm install
```

### 2. Environment variables

Create a `.env` file in the project root (copy from `.env.example`):

```bash
cp .env.example .env
```

Fill in the values. All configuration is read from `.env` (local dev and Docker). Example:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_mapbox_public_token
```

Get a public token from [Mapbox](https://account.mapbox.com/access-tokens/). If the token is missing, the contact map shows a fallback message.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
npm run start
```

---

## Docker

The app runs in Docker using the same `.env` file for variables (build and runtime).

**Prerequisites:** `.env` in the project root (see [Environment variables](#2-environment-variables)).

```bash
# Build and run
docker compose up --build

# Detached
docker compose up -d --build
```

- **Build:** `NEXT_PUBLIC_*` from `.env` are passed as build args so they are inlined in the client bundle.
- **Runtime:** All variables from `.env` are loaded into the container via `env_file`.
- App is available at [http://localhost:3000](http://localhost:3000).

To rebuild after changing `.env` or code:

```bash
docker compose up --build
```

---

## Scripts

| Command         | Description |
|-----------------|-------------|
| `npm run dev`   | Start the development server (hot reload) |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint |

---

## Project Structure

```
src/
├── app/                    # Next.js App Router (routes, layout, global styles)
├── components/
│   ├── layout/             # Header, Footer, NavMegaMenu
│   ├── sections/           # Page sections (hero, about, services, contact, legal)
│   └── ui/                 # Shared UI (Button, Input, Form, etc.)
├── lib/
│   └── constants.ts        # Copy, config, and content
├── types/                   # TypeScript types
└── assets/                  # Images and static assets
```

Content and copy are centralised in `src/lib/constants.ts` for easier updates.

---

## License & Contact

Proprietary — Onde Group. For questions about the project, use the contact details on the website.
