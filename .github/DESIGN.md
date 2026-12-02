# Family Tree Design System

The frontend uses the project theme in `frontend/src/app/globals.css`, Tailwind CSS v4, and shadcn/ui. Keep this document aligned with those CSS variables and with `frontend/components.json`.

## Foundations

### Color tokens

Use semantic CSS variables and Tailwind utilities instead of introducing new raw color values.

| Token | Light theme | Purpose |
|---|---|---|
| `background` / `foreground` | `oklch(0.98 0 0)` / `oklch(0.24 0 0)` | Page canvas and primary text |
| `card` / `card-foreground` | `oklch(0.99 0 0)` / `oklch(0.24 0 0)` | Cards and panels |
| `primary` / `primary-foreground` | `#cc501e` / white | Main actions and emphasis; dark theme primary is `#e66d3d` |
| `secondary` / `secondary-foreground` | `oklch(0.92 0.07 74.37)` / `oklch(0.35 0.07 40.83)` | Secondary actions and warm surfaces |
| `muted` / `muted-foreground` | `oklch(0.95 0 0)` / `oklch(0.50 0 0)` | Quiet surfaces and supporting text |
| `accent` / `accent-foreground` | `oklch(0.93 0 0)` / `oklch(0.24 0 0)` | Hover and selected states |
| `border` / `input` | `oklch(0.88 0 0)` | Dividers, outlines and form controls |
| `ring` | `#cc501e` (light), `#e66d3d` (dark) | Keyboard focus indicator |
| `sidebar` family | `--sidebar*` variables in globals.css | Sidebar surface, text, active and border colors |

Dark values are defined by the `.dark` variables in `globals.css`. Use semantic tokens so components adapt to either theme.

Domain accents remain available for family-tree data: `brand-teal` for men, `brand-pink` for women, `brand-ochre` for generation boundaries, and `brand-lavender` for supporting accents. Do not use these in place of semantic page, card or text tokens.

### Typography

- **Application typography:** Commissioner from Google Fonts, used consistently for headings, body text, navigation, and code (`font-heading`, `font-sans`, `font-serif`, `font-mono`). Body line-height is 1.65.
- Prefer the existing text scale and use sentence case for interface labels.

### Shape and depth

- Base radius: `--radius: 0.625rem`; use the generated shadcn radius scale.
- Prefer borders and subtle theme shadows. Avoid heavy, decorative elevation.
- Use the project's semantic colors for hover, selected, error, disabled and focus states.

## Component system

- Use shadcn components from `frontend/src/components/ui/` for buttons, inputs, separators, tooltips, sheets and navigation primitives.
- Compose application-specific components from those primitives; keep component variants in their local APIs.
- Use `cn` from `src/lib/utils` when combining conditional Tailwind classes.
- Shared application shell and navigation live in `src/components/WorkspaceShell/WorkspaceShell.tsx`.
- Main routes `/`, `/persons`, and `/events` share the responsive sidebar and top header. `/login` and `/guest-login` use a focused standalone layout.
- The family graph keeps its domain-specific male/female node accents and ochre generation frames.

## Responsive and accessible behavior

- Design mobile-first. The sidebar opens off-canvas on narrow screens and supports collapse on desktop.
- Preserve a single scrollable content area per route; keep the family graph canvas sized to the viewport area below the shared header.
- Keep links and buttons keyboard reachable, retain visible focus rings, and provide accessible names for icon-only controls.
- Ensure navigation state is indicated by more than color alone where practical.
