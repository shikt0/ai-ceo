# Configuration and deployment

[Back to the project](../README.md)

## Local development

The default `npm run server` and `npm run dev` commands work with no environment file. To enable optional services, copy [`.env.example`](../.env.example) to `.env` at the project root, edit the copy, and restart the server.

| Variable | Local default | When to set it |
| --- | --- | --- |
| `MONGODB_URI` | Empty | Supply a MongoDB connection string for shared account storage. Required in production. |
| `GOOGLE_CLIENT_ID` | Empty | Enable Google sign-in with a web OAuth client ID. Register the exact frontend origin, including its port, in Google Cloud. |
| `APP_ORIGIN` | Empty | Allow browser requests from your deployed HTTPS origin, without a trailing slash. The server also accepts Render's `RENDER_EXTERNAL_URL`. |
| `COOKIE_SECURE` | `false` | Set to `true` for HTTPS. Production always uses secure cookies. |
| `PORT` | `5180` | The hosting platform normally supplies this. For a different local port, also update the proxy in [vite.config.js](../vite.config.js). |
| `NODE_ENV` | Unset | Use `production` to serve the built client through Express. |

For local Google sign-in, register `http://127.0.0.1:5178` as an authorized JavaScript origin. The app needs the client ID only. Email signup works with this field empty.

## Where data lives

- **Accounts and sessions** use MongoDB when configured. Without it, development writes to the ignored `server/data/auth.json` file. Changing stores does not migrate accounts.
- **Session cookies** are HTTP-only and last up to seven days. The server stores a digest of the session token and hashes passwords with scrypt.
- **Workspace edits** use browser local storage keyed by account ID. Signing in from a different browser starts with the sample workspace. Clearing site data removes local edits.

Keep `.env`, database credentials, session data, and account files out of commits. Use fictional content in screenshots and examples.

## Deploy on Render

Use a Node.js web service with the repository root as its working directory. The existing demo is configured to deploy from `main`.

| Setting | Value |
| --- | --- |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm run server` |
| Environment | `NODE_ENV=production`, `MONGODB_URI`, `APP_ORIGIN`, and `COOKIE_SECURE=true` |
| Optional Google login | Set `GOOGLE_CLIENT_ID` and register the public HTTPS origin with the OAuth client. |

Express serves the compiled React app and API from the same origin. Check `GET /api/health` for an OK status and the expected storage mode. Verify that a signed-out visit to `/dashboard` opens sign-in.

## Troubleshooting

- If the local UI loads but signup fails, check [API health](http://127.0.0.1:5180/api/health) and confirm that both terminals are running.
- If a session disappears after refreshing a local HTTP page, check that `COOKIE_SECURE` is false and use the same hostname throughout.
- If Google sign-in is unavailable, check the client ID and exact JavaScript origin. Local and hosted origins must each be registered.
