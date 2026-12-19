# Database

Sovereign uses one MongoDB database, named `sovereign`. This folder holds a copy of the starting data the app needs: the skill tree and the daily quests.

| File | Collection | Contents |
| --- | --- | --- |
| [`skill-nodes.json`](./skill-nodes.json) | `nodes` | The 8 skills on the planche tree, with their positions and prerequisites |
| [`daily-quests.json`](./daily-quests.json) | `quests` | The 4 daily quests, with their XP rewards and descriptions |

Every other collection is created by the app as people use it, so nothing else needs to be loaded:

| Collection | Created by | Holds |
| --- | --- | --- |
| `user`, `session`, `account`, `verification` | Better-Auth, on sign-up and sign-in | Accounts, hashed passwords and sessions |
| `users` | The API, on an account's first request | Each account's level, XP, mastered skills and completed quests |

No real user accounts are included, so the exports contain no personal data.

## Loading the data

**Option 1: the seed script (recommended).** With the API's `.env` filled in, from `dev/sovereign-api`:

```bash
npm run seed
```

The script writes the same data as these files. It updates each entry by its `key`, so it's safe to run again on a database that already has users.

**Option 2: `mongoimport`.** Using the [MongoDB Database Tools](https://www.mongodb.com/try/download/database-tools), from this folder, with your database address in place of the example:

```bash
mongoimport --uri "mongodb://127.0.0.1:27017/sovereign" --collection nodes --jsonArray --file skill-nodes.json
```

```bash
mongoimport --uri "mongodb://127.0.0.1:27017/sovereign" --collection quests --jsonArray --file daily-quests.json
```

Use these on an empty database only. To update data that's already loaded, use the seed script instead.

## Backups

To back up a live database, including accounts and progress:

```bash
mongodump --uri "<your MONGODB_URI>" --out ./backup-YYYY-MM-DD
```

Restore with `mongorestore --uri "<your MONGODB_URI>" ./backup-YYYY-MM-DD`. Backups contain account data, so keep them out of this repository.
