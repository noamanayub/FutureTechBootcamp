# PHASE 4 — UI Design System

All components inherit tokens from `01_brand_analysis_and_style_guide.md`. Implementation lives in `frontend/css/design-system.css`.

## Buttons
- `.btn-primary`: 1px solid gold border, transparent bg, ink text → gold bg, cream text on hover (300ms)
- `.btn-secondary`: solid ink bg, cream text → gold-dark bg on hover
- `.btn-text`: no border/bg, underline grows left-to-right on hover

## Cards
- Product Card: white bg, no border-radius, 1px hairline border `rgba(28,27,25,0.08)`, image zoom 1.03x on hover, price in gold
- Review Card: cream bg, star row (thin-line stars), italic quote, small-caps name

## Forms
- Inputs: bottom-border only (no boxed border), ink text, gold underline on focus, label floats up on focus/fill
- Dropdowns/Selects: same underline style, thin chevron icon
- Checkboxes/Radios: custom thin-line square/circle, gold check/dot on select

## Badges / Tags
- Uppercase, 11px, 0.15em tracking, thin border pill only for scent-family tags (e.g. "WOODY"), no filled badges except "SOLD OUT" (ink fill, cream text)

## Navigation
- See Phase 3 spec — sticky, transparent→solid, off-canvas drawer <992px

## Footer
- Dark section, 4-column responsive → stacked accordion on mobile

## Modals
- Cream bg, no radius, thin gold top border accent, fade+scale(0.98→1) entrance, barely-there shadow

## Pagination
- Numbers only, gold underline on active, no boxed buttons

## Breadcrumbs
- Small-caps, gold "/" separators

## Loading Screens / Skeleton Loaders
- Shimmer using `--color-taupe` → `--bg-secondary` gradient sweep, 1.2s ease-in-out loop

## Error States
- Ink text, single gold-outline icon, calm tone: "We couldn't find that page." + "Return Home" text-link

## Empty States (cart/wishlist)
- Centered thin-line icon, "Your bag is empty" + CTA to Shop

## Success Messages
- Toast: cream bg, gold left-border accent, ink text, auto-dismiss 4s, slide-in from top-right
