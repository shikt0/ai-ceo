# AI CEO — Marketing Workspace
A MERN marketing dashboard prototype for small businesses in Bangladesh. Features include a landing page, email and Google authentication, protected owner workspace, content calendar, approvals, demo inbox, analytics, team tasks and billing mockups.

## Local development
Run `npm install`, then copy .env.example to .env. In separate terminals run `npm run server` and `npm run dev`. Visit http://127.0.0.1:5178. Google sign-in requires a web OAuth client ID and registered origin. Local demo account storage is used if MongoDB is not configured.

## Deployment
Build with `npm ci --include=dev && npm run build`. Start with `npm run server` on a Node 22+ host. Set NODE_ENV=production, MONGODB_URI, GOOGLE_CLIENT_ID, COOKIE_SECURE=true and APP_ORIGIN to the public HTTPS origin. Register that origin in Google Cloud. In production Express serves the built React app and API on the same origin. MongoDB is required in production; private data and .env are ignored by Git.

## Limitations
Marketing content, messages, payments, social connections and analytics are simulated; dashboard changes are kept in user-specific browser storage. Real marketing integrations and employee portal are not implemented.