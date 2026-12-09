# AI CEO — AI Marketing Workspace

A MERN-stack marketing workspace prototype designed for small businesses in Bangladesh. Plan content, review creative work, manage customer conversations and monitor marketing performance from a single dashboard.

## Live demo

**[Launch AI CEO](https://ai-ceo-demo-qdpd.onrender.com)**

Create an account using email and password or sign in with Google. The dashboard is protected by server-side session authentication and owner authorization.

The demo is hosted on Render's free tier, so the first request after inactivity may take 50 seconds or longer.

## Features

- Public landing page with product information, workflow and illustrative pricing.
- Email registration, Google sign-in, personalized greeting and profile logout menu.
- Business profile and simulated Facebook/Instagram connections.
- Sample business analysis, SWOT analysis and marketing recommendations.
- Interactive content calendar, content studio and approval workflow.
- Demo customer inbox, suggested replies and team task board.
- Sample analytics, CSV export, printable reports and subscription interface.
- Per-account browser storage for demo workspace changes.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, CSS, Lucide React |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Scrypt password hashing, HTTP-only session cookies, Google Identity Services |
| Hosting | Render (Singapore), HTTPS |

## Local development

Prerequisites: Node.js 22+ and npm.

```bash
git clone https://github.com/shikt0/ai-ceo.git
cd ai-ceo
npm ci
```

Copy `.env.example` to `.env` and configure your own values. Then run these commands in separate terminals:

```bash
npm run server
```

```bash
npm run dev
```

Open http://127.0.0.1:5178. The frontend proxies API requests to port 5180. MongoDB is optional for local development; without it, account data is stored in an ignored local file.

## Deployment

The live application serves the compiled React frontend and Express API from the same HTTPS origin. MongoDB Atlas stores user accounts and sessions. Render automatically deploys pushes to `main`.

Build: `npm ci --include=dev && npm run build`

Start: `npm run server`

Required production configuration: `NODE_ENV=production`, `MONGODB_URI`, `GOOGLE_CLIENT_ID` (for Google sign-in), `COOKIE_SECURE=true`, and `APP_ORIGIN`. Register the deployed HTTPS origin in Google Cloud. The application uses the hosting platform's `PORT`.

## Demo scope

Marketing analysis, content generation, customer messages, social publishing, payment flows and metrics use simulated data. This is a functional authentication and UI prototype, not a fully integrated marketing service. Workspace changes remain in browser storage; local accounts are not migrated to the hosted database. Google sign-in was tested on the deployed site, but availability for all external accounts has not been verified. A separate employee portal is not implemented.

## Security

Environment files, local authentication data, dependencies and build artifacts are excluded from Git. Do not commit database credentials or OAuth secrets. The backend verifies Google ID tokens and checks session and role permissions on protected endpoints. Further security review is recommended before production use.
