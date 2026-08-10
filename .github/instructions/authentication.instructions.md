---
description: Read this before implementing or modifying authentication in the project.
---

# Authentication

All authentication in this app is handled exclusively by **Clerk**. No other auth library, custom session handling, or JWT implementation should ever be introduced.

## Rules

- **Clerk is the only auth provider.** Never use NextAuth, next-iron-session, custom JWTs, or any other auth mechanism.
- **Never store passwords or sensitive PII.** Only store Clerk's `userId` (a `text` string) in the database.
- **Sign-in and sign-up must always open as a modal.** Use `<SignInButton mode="modal">` and `<SignUpButton mode="modal">`. Never navigate to a standalone `/sign-in` or `/sign-up` page.
- **`/dashboard` is a protected route.** Unauthenticated users must be redirected to the homepage (or a sign-in modal). Enforce this in `middleware.ts` using Clerk's `clerkMiddleware` with `createRouteMatcher`.
- **Authenticated users visiting `/` must be redirected to `/dashboard`.** Check auth state server-side in the homepage and redirect immediately.

## Implementation Patterns

### Middleware — protect `/dashboard`

```ts
// middleware.ts (project root)
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtected = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtected(req)) {
    await auth.protect(); // redirects unauthenticated users
  }
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
```

### Homepage redirect for signed-in users

```tsx
// app/page.tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();
  if (userId) redirect("/dashboard");

  // render marketing / landing page ...
}
```

### Modal sign-in / sign-up buttons

```tsx
// Use these in layout or any UI component — never link to /sign-in or /sign-up pages
import { SignInButton, SignUpButton } from "@clerk/nextjs";

<SignInButton mode="modal">
  <button>Sign in</button>
</SignInButton>

<SignUpButton mode="modal">
  <button>Sign up</button>
</SignUpButton>
```

### Reading the current user (Server Components)

```ts
import { auth, currentUser } from "@clerk/nextjs/server";

const { userId } = await auth(); // lightweight — just the ID
const user = await currentUser(); // full profile when needed
```

### Reading the current user (Client Components)

```tsx
"use client";
import { useAuth, useUser } from "@clerk/nextjs";

const { userId, isSignedIn } = useAuth(); // lightweight
const { user } = useUser(); // full profile
```

## `ClerkProvider` placement

`<ClerkProvider>` wraps the entire app in `app/layout.tsx`. Do not add it to individual pages or nested layouts.

## Environment variables

| Variable                            | Purpose               |
| ----------------------------------- | --------------------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Client-side Clerk key |
| `CLERK_SECRET_KEY`                  | Server-side Clerk key |

Both must be present in `.env.local`. Never commit these values.
