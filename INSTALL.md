# Installing Sovereign

These steps install Sovereign on your own computer or server so it can be evaluated. There are two ways to run it:

- **[Part A: Quick install](#part-a-quick-install)** runs the app in development mode. It's the fastest way to try every feature, and takes about 10 minutes.
- **[Part B: Production server](#part-b-production-server)** builds the site and runs it behind a web server, the way it runs live.

The live version is at [sovereign-one-sigma.vercel.app](https://sovereign-one-sigma.vercel.app) if you'd rather not install anything.

## What you need

- **[Node.js](https://nodejs.org) 22 or newer.** Check with `node --version`.
- **A MongoDB database**, either:
  - [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed and running locally, or
  - a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.
- **Git**, to download the code.

## What's in the repository

| Folder | Contents |
| --- | --- |
| `dev/sovereign-api` | The API: Node.js, Express, MongoDB and Better-Auth |
| `dev/sovereign-app` | The website: React, Vite and Tailwind CSS |
| `database` | The skill tree and quest data, with loading instructions |
| `docs` | Every project document, listed in [`docs/README.md`](./docs/README.md) |

---

## Part A: Quick install

### 1. Download the code

```bash
git clone https://github.com/DeciusWoodson-FS/2606-WDV349-DeciusWoodson.git
```

```bash
cd 2606-WDV349-DeciusWoodson
```

### 2. Set up the API

```bash
cd dev/sovereign-api
```

```bash
npm install
```

```bash
cp .env.example .env
```

Open `.env` in a text editor and set these values:

| Setting | Value |
| --- | --- |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/sovereign` for a local database. For Atlas, use your cluster's address and keep `/sovereign` at the end. |
| `MONGODB_TRANSACTIONS` | `false` for a local database, `true` for Atlas |
| `BETTER_AUTH_SECRET` | Any random text of at least 32 characters. To generate one, run `openssl rand -base64 32`. |
| `BETTER_AUTH_URL` | `http://localhost:4000` |
| `CLIENT_ORIGIN` | `http://localhost:5173` |

### 3. Load the database

This loads the skill tree and the daily quests:

```bash
npm run seed
```

You should see `Seeded 8 nodes and 4 quests.` The [`database`](./database/README.md) folder also has the same data as JSON files, if you'd rather load it with `mongoimport`.

### 4. Start the API

```bash
npm run dev
```

Leave this terminal open. Visit [http://localhost:4000/health](http://localhost:4000/health); it should show `{"ok":true}`.

### 5. Start the website

Open a **second** terminal in the repository folder:

```bash
cd dev/sovereign-app
```

```bash
npm install
```

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Use the address exactly as written: the API only accepts sign-ins from `http://localhost:5173`, so `127.0.0.1:5173` won't work.

### 6. Try it

1. Click **Create account** and register. Passwords need at least 8 characters, with a letter and a number.
2. Read the "How Sovereign works" guide, then check off a daily quest to earn XP.
3. Open the menu, go to **Skill Tree**, select **Standard Pushup** and click **Mark as Mastered**.
4. See your level and mastered skills on **Profile**.

---

## Part B: Production server

In production, one web server serves the website and forwards every `/api` request to the API. The browser then only ever talks to one address, which keeps the sign-in cookie working.

These steps use `https://sovereign.example.com` as the site's address. Replace it with yours.

### 1. Set up and start the API

Follow Part A, steps 1 to 3, with these `.env` values instead:

| Setting | Value |
| --- | --- |
| `BETTER_AUTH_URL` | `https://sovereign.example.com` |
| `CLIENT_ORIGIN` | `https://sovereign.example.com` |
| `PORT` | `4000`, or any free port. The web server forwards to it. |

Then start it without the file watcher:

```bash
npm start
```

To keep it running after you log out and restart it after a reboot, use a process manager such as [pm2](https://pm2.keymetrics.io): `npx pm2 start src/server.js --name sovereign-api`.

### 2. Build the website

From `dev/sovereign-app`, with no `.env` file (or with `VITE_API_URL` removed from it), so the site sends API requests to its own address:

```bash
npm install
```

```bash
npm run build
```

This creates the finished site in `dev/sovereign-app/dist`.

### 3. Configure the web server

The web server needs to do three things:

1. Forward `/api/` requests to the API on port 4000.
2. Serve the files in `dist`.
3. Send every other address to `index.html`, so pages like `/dashboard` load on refresh.

An example for [nginx](https://nginx.org):

```nginx
server {
    listen 80;
    server_name sovereign.example.com;

    root /path/to/2606-WDV349-DeciusWoodson/dev/sovereign-app/dist;
    index index.html;

    location /api/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Add HTTPS, for example with [Certbot](https://certbot.eff.org). Sign-in cookies are marked secure when `BETTER_AUTH_URL` starts with `https://`, so the site must be served over HTTPS to sign in.

**Hosting on Vercel and Render instead:** this is how the live site runs. See [Deployment](./README.md#deployment) in the README. `dev/sovereign-app/vercel.json` does the same job as the nginx example.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The API exits with "... is not set" | A setting is missing from `dev/sovereign-api/.env`. Compare it with `.env.example`. |
| The API can't connect to MongoDB | Check MongoDB is running, or that the Atlas address and password are right. On Atlas, allow your server's IP address under Network Access. |
| "Can't reach the server" on the website | The API isn't running, or isn't on the address the site expects. Check `/health`. |
| Sign-in fails, or you're sent back to the login page | The site's address must match `CLIENT_ORIGIN` and `BETTER_AUTH_URL` exactly, including `http` or `https` and the port. |
| The skill tree and quests are empty | The database wasn't loaded. Run `npm run seed` in `dev/sovereign-api`. |
| Data is saved to a database named `test` | The `MONGODB_URI` is missing `/sovereign` at the end. |
