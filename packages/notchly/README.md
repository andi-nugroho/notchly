# notchly

Notch-style toast notifications for React. It renders one polished dynamic
island at a time, morphs updates in place, and supports attached or floating
top and bottom placements.

## Installation

```bash
pnpm add notchly
pnpm add motion
```

### shadcn/ui

Install a thin wrapper in `components/ui` (it installs the package and Motion):

```bash
npx shadcn@latest add https://notchly.andidelouise.id/r/notchly-toaster.json
```

The wrapper exports `NotchlyToaster` and `notchlyToast`.

### AI agents

Install the bundled instructions for coding agents from the skills registry:

```bash
npx skills add andi-nugroho/notchly
```

Or install the bundled skill directly:

```bash
npx notchly add-skill
npx notchly add-skill --agents
npx notchly add-skill --dir .cursor/skills/notchly
```

## Setup

Mount one toaster near your application root.

```tsx
import { NotchlyToaster } from "notchly"

export function App({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <NotchlyToaster />
    </>
  )
}
```

## Usage

```tsx
"use client"

import { toast } from "notchly"

toast.success("Changes saved")

toast.error("Unable to save changes", {
  duration: 0,
  action: {
    label: "Retry",
    onClick: () => retrySave(),
  },
})
```

Use `toast()`, `toast.success()`, `toast.error()`, `toast.warning()`,
`toast.info()`, `toast.loading()`, and `toast.promise()`. A new toast replaces
the active toast; reusing an ID with `toast.update()` morphs the active island
in place.

```tsx
<NotchlyToaster position="bottom-center" mode="attached" animation="fluid" />
```

`position` accepts `"top-center"` or `"bottom-center"`; `mode` accepts
`"attached"` or `"floating"`; and animation presets are `"fluid"`,
`"gooey"`, `"smooth"`, `"subtle"`, and `"snappy"`.

Toasts announce status changes without moving focus. Dismissible toasts can
be closed with their button or Escape, and reduced-motion preferences retain a
brief opacity fade while removing movement.

## License

[MIT](./LICENSE)
