# AI CEO

A marketing workspace prototype for small businesses in Bangladesh. Plan a campaign, review social posts, and track the team's work from one dashboard.

**[Open the live demo](https://ai-ceo-demo-qdpd.onrender.com)** · [Run locally](#run-locally) · [Configuration and deployment](docs/setup.md)

![AI CEO dashboard showing audience growth, campaign metrics and two posts waiting for approval](docs/assets/dashboard.png)

## Try a campaign

1. Create an account and open **Content studio**. Choose **Create content**, enter a title, and generate a sample caption.
2. Save the draft, select **Submit review**, then go to **Approvals** to approve or reject it.
3. Schedule an approved post and find it in **Content calendar**. The sample campaign is set in December 2026.
4. Open **AI inbox** to try a suggested reply, update a task in **Team tasks**, or export the sample metrics from **Reports**.

The hosted demo may take a minute to wake up. Use sample business and customer information.

## What works in this prototype

| Area | Behavior |
| --- | --- |
| Accounts | Email signup, password login, optional Google sign-in, and a session-protected owner dashboard |
| Workspace | Editable business profile, drafts, approvals, task status, and replies saved per account in the current browser |
| Reporting | Charts, CSV export, and printable reports built from sample metrics |
| Simulation | AI analysis, captions, and reply suggestions use predefined examples. Scheduling, social connections, messaging, and billing never publish, send, or charge anything. |

## Run locally

Install Node.js 22 or newer with npm. The default setup runs without a database server or Google credentials.

```sh
git clone https://github.com/shikt0/ai-ceo.git
cd ai-ceo
npm ci
npm run server
```

Leave the API running. In a second terminal, run the following from the same directory.

```sh
npm run dev
```

Open [http://127.0.0.1:5178](http://127.0.0.1:5178) and create a local account. Vite forwards `/api` requests to Express on port 5180. Local accounts are separate from the hosted demo.

## Code guide

| Path | Responsibility |
| --- | --- |
| [src/App.jsx](src/App.jsx) and [src/api.js](src/api.js) | Routing, session checks, and HTTP requests |
| [src/public/](src/public/) | Landing page, signup, and sign-in |
| [src/dashboard/](src/dashboard/) | Workspace state, navigation, reusable components, and sample records |
| [src/dashboard/pages/](src/dashboard/pages/) | Individual screens, including the shared studio and approval view |
| [src/styles/](src/styles/) | Public site and workspace CSS |
| [server/](server/) | Express startup, API middleware, authentication, and MongoDB or local storage |
| [tests/](tests/) | API tests using temporary, isolated account data |

The frontend uses React, Vite, and Lucide icons. The Express API uses Mongoose for MongoDB and Google Identity Services for optional Google sign-in.

## Verify changes

```sh
npm test
npm run build
```

The tests cover local startup, session checks, signup, login, duplicate registration, and logout. The build writes the frontend to `dist/`. See the [setup guide](docs/setup.md) for storage details and production settings.
