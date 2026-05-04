import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";

const db = {
  user: [],
  session: [],
  account: [],
  verification: [],
};

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET ?? "dev-secret-32-chars-long-for-sure!!",
  baseURL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  emailAndPassword: {
    enabled: true,
  },
  database: memoryAdapter(db),
});