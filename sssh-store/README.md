# Sssh! — Streetwear Storefront

A responsive Next.js 14 (App Router) e-commerce homepage built from the Sssh! design.

## Stack

- **Next.js 14** (App Router, JS)
- **Tailwind CSS** with custom theme tokens
- **lucide-react** icons
- **Google Fonts** — Archivo Black (display) + Inter (body), loaded via `next/font`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
sssh-store/
├── app/
│   ├── globals.css         # Tailwind + custom utilities
│   ├── layout.js           # Root layout, fonts, metadata
│   └── page.js             # Home page (composes sections)
├── components/
│   ├── Header.js           # Sticky nav + mobile drawer + announcement bar
│   ├── Hero.js             # "Happily Trapped" hero with image grid
│   ├── NewIn.js            # New In product grid
│   ├── ProductCard.js      # Reusable product card (used in grids)
│   ├── SectionHeader.js    # Title + Men/Woman tabs + View all
│   ├── LimitedPieces.js    # Grey banner + copy-able promo code
│   ├── TrendingCategories.js
│   ├── Collections.js      # "Now With More Styles" tile group (variants)
│   ├── LimitedStocks.js
│   ├── Trending.js         # Category-tabbed trending grid
│   ├── Marquee.js          # Animated rolling brand tape
│   └── Footer.js           # Newsletter + columns + socials
├── tailwind.config.js
├── next.config.js
└── package.json
```

## Design Notes

- **Typography**: Archivo Black for display headlines (HAPPILY TRAPPED), Inter for body — distinct and editorial without being overused.
- **Color**: Lilac hero, sand/cream warm neutrals, ink for the ground floor, rust + mustard accents.
- **Motion**: Fade-up reveals on hero copy, image scale on product/category hover, rotating arrow on CTAs, animated marquee strip.
- **Responsive**: Mobile-first grids collapse cleanly. Mobile drawer for nav. The `Hero`'s 3-image grid stacks on small screens, the `Collections` tiles stack vertically.

## Replacing Imagery

All images currently use Unsplash CDN URLs as placeholders. Drop your own product photography into `/public/images` and swap the `src` strings in each component.

## Customisation

- **Brand colors** live in `tailwind.config.js` under `theme.extend.colors`.
- **Product data** is hardcoded inside each section component — wire it to your CMS or commerce backend (Shopify, Medusa, Sanity etc.) by replacing the static arrays.
- The promo code copy interaction is in `LimitedPieces.js`.

---

Built as a faithful adaptation of the supplied PDF design.
