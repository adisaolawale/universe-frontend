"use client";

import { createAuthClient } from "better-auth/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://univrse-server.onrender.com";

/**
 * Better Auth client configured for cookie-based web authentication.
 * credentials: "include" is required so the browser sends/receives HttpOnly cookies.
 */
export const authClient = createAuthClient({
  baseURL: API_URL,
  fetchOptions: {
    credentials: "include",
  },
});

export const { signIn, signUp, signOut, useSession } = authClient;
