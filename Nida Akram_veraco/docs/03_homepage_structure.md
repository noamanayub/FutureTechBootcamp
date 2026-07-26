# PHASE 3 — Homepage Structure (Top to Bottom)

## 1. Announcement Bar
- Ink background, cream 12px tracked-caps text: "COMPLIMENTARY SHIPPING ON ORDERS OVER $150"
- No animation, static, dismissible (X on right)

## 2. Navigation
- Transparent over hero, solidifies to cream on scroll (200ms fade)
- Centered logo mark, left: Shop/Collections/About, right: Search/Account/Wishlist/Cart icons (thin-line)
- Underline-grow hover on text links

## 3. Hero
- Full-bleed product/lifestyle photo (warm linen texture background), right-aligned copy block on cream overlay panel
- Headline in Playfair Display 56px, subhead in Jost 16px letter-spaced
- Single CTA button (outline gold → fills on hover)
- Fade+8px-rise entrance animation

## 4. Featured Collection
- 3-column asymmetric layout (1 large + 2 stacked smaller images)
- Gold eyebrow label above each: "THE BOTANICAL EDIT"

## 5. Best Sellers
- 4-col product grid (desktop) / 2-col (tablet) / 1-col (mobile)
- Product card: image (1.03x hover zoom), name, top notes, price, quick-add icon on hover

## 6. Luxury Experience (value props)
- 3-col icon+text row: "Hand-Blended in Small Batches" / "Ethically Sourced Ingredients" / "Complimentary Gift Wrapping"
- Thin-line icons, centered, generous spacing

## 7. Brand Story
- Split layout: image left, copy right (reversed on alternate homepage sections for rhythm)
- Ink-on-cream, Playfair headline, Jost body, "Read Our Story" text-link with underline animation

## 8. Ingredients
- Full-width dark section (`--bg-dark`) for contrast pacing
- 3–4 ingredient spotlights (e.g. Bulgarian Rose, Sandalwood) with botanical line illustration + short sensory copy

## 9. Fragrance Notes
- Visual "pyramid" diagram: Top / Heart / Base, thin gold connecting lines

## 10. Collections
- Horizontal scroll or 3-col cards linking to Collection Detail pages

## 11. Testimonials
- Centered single-quote carousel, serif italic quote, small-caps attribution, gold quotation mark glyph

## 12. Instagram Gallery
- 6-image grid, subtle zoom-on-hover, links out to social

## 13. Newsletter
- Full-width cream/taupe band, centered headline "Join the House of Vera & Co.", single email input + gold outline button

## 14. Footer
- Dark ink background, 4-column: Shop links / Company / Support / Newsletter+social icons
- Bottom bar: copyright, payment icons, legal links, all in muted gold-on-ink

Every section: consistent 96–128px desktop vertical rhythm, scroll-triggered fade/rise entrance (respects `prefers-reduced-motion`), no gradients, no drop shadows except barely-visible card elevation on hover.
