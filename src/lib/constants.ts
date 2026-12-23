import type {
  NavLink,
  MegaMenuSectorItem,
  MegaMenuServiceItem,
  HeroStat,
  ServicePillar,
  Sector,
  Feature,
  Value,
  ApproachStep,
} from "@/types";

export const SITE_URL = "https://www.nineyardconsult.com";
export const SITE_NAME = "Nineyard Consult";
export const LOGO_SRC = "/images/brand/logo.jpg";

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const CONTACT_INFO = {
  email: "kinoti@nineyardconsult.com",
  phones: ["+254 729 297 355", "+254 784 740 812"],
  address: "Nairobi, Kenya",
  linkedin: "Nineyard Consult Group",
  linkedinUrl: "https://www.linkedin.com/company/72697017/",
};

/**
 * Formspree form ID for the contact form (static-export compatible).
 * Set NEXT_PUBLIC_FORMSPREE_ID in `.env.local` / Vercel env vars.
 * When unset, the form falls back to opening a pre-filled email.
 */
export const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "";

/* ------------------------------------------------------------------ */
/* Service pillars                                                     */
/* ------------------------------------------------------------------ */

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    title: "Market Entry Advisory",
    slug: "market-entry",
    color: "#e8611a",
    image: "/images/services/waterfront-retail.jpg",
    tagline: "Navigate new African markets with local insight",
    description:
      "End-to-end support for companies entering African markets — from partner identification to pricing strategy and regulatory navigation.",
    overview: [
      "Africa rewards companies that arrive prepared. Each market has its own regulatory regime, trade structure, consumer expectations and competitive set — and the cost of getting the entry model wrong is measured in years, not months.",
      "Our Market Entry Advisory practice gives you the on-the-ground intelligence and relationships needed to make confident decisions. We identify and vet partners, map the regulatory path, design pricing and channel strategies grounded in local purchasing power, and adapt your proposition to the market.",
      "Whether you are testing a single market or building a multi-country rollout, we work alongside your team from first assessment through to the first shipment on the shelf.",
    ],
    subActivities: [
      { title: "Partner & Distributor Identification and Vetting", description: "Identify, screen and shortlist in-market partners, distributors and agents with verified track records." },
      { title: "Regulatory Navigation & Compliance Advisory", description: "Guide clients through product registration, import licensing, standards certification and sector-specific regulations." },
      { title: "Route-to-Market Pricing Strategy", description: "Develop landed-cost models, competitive price positioning and margin structures tailored to local purchasing power." },
      { title: "Route-to-Market Distribution Channel Strategy", description: "Map optimal channel mix — wholesale, modern trade, general trade, e-commerce — and design go-to-market rollout plans." },
      { title: "Market Product Surveys & Consumer Research", description: "Conduct on-the-ground product acceptance tests, shelf audits and consumer preference studies." },
      { title: "Product Category Performance Analysis & Data Sourcing", description: "Source and analyse category sales data, market share estimates and trend reports from trade and retail sources." },
      { title: "Localisation Advisory", description: "Advise on branding, packaging, sizing, labelling and positioning adaptations for African consumer preferences." },
      { title: "Consortium & Joint-Venture Structuring", description: "Identify complementary partners and structure consortium agreements, JVs and teaming arrangements for market entry." },
    ],
    audiences: [
      "International manufacturers and brands entering their first African market",
      "African companies expanding regionally across East, West and Southern Africa",
      "Private equity portfolio companies pursuing growth in new geographies",
      "Development-finance-backed ventures commercialising products at scale",
    ],
    engagementModels: [
      { title: "Market Entry Project", description: "A scoped, fixed-fee engagement covering assessment, partner shortlist and go-to-market plan — typically 6–12 weeks." },
      { title: "Entry Retainer", description: "Ongoing monthly support through registration, partner onboarding and launch." },
      { title: "Advisory Hours", description: "Flexible, hourly access to our team for specific questions or partner introductions." },
    ],
    relatedSectors: ["retail", "energy", "healthcare", "digital"],
    metaDescription:
      "Navigate new African markets with partner identification, pricing strategy, regulatory compliance and distribution channel design.",
    keywords: ["Africa market entry consulting", "African distribution partner", "Africa regulatory compliance"],
  },
  {
    number: "02",
    title: "Market Intelligence & Expert Advisory",
    slug: "market-intelligence",
    color: "#c9974a",
    image: "/images/services/trading-screen.jpg",
    tagline: "Data-driven decisions from on-the-ground experts",
    description:
      "On-demand access to Africa-focused market data, sector expertise and practitioner insights through our curated expert network.",
    overview: [
      "Reliable data on African markets is scarce, fragmented and often out of date. The most valuable insight sits with practitioners — the distributors, regulators, operators and executives who see the market every day.",
      "Our Market Intelligence & Expert Advisory practice combines rigorous research with direct access to those practitioners. We run expert consultation calls, produce sector deep-dives and market sizing, map competitive landscapes, and support commercial due diligence for investors and acquirers.",
      "Every engagement is built around your specific question, so you get decision-grade answers rather than generic reports.",
    ],
    subActivities: [
      { title: "Expert Consultation Calls", description: "Connect clients with vetted African market practitioners for 30–60 minute paid consultations on specific questions." },
      { title: "Sector Deep-Dives & Market Sizing", description: "Produce detailed sector reports covering market size, growth drivers, competitive dynamics and opportunity mapping." },
      { title: "Competitive Landscape Analysis", description: "Map competitor positioning, pricing, distribution reach, and market share across target markets." },
      { title: "Due Diligence Support", description: "Provide commercial and operational due diligence inputs for investment decisions, acquisitions and partnerships." },
      { title: "Consumer & Trade Insight Reports", description: "Deliver qualitative and quantitative research on consumer behaviour, trade channel dynamics and category trends." },
      { title: "Regulatory & Policy Intelligence", description: "Track and interpret regulatory changes, trade policies and government incentives affecting client sectors." },
      { title: "Custom Research & Data Sourcing", description: "Execute bespoke research projects — surveys, interviews, desk research — tailored to specific client questions." },
      { title: "Expert Network Curation & Management", description: "Build and maintain pools of subject-matter experts across sectors and geographies for repeat client access." },
    ],
    audiences: [
      "Investors and private equity funds evaluating African opportunities",
      "Global expert networks and research firms needing African coverage",
      "Corporate strategy and business development teams",
      "Development partners designing market-systems programmes",
    ],
    engagementModels: [
      { title: "Per-Call Access", description: "Pay-per-consultation expert calls, scheduled within days of your brief." },
      { title: "Research Project", description: "Fixed-scope sector studies, market sizing or due diligence workstreams." },
      { title: "Intelligence Retainer", description: "A standing monthly allocation of calls, briefings and regulatory tracking." },
    ],
    relatedSectors: ["energy", "healthcare", "retail", "digital"],
    metaDescription:
      "Africa market research, sector analysis and on-demand expert consultation calls with vetted African market practitioners.",
    keywords: ["Africa market research", "African expert network", "Africa sector analysis"],
  },
  {
    number: "03",
    title: "Bid Preparation & Procurement Support",
    slug: "bid-procurement",
    color: "#4a9e8c",
    image: "/images/services/warehouse-logistics.jpg",
    tagline: "Win multilateral and institutional tenders",
    description:
      "Comprehensive tender response support — from opportunity identification through submission to post-award contract management.",
    overview: [
      "UN agencies, multilateral development banks, governments and large corporates procure billions of dollars of goods and services in Africa every year. Winning that work requires more than a good product — it requires disciplined bid management, compliant submissions and the right local partners.",
      "Our Bid Preparation & Procurement Support practice works across the full tender lifecycle. We track relevant opportunities, help you decide where to compete, write compelling technical and financial proposals, and assemble consortia and local subcontractors.",
      "After award, we stay with you through contract negotiation and mobilisation so delivery starts on the right footing.",
    ],
    subActivities: [
      { title: "Tender Identification & Tracking", description: "Monitor UN, bilateral, government and private-sector procurement portals for relevant opportunities." },
      { title: "Bid/No-Bid Analysis & Strategy", description: "Evaluate opportunity fit, competition landscape and win probability to focus resources on winnable bids." },
      { title: "Proposal Writing & Technical Submissions", description: "Draft compliant, compelling technical and financial proposals aligned to evaluation criteria." },
      { title: "Consortium & Teaming Arrangements", description: "Identify teaming partners, structure consortium agreements and coordinate multi-party submissions." },
      { title: "Pricing Strategy & Financial Modelling", description: "Build competitive cost models, margin analysis and pricing strategies for tender submissions." },
      { title: "Compliance Review & Quality Assurance", description: "Ensure submissions meet all mandatory requirements, formatting standards and documentary compliance." },
      { title: "Supplier & Subcontractor Sourcing", description: "Identify and vet suppliers, subcontractors and local partners required for bid fulfilment." },
      { title: "Post-Award Contract Support", description: "Assist with contract negotiations, mobilisation planning and initial delivery coordination." },
    ],
    audiences: [
      "Suppliers and contractors bidding on UN and multilateral tenders",
      "International firms seeking African consortium partners",
      "African SMEs building capacity to compete for institutional contracts",
      "Engineering, construction and equipment companies",
    ],
    engagementModels: [
      { title: "Single Bid Support", description: "End-to-end support on a specific tender, priced per submission." },
      { title: "Bid Pipeline Retainer", description: "Ongoing tender tracking, bid/no-bid screening and proposal support." },
      { title: "Success-Linked", description: "Reduced upfront fees combined with a success component on award, for selected opportunities." },
    ],
    relatedSectors: ["infrastructure", "energy", "healthcare"],
    metaDescription:
      "Africa tender support, UN bid writing and multilateral procurement support — from opportunity tracking to post-award contract management.",
    keywords: ["Africa tender support", "UN bid writing", "multilateral procurement Africa"],
  },
  {
    number: "04",
    title: "Technical Procurement Advisory",
    slug: "technical-procurement",
    color: "#6a7ec9",
    image: "/images/services/construction-cat.jpg",
    tagline: "Optimise sourcing, specifications and supply chains",
    description:
      "Specialist advisory for organisations procuring equipment, infrastructure and technical services — from specification to delivery.",
    overview: [
      "Procuring technical equipment and services in Africa is complex. Specifications must be fit for local conditions, suppliers must be capable of delivering into the market, and prices must stand up to scrutiny from boards, auditors and funders.",
      "Our Technical Procurement Advisory practice supports the buy side. We help organisations write sound terms of reference, map qualified suppliers and OEMs, benchmark market prices, and evaluate technical proposals objectively.",
      "We also advise on logistics, inspection and process design — so procured goods arrive on time, to specification and at the right cost.",
    ],
    subActivities: [
      { title: "Terms of Reference Development & Review", description: "Draft and review technical specifications, scope of work documents and evaluation criteria for procurement processes." },
      { title: "Supplier & Manufacturer Mapping", description: "Identify and profile qualified suppliers, manufacturers and OEMs across global and regional markets." },
      { title: "Technical Evaluation & Scoring Support", description: "Provide subject-matter expertise for technical proposal evaluation and vendor scoring." },
      { title: "Market Price Benchmarking", description: "Research and validate market pricing for equipment, materials and services to ensure value for money." },
      { title: "OEM Engagement & Liaison", description: "Facilitate direct engagement between procuring organisations and equipment manufacturers." },
      { title: "Supply Chain & Logistics Advisory", description: "Advise on shipping, customs clearance, warehousing and last-mile delivery for procured goods." },
      { title: "Quality Assurance & Inspection", description: "Coordinate pre-shipment inspections, factory audits and delivery verification." },
      { title: "Procurement Process Design & Training", description: "Help organisations design or improve their procurement policies, workflows and team capabilities." },
    ],
    audiences: [
      "NGOs, UN agencies and development programmes procuring equipment",
      "Government agencies and state-owned enterprises",
      "Infrastructure developers and EPC contractors",
      "Corporates sourcing capital equipment for African operations",
    ],
    engagementModels: [
      { title: "Procurement Project", description: "Support on a defined procurement — from ToR drafting through evaluation and award." },
      { title: "Embedded Advisor", description: "A technical procurement specialist embedded with your team for a fixed period." },
      { title: "Advisory Hours", description: "On-call access for price checks, supplier introductions and specification reviews." },
    ],
    relatedSectors: ["infrastructure", "energy", "healthcare"],
    metaDescription:
      "Africa procurement advisory: terms of reference, supplier and OEM mapping, price benchmarking and technical evaluation support.",
    keywords: ["Africa procurement advisory", "equipment sourcing Africa", "OEM Africa"],
  },
  {
    number: "05",
    title: "In-Market Execution & Representation",
    slug: "in-market-execution",
    color: "#b4643c",
    image: "/images/services/open-air-market.jpg",
    tagline: "Activate, represent and grow on the ground",
    description:
      "Boots-on-the-ground execution — representing your brand, activating channels and managing distributor performance across African markets.",
    overview: [
      "Strategy only creates value when it is executed. Many international companies sign a distributor and then struggle to see what is really happening in the market — on the shelf, at the trade show, or in front of the regulator.",
      "Our In-Market Execution & Representation practice is your team on the ground. We represent you at expos and industry events, run activations and merchandising programmes, monitor brand and pricing compliance, and hold distributors accountable to agreed targets.",
      "For clients who want a permanent presence without setting up a local entity, we act as your African office on a retainer basis.",
    ],
    subActivities: [
      { title: "Expo & Trade Show Representation", description: "Represent clients at African trade expos, industry conferences and buyer-seller events." },
      { title: "Market Activations & BTL Campaigns", description: "Plan and execute below-the-line activations, sampling campaigns and in-store promotions." },
      { title: "Retail Channel Activation & Merchandising", description: "Secure shelf space, manage planograms and drive in-store visibility across modern and general trade." },
      { title: "Brand Monitoring & Field Intelligence", description: "Conduct regular market visits to track brand presence, competitor activity and pricing compliance." },
      { title: "Distributor Performance Management", description: "Monitor distributor KPIs, resolve channel conflicts and drive sales target achievement." },
      { title: "Event Coordination & Logistics", description: "Manage logistics for client events, launches, roadshows and stakeholder engagements." },
      { title: "Local Stakeholder Engagement", description: "Build and maintain relationships with regulators, trade associations, media and community leaders." },
      { title: "Ongoing In-Market Representation", description: "Serve as the client’s permanent in-market presence on a retainer basis — their African office without the overhead." },
    ],
    audiences: [
      "International brands with African distributors but no local team",
      "Exporters exhibiting at African trade shows and conferences",
      "FMCG and consumer health companies driving retail visibility",
      "Companies testing a market before committing to a local entity",
    ],
    engagementModels: [
      { title: "Representation Retainer", description: "A monthly retainer for ongoing in-market presence, reporting and distributor management." },
      { title: "Campaign Project", description: "Scoped activations, trade show representation or launch events." },
      { title: "Field Audits", description: "Periodic market visits and brand-compliance reporting, priced per cycle." },
    ],
    relatedSectors: ["retail", "healthcare", "travel", "digital"],
    metaDescription:
      "Africa brand activation, trade show representation, distributor management and ongoing in-market representation.",
    keywords: ["Africa brand activation", "Africa trade show", "Africa market representation"],
  },
];

