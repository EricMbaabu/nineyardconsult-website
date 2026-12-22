# nineyardconsult-website
Nineyard Consult Group Website — Next.js 15 (App Router), static export.

## Development
```
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Content
- Services, sectors, navigation and contact details: `src/lib/constants.ts`
- Insights (blog): add an `.mdx` file to `src/content/insights/` with frontmatter
  (`title`, `date`, `category`, `excerpt`, `featured`, `image`, `author`).
  Sector pages show insights whose `category` matches the sector's `insightCategories`.

## Contact form
Set `NEXT_PUBLIC_FORMSPREE_ID` (see `.env.example`). Without it the form falls back to a pre-filled email.

## Photos
Photos are referenced from `public/images/`. Photos are resized to max 2000px and compressed; keep new photos under ~600 KB. Pages show a dark fallback if a photo is missing.

| Path | Used for |
|------|----------|
| `hero/nairobi-night.jpg` | Home hero, About hero |
| `services/waterfront-retail.jpg` | Market Entry Advisory |
| `services/trading-screen.jpg` | Market Intelligence, Expert Network hero |
| `services/warehouse-logistics.jpg` | Bid Preparation & Procurement |
| `services/construction-cat.jpg` | Technical Procurement |
| `services/open-air-market.jpg` | In-Market Execution |
| `sectors/ngong-wind-turbines.jpg` | Energy & Renewables |
| `sectors/construction-teal.jpg` | Infrastructure & Construction |
| `sectors/retail-beauty-display.jpg` | Healthcare & Pharmaceuticals |
| `sectors/supermarket-aisle.jpg` | Retail & FMCG |
| `sectors/masai-mara-balloon.jpg` | Travel & Hospitality |
| `sectors/mobile-retail-app.jpg` | Digital & E-Commerce |
| `insights/solar-panel-farm.jpg` | Solar article, Insights hero |
| _(none yet)_ | Retail article currently reuses `sectors/supermarket-aisle.jpg`; add a unique photo and update its frontmatter |
| `insights/shipping-containers.jpg` | UN tenders article |
| `sections/city-aerial.jpg` | CTA band, Services & Contact heroes |
| `sections/market-scene.jpg` | Pan-African Reach section, Market Entry article |
