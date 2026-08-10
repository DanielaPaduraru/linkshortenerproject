---
description: Follow these rules when creating or modifying server actions for data mutations in this app.
applyTo: "**/actions.ts"
---

# Server Actions

## File Conventions

- All data mutations **must** use server actions — never mutate data from route handlers or directly in components.
- Server action files **must** be named `actions.ts` and colocated in the same directory as the client component that calls them.
- Add `"use server"` at the top of every `actions.ts` file.

## Calling Server Actions

- Server actions **must** be called from **client components** (`"use client"`).
- Do not call server actions from server components or other server actions.

## Input Types

- All parameters **must** have explicit TypeScript types.
- **Never** use `FormData` as a parameter type — define a typed object instead.

```ts
// ✅ correct
async function createLink(data: { url: string; slug: string }) {}

// ❌ wrong
async function createLink(data: FormData) {}
```

## Return Values

- Server actions **must never throw**. Always return a typed result object.
- Return `{ error: string }` for failures and `{ success: true, data?: ... }` for success.

```ts
// ✅ correct
try {
  const link = await createLinkRecord({ userId, url, slug });
  return { success: true, data: link };
} catch {
  return { error: "Failed to create link" };
}

// ❌ wrong
throw new Error("Something went wrong");
```

## Validation

- **All** inputs must be validated with **Zod** before any other logic runs.

```ts
const schema = z.object({ url: z.string().url(), slug: z.string().min(1) });
const parsed = schema.safeParse(data);
if (!parsed.success) return { error: "Invalid input" };
```

## Authentication

- Every server action **must** check for a logged-in user (via Clerk) **before** any database operation.
- Return `{ error: "Unauthorized" }` — do not throw.

```ts
const { userId } = await auth();
if (!userId) return { error: "Unauthorized" };
```

## Database Access

- Database operations **must** go through helper functions in the `/data` directory.
- **Never** use Drizzle queries directly inside a server action.

```ts
// ✅ correct
import { createLinkRecord } from "@/data/links";
await createLinkRecord({ userId, url, slug });

// ❌ wrong
await db.insert(links).values({ userId, url, slug });
```
