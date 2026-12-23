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
      "Africa rewards companies that arrive prepared. Each market has its own regulatory regime, trade structure, consumer expectations and competitive set — and the cost of getting the entry model wrong is measured in years, not months. A product that succeeds in India, Europe or the Middle East may need a fundamentally different go-to-market model in Nairobi, Lagos or Johannesburg.",
      "Our Market Entry Advisory practice gives you the on-the-ground intelligence and relationships needed to make confident decisions. We identify and vet distribution partners, map the regulatory and compliance pathway, design [pricing and channel strategies](/services/market-intelligence) grounded in local purchasing power, and adapt your product proposition for the market. Every recommendation is backed by fieldwork — store visits, distributor meetings, regulator consultations — not desk research alone.",
      "Market entry in Africa is not a single event. It is a sequence of decisions — which country first, which channel, which partner, what price architecture — each of which shapes the next. We help clients think through that sequence before committing capital, so the rollout builds momentum rather than consuming it.",
      "We work across [consumer goods](/sectors/retail), [renewable energy](/sectors/energy), [healthcare](/sectors/healthcare), [construction materials](/sectors/infrastructure) and [technology](/sectors/digital) sectors, drawing on first-hand experience of distributor economics, import logistics and retail shelf dynamics across East, Southern and West Africa.",
      "Whether you are testing a single market or building a multi-country rollout, we work alongside your team from first assessment through to the first shipment on the shelf — and stay involved through [in-market execution](/services/in-market-execution) to make sure the early months deliver the traction your business case requires.",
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
    faqs: [
      { question: "How long does a typical African market entry take?", answer: "A focused single-market entry typically takes 3 to 6 months from initial assessment to first shipment. This includes [market research](/services/market-intelligence), partner identification and vetting, regulatory mapping and commercial negotiations. Multi-country rollouts are phased over 12 to 18 months." },
      { question: "Which African markets should we enter first?", answer: "The right entry market depends on your product category, pricing, competitive landscape and strategic goals. We evaluate factors including market size, regulatory complexity, distribution infrastructure and competitive intensity to recommend the sequencing that maximises your chances of early traction." },
      { question: "Do we need a local entity to sell in African markets?", answer: "Not necessarily. Many companies enter through distribution partnerships, agency agreements or representative offices before committing to a local entity. We help you choose the right legal and commercial structure for your stage of market development." },
      { question: "What does a market entry engagement cost?", answer: "Our market entry engagements typically start from USD 3,500 for a focused market survey and insights package, scaling to USD 6,500 or more for comprehensive market entry support including partner identification, regulatory mapping and initial introductions. [Get in touch](/contact) to discuss your specific requirements." },
    ],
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
      "Reliable data on African markets is scarce, fragmented and often out of date. Published reports rarely capture the nuances of pricing structures, distribution economics or regulatory enforcement that determine whether a business model will work. The most valuable insight sits with practitioners — the distributors, regulators, operators and executives who see the market every day.",
      "Our Market Intelligence & Expert Advisory practice combines rigorous desk research with direct access to those practitioners. We run [expert consultation calls](/expert-network) through our proprietary network, produce sector deep-dives and market sizing, map competitive landscapes, and support commercial due diligence for investors and acquirers evaluating African opportunities.",
      "We serve as Africa-focused experts for leading global expert networks, connecting institutional investors, strategy consultancies and multinational corporations with on-the-ground knowledge of [consumer goods](/sectors/retail), [renewable energy](/sectors/energy), [infrastructure](/sectors/infrastructure), [healthcare](/sectors/healthcare) and [digital](/sectors/digital) markets across the continent.",
      "Our research methodology is designed for markets where official statistics are limited. We triangulate data from multiple sources — trade statistics, field surveys, retailer interviews, distributor economics and regulatory filings — to build a picture that is both rigorous and practical.",
      "Every engagement is built around your specific question, so you get decision-grade answers rather than generic reports. Whether you need a 30-minute expert call or a six-week market study, we calibrate the depth of work to the decision you are making.",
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
    faqs: [
      { question: "What is an expert consultation call?", answer: "An expert consultation is a structured call — typically 30 to 60 minutes — where an investor, strategy team or corporate decision-maker speaks directly with a practitioner who has first-hand knowledge of an African market, sector or company. We source, vet and brief the expert and facilitate the call through our [Expert Network](/expert-network)." },
      { question: "How is your market intelligence different from published reports?", answer: "Published reports provide useful baselines but rarely capture the operational realities — distributor margins, regulatory enforcement, competitive tactics — that determine whether a business model will work. Our intelligence combines desk research with primary fieldwork and practitioner interviews to deliver decision-grade insight that supports [market entry](/services/market-entry) and investment decisions." },
      { question: "Can you support due diligence for investments?", answer: "Yes. We support commercial due diligence for investors evaluating African opportunities — covering market sizing, competitive landscape, customer validation, regulatory risk and management quality. Our work complements financial and legal due diligence with on-the-ground commercial insight." },
      { question: "Which expert networks do you work with?", answer: "We serve as Africa-focused experts for leading global expert networks, connecting institutional investors and strategy consultancies with on-the-ground knowledge across consumer goods, energy, infrastructure, healthcare and digital sectors." },
    ],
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
      "UN agencies, multilateral development banks, governments and large corporates procure billions of dollars of goods and services in Africa every year. Winning that work requires more than a good product — it requires disciplined bid management, compliant submissions, credible local partnerships and an intimate understanding of how evaluation committees score proposals.",
      "Our Bid Preparation & Procurement Support practice works across the full tender lifecycle. We track relevant opportunities from UNHCR, UNICEF, ILO, FAO, IOM and national procurement agencies, help you decide which tenders are worth pursuing, write compelling technical and financial proposals, and assemble consortia and local subcontractors that strengthen your bid. For specification-level support, our [Technical Procurement Advisory](/services/technical-procurement) complements the bid process.",
      "Many companies lose winnable tenders not because their solution is weak, but because they miss a compliance requirement, misjudge the pricing envelope or fail to demonstrate local capacity. We bring a systematic approach to bid compliance — checking every line of the terms of reference against your submission, flagging gaps before they become disqualification risks, and benchmarking your pricing against market rates.",
      "We also support the other side of the table. Procuring organisations — NGOs, government agencies and corporate buyers — engage us to draft terms of reference, design evaluation criteria and run market-sounding exercises that attract the right suppliers.",
      "After award, we stay with you through contract negotiation and mobilisation so delivery starts on the right footing. Our track record spans furniture, [construction materials](/sectors/infrastructure), [solar energy systems](/sectors/energy), cold chain equipment, [travel management](/sectors/travel) and professional services procurements across Kenya, Uganda, Ethiopia, Somalia and beyond.",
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
    faqs: [
      { question: "Which types of tenders do you support?", answer: "We support bids for UN agencies (UNHCR, UNICEF, ILO, FAO, IOM, UNODC), multilateral development banks, bilateral donors like GIZ and Enabel, government agencies and large corporate procurements. Our experience spans goods, works, services and consultancy tenders." },
      { question: "Can you help us find tenders relevant to our business?", answer: "Yes. We track procurement portals across UN agencies, development organisations and government e-procurement systems. We filter opportunities by your sector, capability and geography, and provide a shortlist of tenders worth pursuing." },
      { question: "Do you help with consortium building?", answer: "Absolutely. Many institutional tenders require or reward local partnerships. We identify and vet potential consortium members through our [market entry](/services/market-entry) capabilities, facilitate partnership agreements and help structure joint ventures that strengthen the overall bid." },
      { question: "What is your success rate on bids?", answer: "Our approach is selective — we focus on tenders where our clients have a genuine competitive advantage and the capacity to deliver. This disciplined approach means we compete on fewer bids but with a significantly higher win rate than industry averages." },
    ],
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
      "Procuring technical equipment and services in Africa is complex. Specifications must be fit for local conditions — voltage standards, climate resilience, spare-part availability — suppliers must be capable of delivering into the market, and prices must stand up to scrutiny from boards, auditors and funders.",
      "Our Technical Procurement Advisory practice supports the buy side. We help organisations write sound terms of reference, map qualified suppliers and OEMs across Africa, Asia and Europe, benchmark market prices, and evaluate technical proposals objectively. Whether you are sourcing generators, cold rooms, [solar panels](/sectors/energy), [construction materials](/sectors/infrastructure) or [medical devices](/sectors/healthcare), we bring sector-specific knowledge to the specification and selection process.",
      "Many procurement failures happen before a purchase order is signed. Specifications that are too vague invite underperformance; specifications that are too narrow exclude capable suppliers. We work with your technical team to find the right balance — clear enough to protect quality, open enough to drive competition and value.",
      "We also advise on logistics, inspection and process design — from factory-gate inspection protocols to [last-mile delivery planning](/services/in-market-execution) for remote sites. For large or multi-site procurements, we help structure framework agreements and call-off mechanisms that give you flexibility without losing cost control.",
      "Our advisory extends to supplier financing instruments — letters of credit, insurance bonds and importation credit — that are often essential for cross-border procurement in African markets. This expertise complements our [Market Entry Advisory](/services/market-entry) for companies sourcing products into the continent.",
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
    faqs: [
      { question: "What types of equipment do you help procure?", answer: "We advise on procurement of solar energy systems, generators, cold chain equipment, construction materials, medical devices, water treatment systems, electrical supplies and other technical goods. Our advisory covers specification development, supplier mapping, price benchmarking and quality assurance — often alongside our [bid preparation](/services/bid-procurement) support." },
      { question: "Do you work for the buyer or the supplier?", answer: "We primarily support the buy side — organisations that need to procure technical equipment and want independent advice on specifications, supplier qualification and pricing. We also help suppliers understand what buyers need and how to position their products competitively." },
      { question: "Can you help with cross-border procurement logistics?", answer: "Yes. We advise on import procedures, duty and tax implications, shipping and clearing logistics, and factory-gate inspection protocols. For large procurements, we help design delivery schedules and acceptance testing procedures that protect the buyer." },
      { question: "How do you benchmark pricing for African markets?", answer: "We collect pricing data from multiple qualified suppliers, adjust for logistics costs, duties and local market conditions, and present a benchmarked range that helps buyers evaluate whether a quoted price represents value for money." },
    ],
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
      "Strategy only creates value when it is executed. Many international companies complete their [market entry](/services/market-entry) and sign a distributor, then struggle to see what is really happening in the market — on the shelf, at the trade show, or in front of the regulator. The gap between head-office expectations and market reality grows quietly until it shows up in disappointing sales.",
      "Our In-Market Execution & Representation practice is your team on the ground. We represent you at expos and industry events across the continent, run trade activations and merchandising programmes, conduct product and pricing surveys, monitor brand and pricing compliance at retail, and hold distributors accountable to agreed targets with regular field reporting.",
      "Trade shows and industry exhibitions are where African business relationships begin. We attend, represent and follow up on your behalf — from the Africa Energy Forum and Power & Energy Africa to [FMCG trade fairs](/sectors/retail), [construction expos](/sectors/infrastructure) and [healthcare conferences](/sectors/healthcare) — so your brand is visible in the markets where you want to grow.",
      "Market activations go beyond the trade show floor. We plan and execute product sampling campaigns, retailer engagement drives, and distributor training sessions that build sell-through capability in the market. Every activation comes with structured reporting — photos, volumes, retailer feedback — so you can measure impact.",
      "For clients who want a permanent presence without setting up a local entity, we act as your African office on a retainer basis — managing distributor relationships, tracking competitive moves, handling regulatory filings and providing the [market intelligence](/services/market-intelligence) that keeps head-office decisions grounded in reality.",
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
    faqs: [
      { question: "Which trade shows and expos do you attend?", answer: "We attend and represent clients at major industry events across Africa including energy conferences, FMCG trade fairs, construction expos, healthcare exhibitions and tourism events. We select events based on your target market, sector and commercial objectives." },
      { question: "Can you act as our permanent representative in Africa?", answer: "Yes. We offer retainer-based representation for companies that want an ongoing African presence without establishing a local entity. This includes distributor management, regulatory liaison, market monitoring and regular reporting to your head office. [Contact us](/contact) to discuss a representation arrangement." },
      { question: "How do you measure the impact of market activations?", answer: "Every activation comes with structured reporting including photos, volumes moved, retailer feedback, consumer response data and competitive observations. We agree KPIs upfront and report against them so you can measure return on your in-market investment." },
      { question: "What markets do you cover for in-market execution?", answer: "We execute across East Africa (Kenya, Uganda, Tanzania, Ethiopia, Rwanda), Southern Africa (Zambia, Mozambique, South Africa, Botswana) and are expanding our West African coverage. Our Nairobi base gives us strong reach across the Eastern Africa corridor." },
    ],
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
      "We help manufacturers, developers and distributors [navigate that landscape](/services/market-entry), find the right partners and [win institutional procurement](/services/bid-procurement).",
    ],
    pillars: ["market-entry", "market-intelligence", "bid-procurement", "technical-procurement"],
    highlights: [
      { title: "Distributor mapping for solar products", description: "Identifying and vetting distribution partners for solar home systems and productive-use equipment across East Africa." },
      { title: "Clean cooking market assessment", description: "Sizing demand and mapping channels for clean cooking solutions in urban and peri-urban markets." },
      { title: "Renewable energy tender support", description: "Preparing technical and financial proposals for institutional solar and energy-storage procurements." },
    ],
    faqs: [
      { question: "Which renewable energy products have the best market potential in Africa?", answer: "Solar home systems, productive-use solar equipment, clean cooking solutions, battery storage and mini-grid components all have strong demand. The right product depends on your target segment — off-grid rural households, commercial and industrial users, or institutional buyers like UN agencies." },
      { question: "How do I find a solar distributor in East Africa?", answer: "We maintain an active database of vetted distributors across Kenya, Uganda, Tanzania, Ethiopia and Rwanda through our [Market Entry Advisory](/services/market-entry) practice. We assess each distributor's coverage, financial capacity, warehouse infrastructure and track record before making introductions." },
      { question: "Are there grants available for clean energy companies entering Africa?", answer: "Yes. Organisations like AECF, EnDev, USAID Power Africa and the Global EbA Fund offer grants and concessional finance for clean energy market entry in Africa. We help companies identify and apply for relevant funding opportunities." },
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
      "We support contractors, equipment suppliers and procuring entities on both sides of the table — from consortium building and [bid preparation](/services/bid-procurement) to specification and [supplier benchmarking](/services/technical-procurement).",
    ],
    pillars: ["bid-procurement", "technical-procurement", "market-entry"],
    highlights: [
      { title: "Consortium formation for public works", description: "Matching international contractors with qualified local partners for infrastructure tenders." },
      { title: "Equipment price benchmarking", description: "Benchmarking construction equipment and materials pricing to support value-for-money procurement." },
      { title: "Supplier mapping for water projects", description: "Profiling regional suppliers of pumps, pipes and treatment equipment for water-sector programmes." },
    ],
    faqs: [
      { question: "How do I find construction tenders in Africa?", answer: "We track procurement portals for UNHCR, government e-procurement systems and development finance institutions. We filter opportunities by your capability — whether you supply materials, provide construction services or manufacture equipment — and present a shortlist of relevant tenders." },
      { question: "Do I need a local partner for infrastructure tenders?", answer: "Most institutional and government infrastructure tenders in Africa either require or strongly favour bidders with local partnerships. We help international firms [identify and vet qualified local partners](/services/market-entry), contractors, suppliers and subcontractors." },
      { question: "What construction materials are in demand?", answer: "Cement, steel, geosynthetics, prefabricated shelters, modular buildings, roofing materials and water infrastructure components all see strong procurement volumes. Demand is driven by government housing programmes, humanitarian operations and private development." },
    ],
    insightCategories: ["Construction", "Procurement"],
  },
  {
    title: "Healthcare & Pharmaceuticals",
    slug: "healthcare",
    image: "/images/sectors/retail-beauty-display.jpg",
    description: "Medical devices, pharmaceuticals, nutraceuticals and health tech.",
    context: [
      "Rising incomes, a growing middle class and expanding health coverage are creating strong demand for pharmaceuticals, medical devices, nutraceuticals, consumer health products and digital health services across Africa. Governments and development agencies are investing heavily in healthcare infrastructure, cold chain systems and essential medicines.",
      "The sector is one of the most tightly regulated on the continent. Product registration, import permits, GMP certification and distribution licensing vary widely by market and can take months — sometimes years — to secure. A registration strategy that works in Kenya may be entirely wrong for Nigeria or South Africa.",
      "Distribution is equally complex. Pharmacy chains, hospital procurement departments, government medical stores and community health programmes each have different buying processes, margin expectations and product requirements. Finding the right channel partner is critical.",
      "We help pharmaceutical manufacturers, medical device companies, nutraceutical exporters and health-tech businesses [navigate regulatory pathways](/services/market-entry), find capable distributors and pharmacy chains, and [position their products](/services/in-market-execution) for African consumers and institutional buyers — including UN agencies that [procure health products](/services/bid-procurement) at scale.",
    ],
    pillars: ["market-entry", "market-intelligence", "technical-procurement", "in-market-execution"],
    highlights: [
      { title: "Regulatory pathway mapping", description: "Mapping product registration requirements and timelines for health products across multiple markets." },
      { title: "Pharmacy channel strategy", description: "Assessing pharmacy chains and wholesalers as routes to market for consumer health brands." },
      { title: "Medical equipment sourcing", description: "Supporting institutional buyers with specification review and supplier identification for medical devices." },
    ],
    faqs: [
      { question: "How long does product registration take in African markets?", answer: "Timelines vary significantly by market and product category. Kenya's Pharmacy and Poisons Board typically takes 3 to 12 months, while some West African markets can take longer. We map registration pathways and timelines for your specific product across target markets." },
      { question: "Can you help with nutraceutical and supplement distribution?", answer: "Yes. We help nutraceutical and health supplement manufacturers [identify distribution partners](/services/market-entry), navigate regulatory requirements and [position their products](/services/in-market-execution) for African consumers — both through pharmacy channels and [modern retail](/sectors/retail)." },
      { question: "What healthcare procurement opportunities exist?", answer: "UN agencies, government medical stores and NGO health programmes procure pharmaceuticals, medical devices, diagnostic equipment and health commodities at scale. We help suppliers identify and win these procurement opportunities." },
    ],
    insightCategories: ["Healthcare", "Market Entry"],
  },
  {
    title: "Retail & FMCG",
    slug: "retail",
    image: "/images/sectors/supermarket-aisle.jpg",
    description: "Modern trade, general trade, e-commerce and consumer goods distribution.",
    context: [
      "African retail is transforming. Modern trade chains like Carrefour, Naivas and Shoprite are expanding, general trade and open markets still account for the majority of consumer spending, and e-commerce and social commerce are growing quickly from a small base. Each channel has its own economics, margin structures and consumer behaviour.",
      "Winning brands understand the full channel mix. They price for local purchasing power with the right pack sizes, invest in visibility at the point of sale, and build distributor relationships that can service both modern trade planograms and general trade kiosks. Category management, trade promotion strategy and private-label positioning all matter.",
      "Route-to-market design is where most market entries succeed or fail. The choice between exclusive and non-exclusive distribution, the balance between direct-to-retail and wholesale, and the economics of last-mile delivery in fragmented markets are decisions that shape years of performance.",
      "We help consumer goods companies [design route-to-market strategies](/services/market-entry) grounded in local trade structure, select and manage distributors, localise their product and pricing for African consumers, and [execute in-store](/services/in-market-execution) with merchandising, shelf audits and trade activations.",
    ],
    pillars: ["market-entry", "market-intelligence", "in-market-execution"],
    highlights: [
      { title: "Route-to-market design", description: "Designing channel strategies that balance modern trade, general trade and e-commerce for consumer brands." },
      { title: "Shelf audits and price tracking", description: "Running store audits to track brand visibility, pricing compliance and competitor activity." },
      { title: "Localisation for regional brands", description: "Advising on pack sizes, pricing points and positioning for regional expansion." },
    ],
    faqs: [
      { question: "How is African retail different from other markets?", answer: "African retail is characterised by a diverse channel mix — modern trade chains coexist with general trade, open markets, kiosks and rapidly growing e-commerce. Pack sizes, pricing points and distribution economics differ significantly from developed markets. Success requires a channel strategy designed for this reality." },
      { question: "Should we go through a distributor or sell direct?", answer: "The right model depends on your product category, volume expectations and the specific market. Most FMCG brands start with distribution partnerships, while some categories benefit from direct-to-retail models. Our [Market Entry Advisory](/services/market-entry) helps you evaluate the trade-offs and design the right route-to-market." },
      { question: "Can you help with product pricing for African markets?", answer: "Yes. Our [Market Intelligence](/services/market-intelligence) team analyses local purchasing power, competitive pricing, channel margins and retailer expectations to recommend pricing architectures — including pack-size strategies — that balance volume growth with profitability." },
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
      "We help travel and hospitality businesses [understand demand](/services/market-intelligence), [find local partners](/services/market-entry) and [represent their brands](/services/in-market-execution) at industry events across the continent.",
    ],
    pillars: ["market-entry", "market-intelligence", "in-market-execution"],
    highlights: [
      { title: "Corporate travel partnerships", description: "Identifying local partners for corporate travel management and destination services." },
      { title: "Tourism market assessment", description: "Assessing demand and competitive dynamics for hospitality investments." },
      { title: "Trade show representation", description: "Representing travel and hospitality brands at African tourism and business events." },
    ],
    faqs: [
      { question: "What institutional travel management opportunities exist?", answer: "UN agencies, embassies, international NGOs and development organisations procure travel management services through competitive tenders. We support companies in [preparing winning bids](/services/bid-procurement) for these long-term agreements, which provide stable, recurring revenue for qualified travel management companies." },
      { question: "How can we represent our hospitality brand in Africa?", answer: "We attend and represent hospitality brands at African tourism events, facilitate introductions with local tour operators and corporate travel buyers, and provide ongoing market intelligence on hospitality demand trends." },
      { question: "Is intra-African business travel growing?", answer: "Yes, significantly. The African Continental Free Trade Area, new air routes and growing cross-border investment are driving demand for corporate travel services across the continent. This creates opportunities for travel management companies with pan-African coverage." },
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
      "We help digital businesses and their investors [understand markets](/services/market-intelligence), [secure partnerships](/services/market-entry) and plan multi-country expansion with [on-the-ground support](/services/in-market-execution).",
    ],
    pillars: ["market-entry", "market-intelligence", "in-market-execution"],
    highlights: [
      { title: "Expansion market prioritisation", description: "Ranking target markets for digital businesses by opportunity, regulation and competitive intensity." },
      { title: "Partnership sourcing", description: "Identifying distribution, payments and retail partners for platform businesses." },
      { title: "Expert calls for investors", description: "Connecting investors with operators and regulators to test digital business theses." },
    ],
    faqs: [
      { question: "How do you help investors evaluate African digital businesses?", answer: "We provide commercial due diligence support through our [Market Intelligence](/services/market-intelligence) practice — including market sizing, competitive landscape analysis, regulatory risk assessment and management interviews. We also facilitate [expert calls](/expert-network) with operators, regulators and industry participants who can test investment theses." },
      { question: "Can you help a digital business expand to new African markets?", answer: "Yes. Through our [Market Entry Advisory](/services/market-entry), we help digital businesses prioritise target markets, understand local regulatory and competitive dynamics, identify distribution and payment partners, and design go-to-market strategies adapted to each market's unique characteristics." },
      { question: "What sectors are seeing the most digital innovation in Africa?", answer: "Fintech remains the largest segment, but agritech, health-tech, logistics technology, e-commerce and B2B ordering platforms are all growing rapidly. Social commerce — selling through WhatsApp and social media — is a particularly African phenomenon with significant scale." },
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
