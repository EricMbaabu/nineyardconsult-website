# Nineyard Consult Website — Implementation Guide

> **Purpose:** This file is the single source of truth for restructuring the existing Next.js website at `C:\Users\user\nineyardconsult-website` to match the approved HTML preview design. Feed this file to Claude Code in VS Code as context for the implementation.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Current Codebase Structure](#2-current-codebase-structure)
3. [Design System](#3-design-system)
4. [Navigation & Routing](#4-navigation--routing)
5. [Page-by-Page Specifications](#5-page-by-page-specifications)
6. [Component Architecture](#6-component-architecture)
7. [Content Data](#7-content-data)
8. [Photo & Image Handling](#8-photo--image-handling)
9. [CSS Patterns & Effects](#9-css-patterns--effects)
10. [Build Sequence](#10-build-sequence)
11. [SEO & Meta](#11-seo--meta)
12. [What Carries Forward vs What Gets Replaced](#12-what-carries-forward-vs-what-gets-replaced)

---

## 1. Project Overview

**Stack:** Next.js 15.1 (App Router), React 19, TypeScript 5.7
**Output:** Static export (`output: "export"` in `next.config.ts`, `images: { unoptimized: true }`)
**Fonts:** Outfit (sans-serif, body & UI) + Cormorant Garamond (serif, headings & numbers)
**Brand:** Nineyard Consult Group Limited — Pan-African strategy & business development consultancy

**What's changing:**
- Single-page anchor navigation → multi-page App Router structure
- 3 service pillars → 5 service pillars with 8 sub-activities each
- Basic navbar → BCG-inspired mega-menu navigation
- Gradient/solid backgrounds → real photography with gradient overlays
- Adding: Insights/blog engine, Expert Network page, individual service pages, sector pages
- Adding: African-inspired SVG pattern overlays, animated orbs, glassmorphism cards

---

## 2. Current Codebase Structure

```
nineyardconsult-website/
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/          ← place photos here (see Section 8)
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx     ← currently single-page, will become home page
│   │   └── globals.css
│   ├── components/
│   │   ├── sections/    ← HeroSection, PillarsSection, SectorsSection, etc.
│   │   ├── svg/         ← SVG icon/pattern components
│   │   └── ui/          ← Navbar, Footer, shared UI
│   ├── lib/
│   │   └── constants.ts ← all site content data (OUTDATED — needs full rewrite)
│   ├── styles/
│   │   └── sections.css ← section-specific styles (14KB — needs major update)
│   └── types/
├── next.config.ts
├── package.json
└── tsconfig.json
```

**Key file:** `src/lib/constants.ts` currently has 3 pillars. Must be rewritten with 5 pillars and 40 sub-activities.

---

## 3. Design System

### 3.1 CSS Custom Properties

Add or update these in `globals.css` under `:root`:

```css
:root {
  /* Backgrounds */
  --bg-base: #0e1117;
  --bg-warm: #12151b;
  --bg-elevated: #1a1e27;
  --bg-card: rgba(26, 30, 39, 0.75);

  /* Brand */
  --brand: #e8611a;
  --brand-light: #f0783a;
  --brand-dim: rgba(232, 97, 26, 0.12);

  /* Accents */
  --warm-gold: #c9974a;
  --teal: #4a9e8c;
  --blue: #6a7ec9;
  --brown: #b4643c;
  --purple: #8c78c8;

  /* Text */
  --text-bright: #f2efe9;
  --text-primary: #d4cfc5;
  --text-secondary: #8f8a7e;

  /* Typography */
  --serif: 'Cormorant Garamond', Georgia, serif;
  --sans: 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### 3.2 Pillar Accent Colors

Each service pillar has a signature color used for its card top-bar, numbered badge, and detail page accent:

| Pillar | Color Variable | Hex |
|--------|---------------|-----|
| 1 — Market Entry Advisory | `--brand` | `#e8611a` |
| 2 — Market Intelligence & Expert Advisory | `--warm-gold` | `#c9974a` |
| 3 — Bid Preparation & Procurement Support | `--teal` | `#4a9e8c` |
| 4 — Technical Procurement Advisory | `--blue` | `#6a7ec9` |
| 5 — In-Market Execution & Representation | `--brown` | `#b4643c` |

### 3.3 Typography Scale

```css
/* Headings — Cormorant Garamond */
h1 { font-family: var(--serif); font-size: 3.4rem; font-weight: 300; line-height: 1.1; }
h2, .section-title { font-family: var(--serif); font-size: 2.6rem; font-weight: 300; }
h3 { font-family: var(--serif); font-size: 1.5rem; font-weight: 400; }

/* Body — Outfit */
body { font-family: var(--sans); font-size: 1rem; font-weight: 300; color: var(--text-primary); line-height: 1.7; }

/* Stats numbers */
.stat-number { font-family: var(--serif); font-size: 2.4rem; font-weight: 300; }
```

### 3.4 Google Fonts Import

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Outfit:wght@200;300;400;500;600&display=swap" rel="stylesheet">
```

In Next.js, use `next/font/google` instead:
```tsx
import { Outfit, Cormorant_Garamond } from 'next/font/google';

const outfit = Outfit({ subsets: ['latin'], weight: ['200','300','400','500','600'], variable: '--font-sans' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300','400','500','600'], variable: '--font-serif' });
```

---

## 4. Navigation & Routing

### 4.1 Site Map

| Route | Page | Type |
|-------|------|------|
| `/` | Home | Static |
| `/services` | Services Overview | Static |
| `/services/market-entry` | Market Entry Advisory | Static |
| `/services/market-intelligence` | Market Intelligence & Expert Advisory | Static |
| `/services/bid-procurement` | Bid Preparation & Procurement Support | Static |
| `/services/technical-procurement` | Technical Procurement Advisory | Static |
| `/services/in-market-execution` | In-Market Execution & Representation | Static |
| `/sectors/[slug]` | Sector Detail (6 sectors) | Dynamic |
| `/expert-network` | Expert Network Platform | Static |
| `/insights` | Insights Hub / Blog Index | Static |
| `/insights/[slug]` | Individual Article | Dynamic (MDX) |
| `/about` | About Nineyard | Static |
| `/contact` | Contact / Inquiry | Static |

### 4.2 App Router Folder Structure

```
src/app/
├── layout.tsx              ← root layout (Navbar + Footer)
├── page.tsx                ← Home page
├── services/
│   ├── page.tsx            ← Services overview
│   ├── market-entry/page.tsx
│   ├── market-intelligence/page.tsx
│   ├── bid-procurement/page.tsx
│   ├── technical-procurement/page.tsx
│   └── in-market-execution/page.tsx
├── sectors/
│   └── [slug]/page.tsx     ← Dynamic sector pages
├── expert-network/
│   └── page.tsx
├── insights/
│   ├── page.tsx            ← Blog index
│   └── [slug]/page.tsx     ← Individual articles
├── about/
│   └── page.tsx
└── contact/
    └── page.tsx
```

### 4.3 Navigation Structure (BCG-Inspired Mega-Menu)

**Primary nav items (6):**

1. **Services** — mega-menu dropdown with 5 pillar cards
2. **Sectors** — mega-menu dropdown with 6 sector links
3. **Insights** — direct link to `/insights`
4. **Expert Network** — direct link to `/expert-network`
5. **About** — direct link to `/about`
6. **Contact** — CTA button style, links to `/contact`

**Services mega-menu content:**
Each pillar shown as a mini-card with:
- Pillar number (01–05) in its accent color
- Pillar name
- One-line descriptor
- Link to its detail page

**Sectors mega-menu content:**
Grid of 6 sectors:
- Energy & Renewables → `/sectors/energy`
- Infrastructure & Construction → `/sectors/infrastructure`
- Healthcare & Pharmaceuticals → `/sectors/healthcare`
- Retail & FMCG → `/sectors/retail`
- Travel & Hospitality → `/sectors/travel`
- Digital & E-Commerce → `/sectors/digital`

### 4.4 Navbar CSS

```css
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(14, 17, 23, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(232, 97, 26, 0.15);
  padding: 0 48px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mega-menu {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: rgba(18, 21, 27, 0.97);
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(232, 97, 26, 0.1);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  padding: 40px 48px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition: all 0.3s ease;
}

.nav-item:hover .mega-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
```

---

## 5. Page-by-Page Specifications

### 5.1 HOME PAGE (`/`)

**Sections in order:**

#### Hero Section
- Full viewport height (`min-height: 100vh`)
- Background: photo (`hero-nairobi-night.jpg`) with multi-stop gradient overlay
  ```css
  background: linear-gradient(to bottom,
    rgba(14,17,23,0.7) 0%,
    rgba(14,17,23,0.4) 30%,
    rgba(14,17,23,0.6) 70%,
    rgba(14,17,23,1) 100%),
    url('/images/hero-nairobi-night.jpg') center/cover;
  ```
- 3 animated floating orbs (see CSS Patterns section)
- Kente pattern SVG overlay at 0.06 opacity
- Africa map SVG silhouette on right side at 0.12 opacity
- Tag pill: "Nairobi . Pan-African"
- H1: `Africa's Growth.` (line break) `Your Competitive Edge.` (second line uses `.gradient-text`)
- Subtext: "Pan-African strategy, market intelligence and business development. We help companies enter, compete and grow across Africa's most dynamic markets."
- Two CTA buttons: "Explore Our Services" (`.glow-btn`) + "Brief Our Team" (outline variant)

#### Stats Bar (immediately below hero)
- Flex row, centered, gap 64px
- 4 stats with serif numbers using `.gradient-text`:
  - `15+` — Years Combined Experience
  - `11` — African Markets
  - `5` — Service Lines
  - `40+` — Sector Engagements

#### Service Lines Section
- Section tag: "What We Do"
- Section title: "Five Pillars of African Market Strategy"
- **Layout:** 3-column grid for top 3 cards, then 2-column grid centered (max-width 808px) for bottom 2
- Each service card has:
  - Photo header (130px height) with gradient fade to card background
  - Colored top bar (2px, using pillar accent color) on hover
  - Pillar number in accent color (01–05)
  - Title
  - Description paragraph
  - "Learn More →" link
  - Glassmorphism effect: `backdrop-filter: blur(12px)`, semi-transparent background

#### Sectors Section
- Section tag: "Where We Operate"
- Section title: "Sector Expertise"
- 3-column, 2-row grid
- Each sector card: 280px height, photo background with gradient overlay, content anchored to bottom
  ```css
  .sector-card {
    height: 280px;
    border-radius: 12px;
    overflow: hidden;
    position: relative;
    background: linear-gradient(to bottom, rgba(14,17,23,0) 0%, rgba(14,17,23,0.85) 100%),
      url('/images/[sector-photo].jpg') center/cover;
  }
  ```

#### Featured Insights Section
- Section tag: "Insights"
- Section title: "Perspectives on African Markets"
- Grid layout: `grid-template-columns: 2fr 1fr 1fr` with featured article spanning 2 rows
- Each insight card has photo background with gradient overlay
- Featured (large) card on left, 2 smaller cards stacked on right
- Each card shows: category tag, title, teaser text, "Read More →" link

#### Pan-African Reach Section
- Two-column layout
- Left: photo with SVG Africa map overlay
- Right: pitch text + feature list (Expert Consultants, Local Insight, Track Record, Flexible Engagement)
- Below: horizontal row of country/region tags

#### Expert Network CTA Section
- Dark card with two-column layout
- Left: headline + pitch paragraph
- Right: "Brief Us" CTA button or mini-form

#### CTA Band
- Full-width, photo background (`city-aerial.jpg`) with gradient overlay
- Centered text: "Ready to Enter, Compete and Grow in Africa?"
- Subtext + CTA button

#### Contact Section
- Two-column layout
- Left: inquiry form (Name, Email, Company, Phone, Service Interest dropdown, Message textarea, Referral Source dropdown, Submit button)
- Right: direct contact info (email, phone, address, LinkedIn)
- Service Interest dropdown options: Market Entry Advisory, Market Intelligence & Expert Advisory, Bid Preparation & Procurement Support, Technical Procurement Advisory, In-Market Execution & Representation, Other

#### Footer
- Multi-column layout
- Quick Links: Home, About, Insights, Expert Network, Contact
- Services: all 5 pillar names linking to their pages
- Contact info
- Social links (LinkedIn primary)
- Afro-border strip at top of footer
- Copyright: "2024 Nineyard Consult Group Limited. All rights reserved."

---

### 5.2 SERVICE DETAIL PAGES (`/services/[slug]`)

Each of the 5 service pages follows this template:

1. **Hero band** — pillar name, one-line description, accent color elements
2. **Overview** — 2-3 paragraph description of the service
3. **Sub-Activities grid** — 8 cards, each with icon, title, description
4. **Who It's For** — target client profiles
5. **Engagement Model** — how clients typically engage (retainer, project, hourly)
6. **Related Sectors** — links to relevant sector pages
7. **CTA** — "Discuss Your Needs" button linking to contact

**Sub-activities per pillar (all 40):**

**Pillar 1 — Market Entry Advisory** (`/services/market-entry`):
1. Partner & Distributor Identification and Vetting
2. Regulatory Navigation & Compliance Advisory
3. Route-to-Market Pricing Strategy
4. Route-to-Market Distribution Channel Strategy
5. Market Product Surveys & Consumer Research
6. Product Category Performance Analysis & Data Sourcing
7. Localisation Advisory (branding, packaging, positioning)
8. Consortium & Joint-Venture Structuring

**Pillar 2 — Market Intelligence & Expert Advisory** (`/services/market-intelligence`):
1. Expert Consultation Calls (GLG/proSapient model)
2. Sector Deep-Dives & Market Sizing
3. Competitive Landscape Analysis
4. Due Diligence Support (commercial, operational)
5. Consumer & Trade Insight Reports
6. Regulatory & Policy Intelligence
7. Custom Research & Data Sourcing
8. Expert Network Curation & Management

**Pillar 3 — Bid Preparation & Procurement Support** (`/services/bid-procurement`):
1. Tender Identification & Tracking
2. Bid/No-Bid Analysis & Strategy
3. Proposal Writing & Technical Submissions
4. Consortium & Teaming Arrangements
5. Pricing Strategy & Financial Modelling
6. Compliance Review & Quality Assurance
7. Supplier & Subcontractor Sourcing
8. Post-Award Contract Support

**Pillar 4 — Technical Procurement Advisory** (`/services/technical-procurement`):
1. Terms of Reference Development & Review
2. Supplier & Manufacturer Mapping
3. Technical Evaluation & Scoring Support
4. Market Price Benchmarking
5. OEM Engagement & Liaison
6. Supply Chain & Logistics Advisory
7. Quality Assurance & Inspection
8. Procurement Process Design & Training

**Pillar 5 — In-Market Execution & Representation** (`/services/in-market-execution`):
1. Expo & Trade Show Representation
2. Market Activations & BTL Campaigns
3. Retail Channel Activation & Merchandising
4. Brand Monitoring & Field Intelligence
5. Distributor Performance Management
6. Event Coordination & Logistics
7. Local Stakeholder Engagement
8. Ongoing In-Market Representation (retainer)

---

### 5.3 SECTOR PAGES (`/sectors/[slug]`)

6 sectors, each following a template:

| Slug | Sector Name |
|------|-------------|
| `energy` | Energy & Renewables |
| `infrastructure` | Infrastructure & Construction |
| `healthcare` | Healthcare & Pharmaceuticals |
| `retail` | Retail & FMCG |
| `travel` | Travel & Hospitality |
| `digital` | Digital & E-Commerce |

**Template sections:**
1. Hero band with sector name and description
2. Market context (2-3 paragraphs on the African opportunity)
3. How Nineyard helps (which service pillars apply)
4. Case highlights / representative engagements
5. Related insights (filtered by sector tag)
6. CTA to contact

---

### 5.4 EXPERT NETWORK PAGE (`/expert-network`)

**Dual-audience page:**

**For Clients:**
- "Access Africa's leading practitioners" headline
- How it works: Brief Us → We Match → You Connect
- Use cases: due diligence, market sizing, competitive analysis
- CTA: "Brief Our Team"

**For Consultants:**
- "Join our expert network" section
- What we look for: sector depth, market presence, willingness to advise
- Application CTA

---

### 5.5 INSIGHTS PAGE (`/insights`)

**Blog engine using markdown files:**

```
src/content/insights/
├── solar-distribution-africa.mdx
├── retail-revolution-east-africa.mdx
├── winning-un-tenders.mdx
└── ...
```

**Tech stack for blog:**
- `gray-matter` for frontmatter parsing
- `next-mdx-remote` for MDX rendering
- Frontmatter schema:
  ```yaml
  ---
  title: "String"
  date: "YYYY-MM-DD"
  category: "Energy" | "Retail" | "Procurement" | "Market Entry" | ...
  excerpt: "One paragraph summary"
  featured: true | false
  image: "/images/insights/filename.jpg"
  author: "Eric Kinoti"
  ---
  ```

**Index page layout:** Same as home page insights section but with all articles in a paginated grid.

**Initial article ideas (create placeholder MDX files):**
1. "Unlocking Africa's Solar Distribution Networks" — Energy
2. "The Retail Revolution Reshaping East Africa" — Retail
3. "How to Win UN and Multilateral Tenders in Africa" — Procurement
4. "Market Entry Playbook: Lessons from 11 African Markets" — Market Entry
5. "Africa's Construction Boom: Where the Opportunities Are" — Construction
6. "The Rise of Social Commerce in Sub-Saharan Africa" — Digital
7. "Expert Networks: Why Africa Needs Its Own Model" — Advisory

---

### 5.6 ABOUT PAGE (`/about`)

Sections:
1. **Our Story** — founding narrative, the gap Nineyard fills
2. **Eric Kinoti** — founder bio (pull from profile data)
3. **Our Approach** — methodology and values
4. **Consultant Network** — how the pool model works
5. **Values** — 4-5 core values with icons

---

### 5.7 CONTACT PAGE (`/contact`)

Same layout as home page contact section but as a full page with:
- Larger form with all fields
- Map embed or Africa region graphic
- Office details
- LinkedIn link
- Form submission via Formspree or similar (static export compatible)

---

## 6. Component Architecture

### 6.1 New/Updated Components

```
src/components/
├── layout/
│   ├── Navbar.tsx           ← REWRITE: mega-menu navigation
│   ├── MegaMenu.tsx         ← NEW: dropdown menu component
│   ├── Footer.tsx           ← UPDATE: add services links, afro-border
│   └── Layout.tsx           ← NEW: wraps Navbar + children + Footer
├── sections/
│   ├── HeroSection.tsx      ← REWRITE: photo bg, orbs, patterns
│   ├── StatsBar.tsx         ← NEW: extracted from hero
│   ├── ServicesSection.tsx   ← REWRITE (was PillarsSection): 5 cards, 3+2 grid
│   ├── SectorsSection.tsx   ← UPDATE: photo backgrounds
│   ├── InsightsSection.tsx  ← NEW: featured + 2 grid
│   ├── PanAfricanSection.tsx ← UPDATE: photo + map overlay
│   ├── ExpertNetworkCTA.tsx ← NEW: dark card CTA
│   ├── CTABand.tsx          ← NEW: full-width photo CTA
│   └── ContactSection.tsx   ← UPDATE: form fields, layout
├── ui/
│   ├── SectionHeader.tsx    ← NEW: reusable tag + title
│   ├── GlowButton.tsx       ← NEW: primary CTA button
│   ├── ServiceCard.tsx      ← NEW: glassmorphism card with photo
│   ├── SectorCard.tsx       ← NEW: photo background card
│   ├── InsightCard.tsx      ← NEW: article preview card
│   └── ContactForm.tsx      ← NEW: form with validation
├── svg/
│   ├── AfricaMap.tsx        ← KEEP: SVG silhouette
│   ├── KentePattern.tsx     ← NEW: SVG pattern overlay
│   └── MudclothPattern.tsx  ← NEW: SVG dot pattern overlay
└── blog/
    ├── ArticleLayout.tsx    ← NEW: MDX article wrapper
    └── ArticleCard.tsx      ← NEW: blog index card
```

---

## 7. Content Data

### 7.1 Rewrite `src/lib/constants.ts`

This file needs a complete rewrite. Key data structures:

```typescript
// NAV_LINKS — updated for mega-menu
export const NAV_LINKS = [
  {
    label: 'Services',
    href: '/services',
    megaMenu: true,
    children: [
      { number: '01', label: 'Market Entry Advisory', href: '/services/market-entry', color: '#e8611a', description: 'Navigate new African markets with local insight' },
      { number: '02', label: 'Market Intelligence & Expert Advisory', href: '/services/market-intelligence', color: '#c9974a', description: 'Data-driven decisions from on-the-ground experts' },
      { number: '03', label: 'Bid Preparation & Procurement Support', href: '/services/bid-procurement', color: '#4a9e8c', description: 'Win multilateral and institutional tenders' },
      { number: '04', label: 'Technical Procurement Advisory', href: '/services/technical-procurement', color: '#6a7ec9', description: 'Optimise sourcing, specifications and supply chains' },
      { number: '05', label: 'In-Market Execution & Representation', href: '/services/in-market-execution', color: '#b4643c', description: 'Activate, represent and grow on the ground' },
    ],
  },
  {
    label: 'Sectors',
    href: '#',
    megaMenu: true,
    children: [
      { label: 'Energy & Renewables', href: '/sectors/energy' },
      { label: 'Infrastructure & Construction', href: '/sectors/infrastructure' },
      { label: 'Healthcare & Pharmaceuticals', href: '/sectors/healthcare' },
      { label: 'Retail & FMCG', href: '/sectors/retail' },
      { label: 'Travel & Hospitality', href: '/sectors/travel' },
      { label: 'Digital & E-Commerce', href: '/sectors/digital' },
    ],
  },
  { label: 'Insights', href: '/insights' },
  { label: 'Expert Network', href: '/expert-network' },
  { label: 'About', href: '/about' },
];

// HERO_STATS
export const HERO_STATS = [
  { value: '15+', label: 'Years Combined Experience' },
  { value: '11', label: 'African Markets' },
  { value: '5', label: 'Service Lines' },
  { value: '40+', label: 'Sector Engagements' },
];

// SERVICE_PILLARS — full 5 pillars with sub-activities
export const SERVICE_PILLARS = [
  {
    number: '01',
    title: 'Market Entry Advisory',
    slug: 'market-entry',
    color: '#e8611a',
    image: '/images/services/waterfront-retail.jpg',
    description: 'End-to-end support for companies entering African markets — from partner identification to pricing strategy and regulatory navigation.',
    subActivities: [
      { title: 'Partner & Distributor Identification and Vetting', description: 'Identify, screen and shortlist in-market partners, distributors and agents with verified track records.' },
      { title: 'Regulatory Navigation & Compliance Advisory', description: 'Guide clients through product registration, import licensing, standards certification and sector-specific regulations.' },
      { title: 'Route-to-Market Pricing Strategy', description: 'Develop landed-cost models, competitive price positioning and margin structures tailored to local purchasing power.' },
      { title: 'Route-to-Market Distribution Channel Strategy', description: 'Map optimal channel mix — wholesale, modern trade, general trade, e-commerce — and design go-to-market rollout plans.' },
      { title: 'Market Product Surveys & Consumer Research', description: 'Conduct on-the-ground product acceptance tests, shelf audits and consumer preference studies.' },
      { title: 'Product Category Performance Analysis & Data Sourcing', description: 'Source and analyse category sales data, market share estimates and trend reports from trade and retail sources.' },
      { title: 'Localisation Advisory', description: 'Advise on branding, packaging, sizing, labelling and positioning adaptations for African consumer preferences.' },
      { title: 'Consortium & Joint-Venture Structuring', description: 'Identify complementary partners and structure consortium agreements, JVs and teaming arrangements for market entry.' },
    ],
  },
  {
    number: '02',
    title: 'Market Intelligence & Expert Advisory',
    slug: 'market-intelligence',
    color: '#c9974a',
    image: '/images/services/trading-screen.jpg',
    description: 'On-demand access to Africa-focused market data, sector expertise and practitioner insights through our curated expert network.',
    subActivities: [
      { title: 'Expert Consultation Calls', description: 'Connect clients with vetted African market practitioners for 30-60 minute paid consultations on specific questions.' },
      { title: 'Sector Deep-Dives & Market Sizing', description: 'Produce detailed sector reports covering market size, growth drivers, competitive dynamics and opportunity mapping.' },
      { title: 'Competitive Landscape Analysis', description: 'Map competitor positioning, pricing, distribution reach, and market share across target markets.' },
      { title: 'Due Diligence Support', description: 'Provide commercial and operational due diligence inputs for investment decisions, acquisitions and partnerships.' },
      { title: 'Consumer & Trade Insight Reports', description: 'Deliver qualitative and quantitative research on consumer behaviour, trade channel dynamics and category trends.' },
      { title: 'Regulatory & Policy Intelligence', description: 'Track and interpret regulatory changes, trade policies and government incentives affecting client sectors.' },
      { title: 'Custom Research & Data Sourcing', description: 'Execute bespoke research projects — surveys, interviews, desk research — tailored to specific client questions.' },
      { title: 'Expert Network Curation & Management', description: 'Build and maintain pools of subject-matter experts across sectors and geographies for repeat client access.' },
    ],
  },
  {
    number: '03',
    title: 'Bid Preparation & Procurement Support',
    slug: 'bid-procurement',
    color: '#4a9e8c',
    image: '/images/services/warehouse-logistics.jpg',
    description: 'Comprehensive tender response support — from opportunity identification through submission to post-award contract management.',
    subActivities: [
      { title: 'Tender Identification & Tracking', description: 'Monitor UN, bilateral, government and private-sector procurement portals for relevant opportunities.' },
      { title: 'Bid/No-Bid Analysis & Strategy', description: 'Evaluate opportunity fit, competition landscape and win probability to focus resources on winnable bids.' },
      { title: 'Proposal Writing & Technical Submissions', description: 'Draft compliant, compelling technical and financial proposals aligned to evaluation criteria.' },
      { title: 'Consortium & Teaming Arrangements', description: 'Identify teaming partners, structure consortium agreements and coordinate multi-party submissions.' },
      { title: 'Pricing Strategy & Financial Modelling', description: 'Build competitive cost models, margin analysis and pricing strategies for tender submissions.' },
      { title: 'Compliance Review & Quality Assurance', description: 'Ensure submissions meet all mandatory requirements, formatting standards and documentary compliance.' },
      { title: 'Supplier & Subcontractor Sourcing', description: 'Identify and vet suppliers, subcontractors and local partners required for bid fulfilment.' },
      { title: 'Post-Award Contract Support', description: 'Assist with contract negotiations, mobilisation planning and initial delivery coordination.' },
    ],
  },
  {
    number: '04',
    title: 'Technical Procurement Advisory',
    slug: 'technical-procurement',
    color: '#6a7ec9',
    image: '/images/services/construction-cat.jpg',
    description: 'Specialist advisory for organisations procuring equipment, infrastructure and technical services — from specification to delivery.',
    subActivities: [
      { title: 'Terms of Reference Development & Review', description: 'Draft and review technical specifications, scope of work documents and evaluation criteria for procurement processes.' },
      { title: 'Supplier & Manufacturer Mapping', description: 'Identify and profile qualified suppliers, manufacturers and OEMs across global and regional markets.' },
      { title: 'Technical Evaluation & Scoring Support', description: 'Provide subject-matter expertise for technical proposal evaluation and vendor scoring.' },
      { title: 'Market Price Benchmarking', description: 'Research and validate market pricing for equipment, materials and services to ensure value for money.' },
      { title: 'OEM Engagement & Liaison', description: 'Facilitate direct engagement between procuring organisations and equipment manufacturers.' },
      { title: 'Supply Chain & Logistics Advisory', description: 'Advise on shipping, customs clearance, warehousing and last-mile delivery for procured goods.' },
      { title: 'Quality Assurance & Inspection', description: 'Coordinate pre-shipment inspections, factory audits and delivery verification.' },
      { title: 'Procurement Process Design & Training', description: 'Help organisations design or improve their procurement policies, workflows and team capabilities.' },
    ],
  },
  {
    number: '05',
    title: 'In-Market Execution & Representation',
    slug: 'in-market-execution',
    color: '#b4643c',
    image: '/images/services/open-air-market.jpg',
    description: 'Boots-on-the-ground execution — representing your brand, activating channels and managing distributor performance across African markets.',
    subActivities: [
      { title: 'Expo & Trade Show Representation', description: 'Represent clients at African trade expos, industry conferences and buyer-seller events.' },
      { title: 'Market Activations & BTL Campaigns', description: 'Plan and execute below-the-line activations, sampling campaigns and in-store promotions.' },
      { title: 'Retail Channel Activation & Merchandising', description: 'Secure shelf space, manage planograms and drive in-store visibility across modern and general trade.' },
      { title: 'Brand Monitoring & Field Intelligence', description: 'Conduct regular market visits to track brand presence, competitor activity and pricing compliance.' },
      { title: 'Distributor Performance Management', description: 'Monitor distributor KPIs, resolve channel conflicts and drive sales target achievement.' },
      { title: 'Event Coordination & Logistics', description: 'Manage logistics for client events, launches, roadshows and stakeholder engagements.' },
      { title: 'Local Stakeholder Engagement', description: 'Build and maintain relationships with regulators, trade associations, media and community leaders.' },
      { title: 'Ongoing In-Market Representation', description: 'Serve as the client\'s permanent in-market presence on a retainer basis — their African office without the overhead.' },
    ],
  },
];

// SECTORS
export const SECTORS = [
  { title: 'Energy & Renewables', slug: 'energy', image: '/images/sectors/ngong-wind-turbines.jpg', description: 'Solar, wind, battery storage and clean cooking across Sub-Saharan Africa.' },
  { title: 'Infrastructure & Construction', slug: 'infrastructure', image: '/images/sectors/construction-teal.jpg', description: 'Roads, housing, water systems and institutional facilities.' },
  { title: 'Healthcare & Pharmaceuticals', slug: 'healthcare', image: '/images/sectors/retail-beauty-display.jpg', description: 'Medical devices, pharmaceuticals, nutraceuticals and health tech.' },
  { title: 'Retail & FMCG', slug: 'retail', image: '/images/sectors/supermarket-aisle.jpg', description: 'Modern trade, general trade, e-commerce and consumer goods distribution.' },
  { title: 'Travel & Hospitality', slug: 'travel', image: '/images/sectors/masai-mara-balloon.jpg', description: 'Corporate travel management, tourism and hospitality partnerships.' },
  { title: 'Digital & E-Commerce', slug: 'digital', image: '/images/sectors/mobile-retail-app.jpg', description: 'FinTech, social commerce, digital payments and platform businesses.' },
];
```

---

## 8. Photo & Image Handling

### 8.1 Photo Placement

Eric must download the photos from the HTML preview artifact and place them in the Next.js project. Create this folder structure:

```
public/images/
├── hero/
│   └── nairobi-night.jpg        ← Hero background
├── services/
│   ├── waterfront-retail.jpg    ← Pillar 1: Market Entry
│   ├── trading-screen.jpg       ← Pillar 2: Market Intelligence
│   ├── warehouse-logistics.jpg  ← Pillar 3: Bid Preparation
│   ├── construction-cat.jpg     ← Pillar 4: Technical Procurement
│   └── open-air-market.jpg      ← Pillar 5: In-Market Execution
├── sectors/
│   ├── ngong-wind-turbines.jpg  ← Energy & Renewables
│   ├── construction-teal.jpg    ← Infrastructure & Construction
│   ├── retail-beauty-display.jpg ← Healthcare & Pharmaceuticals
│   ├── supermarket-aisle.jpg    ← Retail & FMCG
│   ├── masai-mara-balloon.jpg   ← Travel & Hospitality
│   └── mobile-retail-app.jpg   ← Digital & E-Commerce
├── insights/
│   ├── solar-panel-farm.jpg     ← Featured: Solar Distribution
│   ├── supermarket-aisle.jpg    ← Retail Revolution (NOTE: needs unique photo)
│   └── shipping-containers.jpg  ← Winning UN Tenders
├── sections/
│   ├── city-aerial.jpg          ← CTA Band background
│   └── market-scene.jpg         ← Pan-African Reach section
└── brand/
    └── logo.jpg                 ← Company logo (already exists as logo.jpg in root)
```

### 8.2 Image Component Usage

Since the site uses `output: "export"` with `images: { unoptimized: true }`, use standard `<img>` tags or Next.js `<Image>` with `unoptimized`:

```tsx
import Image from 'next/image';

// For background images, use CSS:
style={{ backgroundImage: `url('/images/hero/nairobi-night.jpg')` }}

// For inline images:
<Image src="/images/brand/logo.jpg" alt="Nineyard Consult" width={120} height={40} unoptimized />
```

### 8.3 Photo Overlay Pattern

All photos use gradient overlays to maintain text readability:

```css
/* Hero overlay */
background: linear-gradient(to bottom,
  rgba(14,17,23,0.7) 0%,
  rgba(14,17,23,0.4) 30%,
  rgba(14,17,23,0.6) 70%,
  rgba(14,17,23,1) 100%),
  url('/images/hero/nairobi-night.jpg') center/cover;

/* Card overlay (sectors, insights) */
background: linear-gradient(to bottom,
  rgba(14,17,23,0) 0%,
  rgba(14,17,23,0.85) 100%),
  url('/images/sectors/[photo].jpg') center/cover;

/* Service card photo header (fade into card) */
.service-card-img {
  height: 130px;
  margin: -1px -1px 0;
  border-radius: 12px 12px 0 0;
  background-size: cover;
  background-position: center;
  mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
}
```

---

## 9. CSS Patterns & Effects

### 9.1 Afro-Border

A multi-color repeating stripe used as a decorative separator:

```css
.afro-border {
  height: 6px;
  background: repeating-linear-gradient(90deg,
    var(--brand) 0 20%,
    var(--warm-gold) 20% 40%,
    var(--teal) 40% 60%,
    var(--blue) 60% 80%,
    var(--brown) 80% 100%
  );
}
```

Used at: top of footer, section dividers as needed.

### 9.2 Gradient Text

```css
.gradient-text {
  background: linear-gradient(135deg, var(--brand-light), var(--warm-gold), var(--brand));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

Used for: hero H1 second line, stat numbers, section accent text.

### 9.3 Glow Button

```css
.glow-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  background: linear-gradient(135deg, var(--brand), var(--brand-light));
  color: white;
  border: none;
  border-radius: 8px;
  font-family: var(--sans);
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 24px rgba(232, 97, 26, 0.35);
  text-decoration: none;
}

.glow-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 40px rgba(232, 97, 26, 0.5);
}
```

### 9.4 Kente Pattern Overlay (SVG)

```css
.kente-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.06;
  pointer-events: none;
  background:
    repeating-linear-gradient(0deg,
      rgba(232,97,26,0.3) 0px, transparent 2px, transparent 20px),
    repeating-linear-gradient(90deg,
      rgba(201,151,74,0.3) 0px, transparent 2px, transparent 20px),
    repeating-linear-gradient(45deg,
      rgba(74,158,140,0.2) 0px, transparent 1px, transparent 28px),
    repeating-linear-gradient(-45deg,
      rgba(106,126,201,0.2) 0px, transparent 1px, transparent 28px);
}
```

### 9.5 Mudcloth Pattern

```css
.mudcloth-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.05;
  pointer-events: none;
  background: radial-gradient(circle 2px, rgba(201,151,74,0.4) 1px, transparent 1px);
  background-size: 24px 24px;
}
```

### 9.6 Animated Floating Orbs

```css
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  animation: float 8s ease-in-out infinite;
  pointer-events: none;
}

.orb-1 {
  width: 300px; height: 300px;
  background: rgba(232, 97, 26, 0.15);
  top: 20%; right: 10%;
}

.orb-2 {
  width: 200px; height: 200px;
  background: rgba(201, 151, 74, 0.1);
  bottom: 30%; left: 5%;
  animation-delay: -3s;
}

.orb-3 {
  width: 250px; height: 250px;
  background: rgba(74, 158, 140, 0.08);
  top: 60%; right: 30%;
  animation-delay: -5s;
}

@keyframes float {
  0%, 100% { transform: translateY(0) translateX(0); }
  33% { transform: translateY(-20px) translateX(10px); }
  66% { transform: translateY(10px) translateX(-15px); }
}
```

### 9.7 Glassmorphism Card

```css
.glass-card {
  background: var(--bg-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(232, 97, 26, 0.08);
  border-radius: 12px;
  transition: all 0.4s ease;
}

.glass-card:hover {
  border-color: rgba(232, 97, 26, 0.2);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}
```

### 9.8 Section Template

```css
.section {
  padding: 100px 48px;
  position: relative;
  overflow: hidden;
}

.section-center {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.section-tag {
  display: inline-block;
  font-family: var(--sans);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--brand);
  background: var(--brand-dim);
  padding: 6px 16px;
  border-radius: 20px;
  margin-bottom: 16px;
}

.section-title {
  font-family: var(--serif);
  font-size: 2.6rem;
  font-weight: 300;
  color: var(--text-bright);
  margin-bottom: 48px;
}
```

### 9.9 Services Grid Layout

```css
/* Top row: 3 cards */
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 24px;
}

/* Bottom row: 2 cards, centered */
.services-bottom-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  max-width: 808px;
  margin: 0 auto;
}
```

---

## 10. Build Sequence

Implement in this order:

### Step 1: Foundation
- Update `globals.css` with new CSS custom properties
- Configure `next/font/google` for Outfit + Cormorant Garamond
- Create the App Router folder structure (empty page files)
- Move `logo.jpg` to `public/images/brand/`

### Step 2: Layout Shell
- Rewrite `Navbar.tsx` with mega-menu
- Update `Footer.tsx` with services links and afro-border
- Create root `layout.tsx` wrapping Navbar + Footer

### Step 3: Design System Components
- Create reusable UI components: `SectionHeader`, `GlowButton`, `ServiceCard`, `SectorCard`
- Create SVG pattern components: `KentePattern`, `MudclothPattern`
- Create `AnimatedOrbs` component

### Step 4: Home Page
- Rewrite `page.tsx` as the home page with all sections
- Build each section component
- Wire up the stats bar, services grid, sectors grid, insights preview

### Step 5: Content Data
- Rewrite `constants.ts` with all 5 pillars, 40 sub-activities, 6 sectors
- Structure navigation data for mega-menus

### Step 6: Service Detail Pages
- Create the template component for service pages
- Build all 5 service pages pulling from constants data

### Step 7: Sector Pages
- Create the dynamic `[slug]` route
- Build sector page template
- Add `generateStaticParams` for static export

### Step 8: Insights / Blog Engine
- Install `gray-matter` and `next-mdx-remote`
- Create content directory and placeholder MDX files
- Build insights index page and article page template
- Add `generateStaticParams` for static export

### Step 9: Expert Network + About + Contact Pages
- Build remaining static pages
- Implement contact form (Formspree integration)

### Step 10: Polish & Deploy
- Responsive breakpoints (mobile: stack grids, hide mega-menu, hamburger nav)
- Photo optimization (WebP conversion, appropriate sizing)
- SEO meta tags per page
- Update `sitemap.xml` and `robots.txt`
- Test static export: `npm run build`
- Deploy

---

## 11. SEO & Meta

### 11.1 Per-Page Meta Tags

Use Next.js `metadata` export in each page:

```tsx
export const metadata = {
  title: 'Market Entry Advisory | Nineyard Consult',
  description: 'Navigate new African markets with partner identification, pricing strategy, regulatory compliance and distribution channel design.',
  openGraph: {
    title: 'Market Entry Advisory | Nineyard Consult',
    description: '...',
    url: 'https://www.nineyardconsult.com/services/market-entry',
    siteName: 'Nineyard Consult',
    type: 'website',
  },
};
```

### 11.2 Target Keywords by Page

| Page | Primary Keywords |
|------|-----------------|
| Home | Africa business consulting, African market entry, pan-African strategy |
| Market Entry | Africa market entry consulting, African distribution partner, Africa regulatory compliance |
| Market Intelligence | Africa market research, African expert network, Africa sector analysis |
| Bid Procurement | Africa tender support, UN bid writing, multilateral procurement Africa |
| Technical Procurement | Africa procurement advisory, equipment sourcing Africa, OEM Africa |
| In-Market Execution | Africa brand activation, Africa trade show, Africa market representation |
| Expert Network | Africa expert consultation, African market practitioners, GLG Africa |

### 11.3 Structured Data

Add JSON-LD for Organization:
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Nineyard Consult Group Limited",
  "url": "https://www.nineyardconsult.com",
  "logo": "https://www.nineyardconsult.com/images/brand/logo.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Nairobi",
    "addressCountry": "KE"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "kinoti@nineyardconsult.com",
    "telephone": "+254729297355"
  }
}
```

---

## 12. What Carries Forward vs What Gets Replaced

### Carries Forward (keep these)
- `next.config.ts` — keep `output: "export"` and `images: { unoptimized: true }`
- `tsconfig.json` — keep as-is
- `package.json` — keep, add new dependencies (`gray-matter`, `next-mdx-remote`)
- `.gitignore` — keep
- `eslint.config.mjs` — keep
- `src/components/svg/AfricaMap.tsx` — keep or update
- Brand colors (orange `#e8611a` as primary) — same
- Overall dark theme direction — same
- Responsive mobile-first approach — same

### Gets Replaced / Major Rewrite
- `src/lib/constants.ts` — full rewrite (3 pillars → 5 pillars with sub-activities)
- `src/app/page.tsx` — rewrite as multi-section home page
- `src/app/globals.css` — major update with new CSS variables and utility classes
- `src/styles/sections.css` — rewrite with new section styles
- `src/components/ui/Navbar.tsx` — full rewrite with mega-menu
- `src/components/sections/HeroSection.tsx` — rewrite with photo, orbs, patterns
- `src/components/sections/PillarsSection.tsx` — rename to ServicesSection, rewrite

### Net New
- All service detail pages (`/services/*`)
- All sector pages (`/sectors/*`)
- Expert Network page
- Insights/blog engine and pages
- About page
- Contact page (as standalone page)
- MDX content pipeline
- Mega-menu component
- Multiple new UI components (see Component Architecture)
- SVG pattern components
- Photo assets in `public/images/`

---

## Appendix: Quick Reference — Brand Identity

**Company:** Nineyard Consult Group Limited
**Tagline:** Africa's Growth. Your Competitive Edge.
**HQ:** Nairobi, Kenya
**Email:** kinoti@nineyardconsult.com
**Phone:** +254 729 297 355
**Website:** www.nineyardconsult.com
**LinkedIn:** Primary social channel
**Founder:** Eric Kinoti Mbaabu, Managing Partner

**Brand Voice:** Authoritative but approachable. Expert but not academic. Pan-African with Nairobi roots. BCG-calibre thinking at boutique-consultancy scale.

---

*This document is the implementation reference. Use it as context when working with Claude Code in VS Code to restructure the Next.js codebase.*
