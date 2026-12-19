# sovereign-app

Frontend for the Sovereign calisthenics skill-tree app. React 19 with Vite, Tailwind CSS 4 and React Router 7, talking to the API in `dev/sovereign-api`. Accounts use the Better-Auth client.

## Setup

The API needs to be running first (see [`dev/sovereign-api`](../sovereign-api/README.md)).

```bash
npm install
cp .env.example .env    # optional, see below
npm run dev              # http://localhost:5173
```

`VITE_API_URL` is the API's address. Leave it unset to use the defaults: `http://localhost:4000` while developing, and the site's own address in production, where `vercel.json` forwards `/api` requests to the API. The API only accepts requests from the address in its `CLIENT_ORIGIN` setting, so that has to match the address this app runs on.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reloading |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Pages

| Route | Page |
| --- | --- |
| `/login`, `/register` | Sign in and create an account. Only shown when signed out. |
| `/dashboard` | Daily quests, skill progress and recent achievements. Shows the "How it works" guide on a first visit. |
| `/skill-tree` | The draggable skill tree, where skills are marked as mastered |
| `/profile` | Level, XP and every mastered skill |

The signed-in pages redirect to `/login` when there's no session, and any unknown address goes to `/dashboard`.

## Project structure

```
src/
├── App.jsx            Routes and the shared page backgrounds
├── main.jsx           Entry point; loads the fonts and the router
├── index.css          Tailwind, fonts and the drafting-box styles
├── components/
│   ├── AuthGuards.jsx     RequireAuth and GuestOnly route guards
│   ├── AuthLayout.jsx     Split-screen layout for sign in and register
│   ├── NavMenu.jsx        The menu shared by every signed-in page
│   ├── PasswordInput.jsx  Password field with a Show/Hide toggle
│   └── WelcomeGuide.jsx   The "How it works" walkthrough
├── hooks/
│   ├── useApi.js          Loads API data with loading, error and reload states
│   └── useSlowLoading.js  Detects long waits, like the API's free host waking up
├── lib/
│   ├── api.js             API requests, and the session-expired event
│   ├── authClient.js      Better-Auth client setup
│   ├── authValidation.js  Sign in and register form checks, and error messages
│   └── progress.js        How full the XP bar is
└── pages/             One component per route
public/
├── Tree.png           Skill tree background art
├── name-plate.png     Dashboard name plate
├── favicon.svg
└── fonts/             Frontage, used for the Sovereign logo
```

## Deployment

The site is deployed on Vercel from the `dev` branch, with `dev/sovereign-app` as the root directory. `vercel.json` sends `/api/*` requests to the API on Render, so the browser only ever talks to the site's own address, and sends every other address to `index.html` so React Router can handle it.
