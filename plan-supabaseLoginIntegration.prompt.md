Replace the unused Appwrite auth client with Supabase, add a dedicated email/password login page, and gate the existing `/home` route behind auth. The recommended shape is a small shared Supabase client plus a thin auth state layer so session restore, redirects, login, and logout all behave consistently instead of scattering auth calls across pages.

**Steps**

1. Add `@supabase/supabase-js` and define the Vite env contract with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Replace the current backend auth entry point in [src/lib/appwrite.ts](src/lib/appwrite.ts) with a Supabase client module under `src/lib`, with early env validation so missing config fails clearly.
3. Add a minimal auth store/provider to hold `session`, `user`, and loading state, fetch the initial session on startup, and subscribe to Supabase auth changes.
4. Update [src/App.tsx](src/App.tsx) to add `/login`, protect `/home`, keep `/login` public-only, and redirect users based on auth state.
5. Create a login page under `src/pages` that reuses [src/ui/components/TextField.tsx](src/ui/components/TextField.tsx), [src/ui/components/Button.tsx](src/ui/components/Button.tsx), and [src/ui/components/Alert.tsx](src/ui/components/Alert.tsx) for email/password sign-in, error handling, and loading state.
6. On successful login, navigate to `/home` and log the authenticated user details to the browser console.
7. Expose `signOut` through the auth layer and wire it into the active app shell if needed, using the existing logout pattern in [src/ui/layouts/DefaultPageLayout.tsx](src/ui/layouts/DefaultPageLayout.tsx) as a reference if that layout becomes relevant.
8. Remove obsolete Appwrite references and do a final pass for stale imports or env usage.

**Relevant files**

- [package.json](package.json): add the Supabase dependency.
- [src/App.tsx](src/App.tsx): current router seam for `/login`, redirects, and guards.
- [src/lib/appwrite.ts](src/lib/appwrite.ts): current backend client to replace.
- [src/pages/HomePage.tsx](src/pages/HomePage.tsx): authenticated shell host for the `/home` tree.
- [src/pages/OrganizationsPage.tsx](src/pages/OrganizationsPage.tsx): current post-login landing content.
- [src/ui/components/TextField.tsx](src/ui/components/TextField.tsx): email/password inputs.
- [src/ui/components/Button.tsx](src/ui/components/Button.tsx): submit/loading button.
- [src/ui/components/Alert.tsx](src/ui/components/Alert.tsx): auth error display.
- [src/ui/layouts/RootPageLayout.tsx](src/ui/layouts/RootPageLayout.tsx): likely visual wrapper for a standalone login page.

**Verification**

1. Start the app with valid Supabase env vars and confirm missing vars fail clearly.
2. Open `/login` while signed out and verify the form renders and submits cleanly.
3. Sign in with valid credentials and verify redirect to `/home` plus user details logged in the console.
4. Sign in with invalid credentials and verify a readable error appears without leaving `/login`.
5. Refresh after login and verify session restoration keeps the user on the authenticated route.
6. Sign out and verify the app returns to `/login`.
7. Run the repo checks, at minimum `build` and `lint`.

**Decisions**

- Supabase should replace Appwrite for this auth work.
- Config should come from Vite env vars.
- Successful login should route to `/home`.
- Included scope: client setup, login page, email/password auth, session persistence, route guards, and logging user details on success.
- Excluded scope: signup, reset password, roles, and broader Appwrite data migration.

The plan is saved in `/memories/session/plan.md`. If this matches what you want, approve it and hand off to implementation.
