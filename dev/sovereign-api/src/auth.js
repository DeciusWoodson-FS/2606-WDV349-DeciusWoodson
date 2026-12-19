import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { username } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import { MAX_PASSWORD, MIN_PASSWORD, passwordProblem } from "./passwordRules.js";

for (const name of ["MONGODB_URI", "BETTER_AUTH_SECRET", "BETTER_AUTH_URL"]) {
  if (!process.env[name]) {
    throw new Error(`${name} is not set. Copy .env.example to .env and fill it in.`);
  }
}

// The frontend's address. Only this origin may call the auth routes from a browser.
export const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

// Better-Auth talks to MongoDB through the official driver rather than Mongoose.
// It stores its data in its own `user`, `session`, and `account` collections, so
// it never touches the `users` collection that holds skill tree progress.
const client = new MongoClient(process.env.MONGODB_URI);

// Transactions keep multi-step writes, like creating an account and its first
// session, all-or-nothing. Atlas supports them; a local standalone MongoDB doesn't,
// so they're switched on with MONGODB_TRANSACTIONS=true in production.
const useTransactions = process.env.MONGODB_TRANSACTIONS === "true";

export const auth = betterAuth({
  // BETTER_AUTH_SECRET and BETTER_AUTH_URL are read from the environment.
  // The database name comes from the end of MONGODB_URI (for example `/sovereign`).
  database: mongodbAdapter(client.db(), useTransactions ? { client } : {}),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: MIN_PASSWORD,
    maxPasswordLength: MAX_PASSWORD,
  },
  // Better-Auth only checks password length, so sign-up also runs Sovereign's own
  // rules (a letter, a number, and not a common password) before an account is made.
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const password = typeof ctx.body?.password === "string" ? ctx.body.password : "";
      const problem = passwordProblem(password);
      if (problem) throw new APIError("BAD_REQUEST", { code: "WEAK_PASSWORD", message: problem });
    }),
  },
  // Usernames are unique (3-30 letters, numbers, underscores, or dots) and can be
  // used to sign in instead of an email. `displayUsername` keeps the original casing.
  plugins: [username()],
  trustedOrigins: [clientOrigin],
});
