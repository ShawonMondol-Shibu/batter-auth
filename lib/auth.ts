import { db } from "@/drizzle/db";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
    emailAndPassword:{
        enabled: true,
    },
    session:{
        cookieCache: {
            enabled: true,
            maxAge: 60, // in seconds
        }
    },
    socialProviders:{
        google:{
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
            enabled: true,
            prompt: "select_account",
        }
    },
    plugins: [nextCookies(), ], // for allwing next.js to handle cookies
    database: drizzleAdapter(db, {
        provider: "pg", // or "mysql", "sqlite"
    }),
});