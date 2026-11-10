# ENGINEERING STANDARDS

- Strict TypeScript: Zero `any`. Enforce explicit interfaces/types for all components and props.
- Next.js / React best practices: Isolate Client Components (`'use client'`) only to interactive boundaries; keep layouts and static sections as Server Components.
- Semantic HTML: Use `main`, `nav`, `section`, `article`, `header`, `footer`, and proper heading tags (`h1`-`h4`).
- Zero layout shift: Set explicit widths/heights or aspect ratios on media and mockups.
- Responsive breakpoints: Flawless layout rendering at 390px (mobile), 768px (tablet), and 1440px (desktop). Zero horizontal scroll (`overflow-x`).
