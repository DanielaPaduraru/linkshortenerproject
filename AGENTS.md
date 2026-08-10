<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Link Shortener — Agent Instructions

This is a link shortener application built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Drizzle ORM (Neon/PostgreSQL), Clerk authentication, and shadcn/ui (`base-nova` style with `@base-ui/react` primitives).


## Quick Rules

- Default to **Server Components**. Add `"use client"` only when state, effects, or browser APIs are required.
- All Tailwind configuration is in `app/globals.css` — there is no `tailwind.config.js`.
- UI components use `@base-ui/react` primitives, **not Radix UI**.
- All database table definitions belong in `db/schema.ts`.
- Never interpolate raw SQL — use Drizzle ORM operators.
- Store Clerk's `userId` string as `text` in the database; never store passwords or PII.
- Use `@/*` path aliases for all cross-directory imports.

