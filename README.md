# Universe Frontend — Auth Test Client

Next.js (App Router) frontend to test the **Universe** backend authentication:

- HttpOnly cookie auth (`access_token` + `refresh_token`)
- Automatic refresh on `token_expired`
- Google Sign-In (redirect)
- Protected call to `GET /api/user/data`
- Sign up / sign in / sign out

Designed to deploy on **Vercel** while the API runs on **Render**.

---

## Quick start (local)

```bash
cd universe-frontend
cp .env.example .env.local
# Edit NEXT_PUBLIC_API_URL if your API is not on http://localhost:4000

npm install
npm run dev
```

Open http://localhost:3000

### Backend must allow this origin

In the backend `.env` (or Render env):

```env
FRONTEND_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:4000
# NODE_ENV=development  → cookies use SameSite=Lax (fine for localhost)
```

Restart the backend after changing env.

---

## Deploy frontend on Vercel

1. Push this folder to a Git repo (or import the directory).
2. Create a new Vercel project from that repo.
3. Set environment variable:

   | Name | Value |
   |------|--------|
   | `NEXT_PUBLIC_API_URL` | `https://YOUR-API.onrender.com` (no trailing slash) |

4. Deploy. Note the production URL, e.g. `https://universe-auth.vercel.app`.

5. **Update the backend** (Render env):

   ```env
   FRONTEND_URL=https://universe-auth.vercel.app
   BETTER_AUTH_URL=https://YOUR-API.onrender.com
   NODE_ENV=production
   ```

6. Redeploy / restart the backend so CORS + trusted origins pick up the new frontend URL.

---

## Google Sign-In setup

1. Google Cloud Console → APIs & Services → Credentials → Create OAuth 2.0 Client ID (Web application).
2. **Authorized redirect URI** (must match backend):

   ```
   https://YOUR-API.onrender.com/api/auth/callback/google
   ```

   For local:

   ```
   http://localhost:4000/api/auth/callback/google
   ```

3. Put the values on the **backend** only:

   ```env
   GOOGLE_CLIENT_ID=....apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-....
   ```

4. Restart backend. Use "Continue with Google" on the login page.

> Cross-domain cookie caveat still applies after Google redirect. If Safari/Firefox drop the session cookie, the dashboard will show not signed in even though Google succeeded.

---

## Testing checklist

| Test | How |
|------|-----|
| Sign up | `/signup` → check email / backend console for verification link |
| Sign in | `/login` → should land on `/dashboard` with user info |
| Cookies work | Dashboard shows session + `/api/user/data` returns 200. `document.cookie` stays empty for auth cookies (HttpOnly). |
| Refresh | Click **Force refresh** — should succeed while refresh cookie is valid |
| Protected API | **Reload /api/user/data** after login |
| Sign out | Clears session; subsequent protected calls return 401 |
| Google | Button on login page (requires backend Google env) |
| Cookie blocked? | If login "succeeds" but dashboard is empty / 401 in Safari → third-party cookie blocking. Use Chrome first, then plan shared domain. |

---

## Project structure

```
src/
  app/
    page.tsx          # Landing
    login/page.tsx
    signup/page.tsx
    dashboard/page.tsx
  components/
    LoginForm.tsx
    SignupForm.tsx
    AuthStatus.tsx    # Session + cookie + API inspection panel
  lib/
    auth-client.ts    # better-auth client (credentials: include)
    api.ts            # fetch wrapper + refresh interceptor
    config.ts
```

---

## Cookie / CORS notes (Vercel + Render)

- Production cookies are `SameSite=None; Secure` so a different origin can receive them.
- Safari, Firefox (Total Cookie Protection), Brave, and Chrome Incognito often **block** those third-party cookies.
- Long-term fix: put frontend and API under the same parent domain, e.g.
  - `app.yourdomain.com` (Vercel)
  - `api.yourdomain.com` (Render)
  - Backend: `COOKIE_SAMESITE=lax` and `COOKIE_DOMAIN=.yourdomain.com`

Optional local same-origin trick: uncomment the rewrite in `next.config.ts` so the browser talks to `/api/*` on the Next origin (proxy to Render). Then cookies become first-party for local testing only.

---

## Scripts

```bash
npm run dev      # local
npm run build    # production build
npm run start    # run production build
```
