---
description: Read this before creating or modifying UI components in the project.
---

# UI Components

All UI elements in this app are built exclusively with **shadcn/ui**. Never create custom components from scratch — always use or extend shadcn/ui components.

## Rules

- **shadcn/ui is the only UI library.** Never build custom buttons, inputs, dialogs, cards, or any other UI primitives by hand.
- **Never use Radix UI directly.** This project uses `@base-ui/react` primitives under the hood via the `base-nova` style — shadcn/ui components already wrap them correctly.
- **Add components via the CLI**, not by hand: `npx shadcn@latest add <component>`. All generated files land in `components/ui/`.
- **Import from `@/components/ui/<component>`**, never from shadcn's source or node_modules directly.
- **Do not modify generated component files** unless absolutely necessary. Prefer composing components over editing primitives.
- **Icons use `lucide-react`** (configured in `components.json`). Do not introduce a second icon library.

## Adding a New Component

```bash
npx shadcn@latest add <component-name>
```

The component will be added to `components/ui/`. Import it with the `@/components/ui` alias:

```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
```

## Styling

- All theming is done via CSS variables in `app/globals.css`. **There is no `tailwind.config.js`.**
- Use Tailwind utility classes for layout and spacing. Do not write custom CSS unless overriding a CSS variable.
- The active style is `base-nova` with `neutral` base color and CSS variables enabled.

## What Not To Do

```tsx
// ❌ Never build a custom button
export function MyButton({ children }: { children: React.ReactNode }) {
  return <button className="bg-blue-500 px-4 py-2 rounded">{children}</button>;
}

// ✅ Always use the shadcn/ui component
import { Button } from "@/components/ui/button";
<Button variant="default">Click me</Button>;
```