export function getPillar(slug: string): ServicePillar | undefined {
  return SERVICE_PILLARS.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Sectors                                                             */
/* ------------------------------------------------------------------ */

export const SECTORS: Sector[] = [
  {
    title: "Energy & Renewables",
    slug: "energy",
    image: "/images/sectors/ngong-wind-turbines.jpg",
    description: "Solar, wind, battery storage and clean cooking across Sub-Saharan Africa.",
    context: [
      "Sub-Saharan Africa has some of the world’s best solar and wind resources, yet hundreds of millions of people still lack reliable electricity. That gap is driving rapid growth in off-grid solar, mini-grids, utility-scale renewables, battery storage and clean cooking.",
      "Success in the sector depends on getting distribution, financing and regulation right — from PAYGO models and last-mile networks to import duty exemptions and grid-connection rules.",
      "We help manufacturers, developers and distributors navigate that landscape, find the right partners and win institutional procurement.",
    ],
    pillars: ["market-entry", "market-intelligence", "bid-procurement", "technical-procurement"],
    highlights: [
      { title: "Distributor mapping for solar products", description: "Identifying and vetting distribution partners for solar home systems and productive-use equipment across East Africa." },
      { title: "Clean cooking market assessment", description: "Sizing demand and mapping channels for clean cooking solutions in urban and peri-urban markets." },
      { title: "Renewable energy tender support", description: "Preparing technical and financial proposals for institutional solar and energy-storage procurements." },
    ],
    insightCategories: ["Energy"],
  },
  {
    title: "Infrastructure & Construction",
    slug: "infrastructure",
    image: "/images/sectors/construction-teal.jpg",
    description: "Roads, housing, water systems and institutional facilities.",
    context: [
      "Africa’s infrastructure gap is estimated at tens of billions of dollars a year. Governments, development finance institutions and private investors are funding roads, housing, water and sanitation systems, and institutional facilities at scale.",
      "These projects are typically procured through competitive tenders with demanding technical and compliance requirements, and they reward firms that bring credible local partners.",
      "We support contractors, equipment suppliers and procuring entities on both sides of the table — from consortium building and bid preparation to specification and supplier benchmarking.",
    ],
    pillars: ["bid-procurement", "technical-procurement", "market-entry"],
    highlights: [
      { title: "Consortium formation for public works", description: "Matching international contractors with qualified local partners for infrastructure tenders." },
      { title: "Equipment price benchmarking", description: "Benchmarking construction equipment and materials pricing to support value-for-money procurement." },
      { title: "Supplier mapping for water projects", description: "Profiling regional suppliers of pumps, pipes and treatment equipment for water-sector programmes." },
    ],
    insightCategories: ["Construction", "Procurement"],
  },
  {
    title: "Healthcare & Pharmaceuticals",
    slug: "healthcare",
    image: "/images/sectors/retail-beauty-display.jpg",
    description: "Medical devices, pharmaceuticals, nutraceuticals and health tech.",
    context: [
      "Rising incomes, a growing middle class and expanding health coverage are creating strong demand for pharmaceuticals, medical devices, consumer health products and digital health services across Africa.",
      "The sector is also one of the most tightly regulated: product registration, import permits and distribution licensing vary widely by market and can take months to secure.",
      "We help health companies navigate regulatory pathways, find capable distributors and pharmacy chains, and position their products for African consumers and institutional buyers.",
    ],
    pillars: ["market-entry", "market-intelligence", "technical-procurement", "in-market-execution"],
    highlights: [
      { title: "Regulatory pathway mapping", description: "Mapping product registration requirements and timelines for health products across multiple markets." },
      { title: "Pharmacy channel strategy", description: "Assessing pharmacy chains and wholesalers as routes to market for consumer health brands." },
      { title: "Medical equipment sourcing", description: "Supporting institutional buyers with specification review and supplier identification for medical devices." },
    ],
    insightCategories: ["Healthcare", "Market Entry"],
  },
  {
    title: "Retail & FMCG",
    slug: "retail",
    image: "/images/sectors/supermarket-aisle.jpg",
    description: "Modern trade, general trade, e-commerce and consumer goods distribution.",
    context: [
      "African retail is transforming. Modern trade chains are expanding, general trade still accounts for the majority of consumer spending, and e-commerce and social commerce are growing quickly from a small base.",
      "Winning brands understand the full channel mix, price for local purchasing power and invest in visibility at the point of sale.",
      "We help consumer goods companies design route-to-market strategies, select distributors, localise their offer and execute in-store.",
    ],
    pillars: ["market-entry", "market-intelligence", "in-market-execution"],
    highlights: [
      { title: "Route-to-market design", description: "Designing channel strategies that balance modern trade, general trade and e-commerce for consumer brands." },
      { title: "Shelf audits and price tracking", description: "Running store audits to track brand visibility, pricing compliance and competitor activity." },
      { title: "Localisation for regional brands", description: "Advising on pack sizes, pricing points and positioning for regional expansion." },
    ],
    insightCategories: ["Retail", "Market Entry"],
  },
  {
    title: "Travel & Hospitality",
    slug: "travel",
    image: "/images/sectors/masai-mara-balloon.jpg",
    description: "Corporate travel management, tourism and hospitality partnerships.",
    context: [
      "Africa’s tourism and hospitality sector is recovering strongly, supported by new air routes, visa liberalisation and growing intra-African business travel.",
      "International hotel groups, travel management companies and tourism operators are looking for partners, sites and channels to capture that growth.",
      "We help travel and hospitality businesses understand demand, find local partners and represent their brands at industry events across the continent.",
    ],
    pillars: ["market-entry", "market-intelligence", "in-market-execution"],
    highlights: [
      { title: "Corporate travel partnerships", description: "Identifying local partners for corporate travel management and destination services." },
      { title: "Tourism market assessment", description: "Assessing demand and competitive dynamics for hospitality investments." },
      { title: "Trade show representation", description: "Representing travel and hospitality brands at African tourism and business events." },
    ],
    insightCategories: ["Travel", "Market Entry"],
  },
  {
    title: "Digital & E-Commerce",
    slug: "digital",
    image: "/images/sectors/mobile-retail-app.jpg",
    description: "FinTech, social commerce, digital payments and platform businesses.",
    context: [
      "Africa is home to some of the world’s most innovative digital businesses, from mobile money and digital lending to social commerce and B2B ordering platforms.",
      "Growth is driven by a young, mobile-first population, but scaling across markets means navigating different regulators, payment rails and consumer behaviours.",
      "We help digital businesses and their investors understand markets, secure partnerships and plan multi-country expansion.",
    ],
    pillars: ["market-entry", "market-intelligence", "in-market-execution"],
    highlights: [
      { title: "Expansion market prioritisation", description: "Ranking target markets for digital businesses by opportunity, regulation and competitive intensity." },
      { title: "Partnership sourcing", description: "Identifying distribution, payments and retail partners for platform businesses." },
      { title: "Expert calls for investors", description: "Connecting investors with operators and regulators to test digital business theses." },
    ],
    insightCategories: ["Digital"],
  },
];

export function getSector(slug: string): Sector | undefined {
  return SECTORS.find((s) => s.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const MEGA_MENU_SERVICES: MegaMenuServiceItem[] = SERVICE_PILLARS.map((p) => ({
  number: p.number,
  label: p.title,
  href: `/services/${p.slug}`,
  color: p.color,
  description: p.tagline,
}));

export const MEGA_MENU_SECTORS: MegaMenuSectorItem[] = SECTORS.map((s) => ({
  label: s.title,
  href: `/sectors/${s.slug}`,
}));

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/services", megaMenu: "services" },
  { label: "Sectors", href: "/sectors/energy", megaMenu: "sectors" },
  { label: "Insights", href: "/insights" },
  { label: "Expert Network", href: "/expert-network" },
  { label: "About", href: "/about" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Expert Network", href: "/expert-network" },
  { label: "Contact", href: "/contact" },
];

/* ------------------------------------------------------------------ */
/* Home page content                                                   */
/* ------------------------------------------------------------------ */

export const HERO_STATS: HeroStat[] = [
  { value: "15+", label: "Years Combined Experience" },
  { value: "11", label: "Markets" },
  { value: "5", label: "Service Lines" },
  { value: "40+", label: "Sector Engagements" },
];

export const PAN_AFRICAN_FEATURES: Feature[] = [
  { title: "Expert Consultants", description: "A curated pool of senior practitioners across sectors and markets, deployed to match each engagement." },
  { title: "Local Insight", description: "Direct relationships with regulators, distributors, retailers and industry leaders on the ground." },
  { title: "Track Record", description: "Engagements spanning energy, retail, health, infrastructure and digital across 11 markets." },
  { title: "Flexible Engagement", description: "Project, retainer or hourly models — scaled to your stage, budget and ambition." },
];

export const REACH_TAGS: string[] = [
  "Kenya",
  "Uganda",
  "Tanzania",
  "Ethiopia",
  "Somalia",
  "South Sudan",
  "Zambia",
  "Mozambique",
  "South Africa",
  "Botswana",
];

export const SERVICE_INTEREST_OPTIONS = [
  ...SERVICE_PILLARS.map((p) => p.title),
  "Expert Network",
  "Other",
];

export const REFERRAL_OPTIONS = [
  "LinkedIn",
  "Search engine",
  "Referral / word of mouth",
  "Event or conference",
  "Other",
];

/* ------------------------------------------------------------------ */
/* About page content                                                  */
/* ------------------------------------------------------------------ */

export const FOUNDER = {
  name: "Eric Kinoti Mbaabu",
  role: "Managing Partner & Founder",
  bio: [
    "Eric is a business development and commercial strategy professional with over a decade of experience across Africa’s retail, FMCG, renewable energy, and infrastructure sectors.",
    "Before founding Nineyard Consult Group in 2019, Eric held senior commercial roles at some of Africa’s largest retail operations. At Carrefour Kenya, he managed supplier listings, category margin control, trade promotions, and local-to-import product mix during the chain’s Nairobi scale-up. At Builders Warehouse Kenya, he was involved from the flagship store setup — pricing strategy, supplier onboarding, planograms, and private-label benchmarking on an EDLP model.",
    "Eric has also led distribution and market development for SureChill Africa (solar-powered refrigeration) and 10Agrow Technologies (B2C/B2B bulk FMCG distribution), building last-mile delivery networks and channel strategies across East Africa.",
  ],
  roles: [
    { org: "Naivas Limited", title: "Senior Branch Operations Manager" },
    { org: "Carrefour Kenya", title: "Business Development & Sales Lead" },
    { org: "Builders Warehouse Kenya (Massmart/Walmart)", title: "General Manager" },
    { org: "SureChill Africa", title: "Distribution & Market Development" },
    { org: "10Agrow Technologies", title: "Distribution & Market Development" },
  ],
  markets: [
    "Kenya",
    "Uganda",
    "Tanzania",
    "Ethiopia",
    "Somalia",
    "South Sudan",
    "Zambia",
    "Mozambique",
    "South Africa",
    "Botswana",
    "India",
  ],
  education:
    "Bachelor of Business and Information Technology (JKUAT); professional certifications in networking (CCNA) and public relations.",
  ventures: "Founder of Zuru Travel, a mobile-first travel marketplace focused on the Kenyan market.",
};

export const APPROACH_STEPS: ApproachStep[] = [
  { number: 1, title: "Study", description: "Appraise the market landscape, competitors, regulatory environment and opportunities in target markets." },
  { number: 2, title: "Design", description: "Develop strategies covering partnerships, distribution channels, pricing and investment readiness." },
  { number: 3, title: "Implement", description: "Define entry models, structure deals and execute across segments and geographies." },
  { number: 4, title: "Monitor", description: "Track KPIs, assess cost-to-serve and optimise for sustainable long-term growth." },
];

export const VALUES: Value[] = [
  { icon: "◆", title: "Local Depth", description: "We know the markets we work in — their people, their rules and their realities." },
  { icon: "▲", title: "Rigour", description: "BCG-calibre thinking applied with boutique-scale attention to detail." },
  { icon: "●", title: "Trust & Access", description: "Long-standing relationships with stakeholders from funders to retailers." },
  { icon: "■", title: "Agility", description: "Small enough to move fast, networked enough to deliver across the continent." },
  { icon: "✦", title: "Business Meets Purpose", description: "We turn development goals into bankable, scalable business models." },
];

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: "Nineyard Consult Group Limited",
  alternateName: "Nineyard Consult",
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/nineyard-logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description:
    "Pan-African strategy, market intelligence and business development consultancy helping companies enter, compete and grow across Africa.",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lower Kabete",
    addressLocality: "Nairobi",
    addressRegion: "Nairobi",
    addressCountry: "KE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.2521,
    longitude: 36.7322,
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: CONTACT_INFO.email,
    telephone: "+254729297355",
    contactType: "sales",
    areaServed: ["KE", "UG", "TZ", "ET", "RW", "ZM", "ZA", "NG", "GH"],
    availableLanguage: ["English"],
  },
  founder: {
    "@type": "Person",
    name: "Eric Kinoti Mbaabu",
    jobTitle: "Managing Partner",
  },
  foundingDate: "2019",
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    minValue: 2,
    maxValue: 10,
  },
  sameAs: [CONTACT_INFO.linkedinUrl],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Consulting Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Market Entry Advisory",
          description: "End-to-end support for companies entering African markets.",
          url: `${SITE_URL}/services/market-entry`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Procurement & Bid Preparation",
          description: "Tender tracking, compliance review and proposal writing for institutional procurement.",
          url: `${SITE_URL}/services/bid-procurement`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Technical Procurement Advisory",
          description: "Supplier sourcing, OEM engagement and technical specification development.",
          url: `${SITE_URL}/services/technical-procurement`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "In-Market Execution",
          description: "On-the-ground delivery including trade shows, activations and field surveys.",
          url: `${SITE_URL}/services/in-market-execution`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital & Data Solutions",
          description: "Market intelligence, e-commerce strategy and data sourcing for African markets.",
          url: `${SITE_URL}/services/market-intelligence`,
        },
      },
    ],
  },
};

/** Breadcrumb structured data for inner pages. */
export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** FAQ structured data for service pages. */
export function faqSchema(
  questions: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}
