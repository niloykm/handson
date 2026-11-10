# HANDSON UI/UX DESIGN SYSTEM

## 1. Anti-Slop Core Principles
- Zero AI-generated stock renders or uncanny 3D imagery.
- Zero generic 3-card identical feature grids. Use structured asymmetric Bento or list-detail panels.
- Zero uncontrolled whitespace: eliminate gap-24/py-32 dead zones. Anchor content with meaningful data density.
- Surface geometry: strict `rounded-md` (6px) or `rounded-lg` (8px). No cartoonish `rounded-3xl` shells.
- Monochromatic, high-contrast palette: Zinc/Neutral dark palette (`#09090b`, `#18181b`, `#27272a`) paired with crisp white borders (`border-white/10`) and intentional accent tokens.

## 2. Typography & Density
- Headings: `font-semibold tracking-tight leading-tight`.
- Monospace Data: `font-mono tabular-nums text-xs` for metrics, code snippets, status tags, and steps.
- Contrast: Full WCAG AA compliance. Secondary text strictly `text-neutral-400 dark:text-neutral-400` (no washed-out gray-on-gray).

## 3. Tactile States & Micro-Interactions
- Fast, predictable transitions: `transition-all duration-150 ease-out`.
- Explicit `:hover`, `:active`, and `:focus-visible` styles on all clickable nodes.
- Skeleton loading screens and explicit empty states for all dynamic views.
