# Maintenance Plan

- **Sovereign: Calisthenics Engine**
- **Woodson Decius**
- **12.19.2026**

This plan explains how Sovereign is kept running, secure and up to date after launch: what gets checked, how often, and what to do when something goes wrong.

<br>

## What Needs Maintaining

| Part | Hosted on | Account owner | What can go wrong |
| --- | --- | --- | --- |
| Website (`dev/sovereign-app`) | Vercel, free plan | Woodson Decius | A failed build, a broken page after an update |
| API (`dev/sovereign-api`) | Render, free plan | Woodson Decius | The server crashing or sleeping, outdated packages |
| Database | MongoDB Atlas, free cluster | Woodson Decius | Running out of free storage, data loss |
| Code and documents | GitHub | Woodson Decius | — |

Passwords and secret keys are never stored in this repository. They live in each service's settings (Render's environment variables, Atlas's database users) and in a password manager. If the project is handed to someone else, they are transferred through each service's own team or ownership-transfer feature, never by email or chat.

<br>

## Schedule

### Weekly

- Open the live site, sign in, complete a quest and open the Skill Tree to confirm it works end to end.
- Check the Render logs for errors and crashes.
- Check the Vercel dashboard for failed deployments.
- Read any new feedback from users and add it to the backlog.

### Monthly

- Run `npm outdated` and `npm audit` in both `dev/sovereign-app` and `dev/sovereign-api`.
- Apply security fixes right away. Apply other updates on a branch, then run the test plan before merging.
- Back up the database with `mongodump` (see [`database/README.md`](../database/README.md)) and store the backup outside the repository.
- Check Atlas storage use against the free tier's 512 MB limit.
- Review Vercel Analytics: sign-ups, returning users, and where visitors drop off.

### Every Release

- Make changes on a feature branch, never directly on `dev` or `main`.
- Run `npm run lint` and `npm run build` in `dev/sovereign-app`.
- Run every test in the [Test Plan](./TestPlan.md) locally, then again on the live site after deploying.
- If the skill tree or quests changed, run `npm run seed` against the live database. It updates entries by key and never touches user progress.
- Update the README and the Test Plan if the change affects setup or features.

### Every Six Months

- Upgrade major versions of React, Vite, Express, Mongoose and Better-Auth, one at a time, testing after each.
- Make sure the Node.js version on Render is still supported, and upgrade it if not.
- Rotate `BETTER_AUTH_SECRET` and the Atlas database password. Rotating the secret signs every user out once.
- Review this plan and update anything that has changed.

<br>

## Security

- **Dependencies:** Better-Auth handles passwords and sessions, so its security updates are applied as soon as they're released.
- **Secrets:** stored only in hosting settings and local `.env` files, which git ignores. If a secret is ever exposed, it's rotated immediately.
- **Passwords:** checked for length, a letter and a number, and common choices, on the server as well as in the form. Better-Auth stores them hashed.
- **Database access:** the Atlas database user should have read and write access to the `sovereign` database only, not admin rights, and Network Access should list only the addresses that need it.

<br>

## When Something Breaks

1. **Check whether it's the API waking up.** Render's free plan sleeps after a quiet period, and the first visit can take up to a minute. The site shows a message while it waits.
2. **Check the API directly** at [two606-wdv349-deciuswoodson.onrender.com/health](https://two606-wdv349-deciuswoodson.onrender.com/health). If it doesn't answer `{"ok":true}`, read the Render logs.
3. **Roll back if a deploy caused it.** Both Vercel and Render can redeploy an earlier version from their dashboards in one click. Then fix the problem on a branch.
4. **Restore the database** from the latest `mongodump` backup only if data was lost or damaged.
5. **Write down what happened** in the log, with the cause and the fix, so it doesn't happen again.

<br>

## Future Development

The roadmap in the [Marketing, SEO and Analytics Plan](./marketing/DeciusWoodson_SEO_Plan.pdf) guides what comes next:

1. **Front Lever skill tree.** Skill trees are stored as seed data, so a new tree is mostly new entries in `seed.js` plus testing.
2. **Muscle-Up and Handstand Push-Up trees.**
3. **Smaller improvements** from beta feedback: a custom 404 page, profile pictures, and a layout that works on phones.

Each feature follows the release steps above.

<br>

## Costs

Sovereign runs entirely on free plans today. If traffic grows, the first upgrade would be Render's paid plan (so the API never sleeps), followed by a paid Atlas tier when storage nears the free limit.
