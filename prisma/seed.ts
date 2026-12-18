/* Seeds sample content and the first administrator. Safe to re-run: existing records are left untouched. */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const services = [
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    icon: "Brain",
    tagline: "Applied machine learning that earns its place in production",
    summary: "Machine learning models, fine-tuned language models, predictive analytics and intelligent automation built for enterprise execution.",
    body: "Artificial intelligence only creates value when it is reliable, explainable and wired into the way your organisation already works. We start from the decision or process you want to improve, not from the model.\n\n## What we build\n\nOur applied AI team designs retrieval-augmented assistants over your own documents, document intelligence pipelines that read forms, invoices and IDs, forecasting models for demand and risk, and Amharic, Afaan Oromo and Somali language tooling.\n\n## How we make it safe\n\nEvery model ships with evaluation suites, monitoring for drift and bias, human-in-the-loop review where it matters and clear data governance. Your data stays in the environment you choose, on-premise or in the cloud.",
    capabilities: ["Retrieval-augmented assistants over private knowledge", "Document intelligence and OCR", "Forecasting and predictive analytics", "Local-language NLP", "Process automation with AI agents", "Model evaluation and MLOps"],
    technologies: ["LLMs", "RAG", "PyTorch", "Python", "Vector databases", "MLflow"],
    outcomes: ["Hours of manual review removed from daily workflows", "Faster, better-informed decisions", "AI you can audit and explain"],
  },
  {
    slug: "custom-software",
    title: "Custom Software",
    icon: "Code",
    tagline: "Mission-critical platforms engineered with architectural precision",
    summary: "Bespoke full-stack platforms, cloud-native services and mission-critical systems tailored to how your institution actually works.",
    body: "Off-the-shelf software rarely fits the regulatory, operational and infrastructure realities of institutions in our region. We design and build systems around your processes, then make sure your team can own them.\n\n## Built to last\n\nWe favour clear, well-documented architectures over fashionable complexity. Services are containerised, observable and covered by automated tests, so they can be extended for years without fear.\n\n## Integration first\n\nMost of our platforms connect to core banking systems, national ID services, payment gateways such as Telebirr and M-Pesa, and existing ERPs. We treat integration as a first-class design problem.",
    capabilities: ["Platform and API design", "Cloud-native microservices", "Systems integration", "Payment and identity integrations", "Workflow and case management", "Performance and security hardening"],
    technologies: ["Go", "TypeScript", "React", "PostgreSQL", "Kafka", "Kubernetes"],
    outcomes: ["Systems that match your real processes", "Full ownership of source code", "Predictable delivery against milestones"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Design & Development",
    icon: "Smartphone",
    tagline: "Native-quality apps that work on real networks",
    summary: "Native iOS and Android applications and cross-platform experiences engineered with intuitive design and offline-first resilience.",
    body: "Your users are on a wide range of devices and network conditions. We design mobile experiences that are fast on mid-range Android phones, remain useful offline and sync safely when a connection returns.\n\n## From research to store\n\nWe run user research, design and prototype the experience, build with Flutter or native toolkits, and manage store releases, crash reporting and analytics.\n\n## Secure by default\n\nBiometric sign-in, encrypted local storage, certificate pinning and secure update flows are standard for financial and government apps.",
    capabilities: ["UX research and interface design", "Flutter cross-platform apps", "Native Swift and Kotlin", "Offline-first sync", "Mobile security", "App store release management"],
    technologies: ["Flutter", "Swift", "Kotlin", "Firebase", "GraphQL"],
    outcomes: ["Higher adoption and ratings", "Apps that work on 3G and offline", "One codebase across platforms where it makes sense"],
  },
  {
    slug: "web-development",
    title: "Website Design & Development",
    icon: "Globe",
    tagline: "Fast, accessible web experiences on modern foundations",
    summary: "Fast, SEO-optimised websites, portals and web applications on modern headless frameworks, with content your team can manage.",
    body: "Your website is often the first place people meet your institution. We design and build sites and portals that are fast, accessible, secure and easy for non-technical staff to update.\n\n## What you get\n\nA distinctive design system, a headless or integrated CMS, multilingual content, analytics and search engine optimisation built in, and hosting that scales.\n\n## Portals and web apps\n\nBeyond marketing sites we build citizen and customer portals, dashboards and self-service applications connected to your back-office systems.",
    capabilities: ["Brand-led web design", "Headless CMS implementation", "Customer and citizen portals", "Multilingual sites", "Accessibility (WCAG 2.2)", "SEO and performance optimisation"],
    technologies: ["Next.js", "Tailwind CSS", "Edge rendering", "PostgreSQL"],
    outcomes: ["Sub-second page loads", "Content updated without developers", "Better search visibility"],
  },
  {
    slug: "erp",
    title: "Enterprise Resource Planning (ERP)",
    icon: "Workflow",
    tagline: "One source of truth for finance, operations and people",
    summary: "Integrated operations suites uniting finance, supply chain, HR, workflows and compliance reporting in real-time dashboards.",
    body: "ERP projects fail when software is forced onto an organisation without understanding how it works. We spend time on your floor, in your warehouses and with your finance team before we configure or build anything.\n\n## Implementation and custom modules\n\nWe implement and extend open platforms such as Odoo and ERPNext, and build custom modules where your processes are genuinely unique, including Ethiopian tax, payroll and reporting requirements.\n\n## Data you can trust\n\nRole-based access, approval workflows, full audit trails and real-time dashboards give leadership one reliable view of the organisation.",
    capabilities: ["Process mapping and fit-gap analysis", "Odoo and ERPNext implementation", "Custom modules and integrations", "Local tax and payroll compliance", "Data migration", "Training and change management"],
    technologies: ["Odoo", "ERPNext", "Python", "PostgreSQL", "Power BI"],
    outcomes: ["Month-end close in days, not weeks", "Inventory accuracy above 98%", "Audit-ready records"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    icon: "RefreshCw",
    tagline: "Modernise legacy estates without stopping the business",
    summary: "Modernising legacy systems, architecting cloud migrations and bringing continuous delivery and DevOps practices to your teams.",
    body: "Transformation is a programme of change, not a single project. We help leadership set a realistic roadmap, then deliver it in increments that create value early and reduce risk.\n\n## Modernisation\n\nWe audit legacy systems, stabilise what is critical and modernise step by step, using patterns that let old and new run side by side until cut-over.\n\n## Cloud and DevOps\n\nWe design secure cloud and hybrid infrastructure, automate builds and deployments, and coach your teams so the capability stays in-house.",
    capabilities: ["Digital strategy and roadmaps", "Legacy system audits", "Cloud and hybrid migration", "CI/CD and DevOps enablement", "Security and compliance reviews", "Team coaching"],
    technologies: ["AWS", "Azure", "Terraform", "Docker", "GitHub Actions"],
    outcomes: ["Lower running costs", "Releases every week instead of every quarter", "Reduced operational risk"],
  },
];

const team = [
  { name: "Dr. Hassan K. Mire", role: "Chief Executive Officer & Co-Founder", group: "leadership", order: 1, bio: "Visionary strategist leading enterprise growth, cross-border alliances and institutional technology partnerships.", quote: "We don't merely write code; we engineer competitive moats for world-class organisations." },
  { name: "Amina J. Warsame", role: "Chief Technology Officer", group: "leadership", order: 2, bio: "Distributed systems specialist directing multi-region resilience and scalable cloud architecture across our client platforms.", quote: "System architecture is deterministic truth. Resilience must be proven." },
  { name: "Marcus Vance", role: "VP of Artificial Intelligence", group: "leadership", order: 3, bio: "Leads applied AI research, custom model adaptation and the evaluation practices that keep our models trustworthy.", quote: "AI is only as transformative as the pipeline running beneath it." },
  { name: "Selam T. Bekele", role: "Head of Product Design", group: "practice", order: 1, bio: "Leads research and interface design, making complex institutional services simple for the people who use them. (Sample profile)" },
  { name: "Dawit A. Mengistu", role: "Head of Delivery", group: "practice", order: 2, bio: "Runs our delivery office, from planning and risk management to quality assurance and client reporting. (Sample profile)" },
  { name: "Hodan M. Farah", role: "Lead, ERP Practice", group: "practice", order: 3, bio: "Guides ERP implementations for manufacturers and distributors, from fit-gap analysis to go-live. (Sample profile)" },
];

const posts = [
  {
    slug: "what-ai-actually-changes-for-enterprise-teams",
    title: "What AI actually changes for enterprise teams",
    category: "AI",
    featured: true,
    daysAgo: 10,
    excerpt: "Beyond the hype: where applied AI is already saving time in East African institutions, and the groundwork it needs to succeed.",
    body: "Most conversations about AI start with the technology. The useful ones start with a queue: the pile of documents, requests or decisions that slows an organisation down.\n\n## Start with the queue\n\nIn our projects, the fastest returns come from tasks that are repetitive, text-heavy and already measured. Reviewing loan documents, triaging citizen requests and reconciling invoices are good examples.\n\n## Data comes first\n\nA retrieval-augmented assistant is only as good as the documents it can retrieve. Before building anything we audit where knowledge lives, who owns it and how current it is.\n\n## Keep people in the loop\n\nThe goal is to remove drudgery, not judgement. We design AI features so a person approves high-impact outcomes, and every suggestion can be traced to its source.\n\n## Measure honestly\n\nWe agree on a baseline before we start: time per case, error rate, backlog size. If the numbers don't move, we change course.",
  },
  {
    slug: "why-erp-projects-stall",
    title: "Why ERP projects stall, and how to avoid it",
    category: "ERP",
    featured: false,
    daysAgo: 26,
    excerpt: "Five patterns we see in troubled ERP implementations, and the practical steps that keep a programme moving.",
    body: "ERP implementations have a reputation for running late and over budget. In our experience the causes are predictable, which means they are preventable.\n\n1. **Configuring before understanding.** Map real processes first, including the workarounds.\n2. **Migrating dirty data.** Clean master data is a project of its own. Start it on day one.\n3. **No owner on the client side.** Every module needs a business owner who can make decisions.\n4. **Big-bang go-lives.** Phase by module or site where possible.\n5. **Training as an afterthought.** Budget real time for people to learn the new way of working.\n\nGetting these right does not make ERP easy, but it does make it predictable.",
  },
  {
    slug: "designing-offline-first-apps",
    title: "Designing offline-first apps for real networks",
    category: "Mobile",
    featured: false,
    daysAgo: 40,
    excerpt: "Connectivity is a spectrum. Here is how we design mobile apps that stay useful on 3G, in the field and fully offline.",
    body: "Field agents, health workers and merchants often work where connectivity is slow or absent. Apps designed for constant connectivity fail them.\n\n## Local first\n\nWe store the data a user needs on the device, encrypted, and treat the server as a place to sync rather than a dependency for every tap.\n\n## Conflict-aware sync\n\nWhen two people edit the same record offline, the app must decide what wins. We design merge rules with the business, not just the database.\n\n## Honest interface\n\nUsers should always know what has been saved locally and what has reached the server. Clear sync states build trust.",
  },
  {
    slug: "himilox-opens-applied-ai-lab",
    title: "HimiloX opens an applied AI lab in Addis Ababa",
    category: "Announcement",
    featured: false,
    daysAgo: 55,
    excerpt: "Our new lab will focus on local-language tooling, document intelligence and responsible AI evaluation. (Sample announcement)",
    body: "HimiloX Technologies PLC has opened a dedicated applied AI lab at our Addis Ababa office.\n\nThe lab brings together data scientists, engineers and linguists to work on three areas: language tools for Amharic, Afaan Oromo and Somali; document intelligence for financial and public institutions; and evaluation methods that make AI systems measurable and accountable.\n\n*This is a sample announcement. Replace it from the CMS under News & articles.*",
  },
];

const cases = [
  {
    slug: "digital-lending-platform",
    title: "A digital lending platform that decides in minutes",
    client: "Commercial bank (name withheld)",
    sector: "Banking",
    service: "Custom Software",
    year: 2025,
    featured: true,
    order: 1,
    summary: "We replaced a paper-based loan process with a secure digital platform integrated with the core banking system and national ID.",
    challenge: "Small business loan applications took up to three weeks, moved between branches on paper and were hard to audit. Customers abandoned applications and the bank could not see where delays happened.",
    solution: "We designed a web and mobile application flow, a rules-based credit decision engine and a case management workspace for credit officers. The platform integrates with the core banking system, the national ID service and mobile money for disbursement, with full audit trails.",
    results: ["3 days | average time to decision, down from 21", "40% | more completed applications", "100% | of decisions fully auditable"],
    stack: ["Go", "React", "PostgreSQL", "Kafka", "Flutter"],
  },
  {
    slug: "manufacturing-erp-rollout",
    title: "One ERP for a multi-site manufacturer",
    client: "Manufacturing group (name withheld)",
    sector: "Manufacturing",
    service: "ERP",
    year: 2024,
    featured: true,
    order: 2,
    summary: "Finance, procurement, inventory and production across four plants, unified on a single ERP with Ethiopian tax and payroll compliance.",
    challenge: "Each plant ran its own spreadsheets and accounting package. Month-end close took three weeks and inventory figures were rarely trusted.",
    solution: "After six weeks of process mapping on site we implemented ERPNext with custom modules for local tax, payroll and production costing, migrated five years of data and trained 180 staff in phased go-lives.",
    results: ["5 days | month-end close, down from 21", "98.6% | inventory accuracy", "180 | staff trained"],
    stack: ["ERPNext", "Python", "PostgreSQL", "Power BI"],
  },
  {
    slug: "public-service-document-ai",
    title: "Document AI for a public service agency",
    client: "Federal agency (name withheld)",
    sector: "Public sector",
    service: "AI Solutions",
    year: 2026,
    featured: true,
    order: 3,
    summary: "An Amharic-capable document intelligence pipeline that reads, classifies and routes thousands of applications a day.",
    challenge: "Staff manually read and keyed scanned applications in Amharic and English, creating a backlog of several weeks.",
    solution: "We built an OCR and classification pipeline tuned on the agency's documents, with confidence scoring and a review workspace so staff confirm uncertain fields. It runs entirely on the agency's own infrastructure.",
    results: ["70% | less manual data entry", "2 weeks | backlog cleared", "On-premise | data never leaves the agency"],
    stack: ["Python", "PyTorch", "OCR", "FastAPI", "Kubernetes"],
  },
];

const resources = [
  { title: "HimiloX company profile", kind: "Company profile", order: 1, description: "Who we are, what we do, our leadership, certifications and selected clients, in a short PDF for procurement teams." },
  { title: "A practical guide to AI readiness", kind: "Guide", order: 2, description: "A checklist for leaders deciding where AI can help, what data is needed and how to measure results." },
  { title: "ERP implementation playbook", kind: "Whitepaper", order: 3, description: "Our phased method for ERP programmes in manufacturing and distribution, including templates for fit-gap analysis." },
];

const jobs = [
  {
    slug: "senior-backend-engineer",
    title: "Senior Backend Engineer (Go)",
    team: "Engineering",
    location: "Addis Ababa (hybrid)",
    type: "Full-time",
    order: 1,
    summary: "Design and build high-availability services for banking and public sector platforms.",
    body: "You will join a small, senior team designing services that handle millions of transactions. You will own features from design to production, review code, mentor others and help shape our engineering standards.\n\n## What you will do\n\n- Design APIs and services in Go\n- Model data in PostgreSQL and event streams in Kafka\n- Improve observability, reliability and security\n- Work directly with clients during discovery and delivery",
    requirements: ["5+ years building production backend systems", "Strong Go or similar typed language experience", "Solid SQL and data modelling skills", "Experience with containers and CI/CD", "Clear written English; Amharic is a plus"],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    team: "Design",
    location: "Addis Ababa",
    type: "Full-time",
    order: 2,
    summary: "Research, design and test interfaces for apps used by millions of citizens and customers.",
    body: "You will run user research, turn insights into flows and interfaces, and work daily with engineers to ship them. You care about accessibility, local languages and designing for low-bandwidth contexts.",
    requirements: ["3+ years in product or UX design", "A portfolio showing research and shipped work", "Fluency in Figma and prototyping", "Experience designing for mobile-first audiences"],
  },
  {
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    team: "Applied AI",
    location: "Addis Ababa (hybrid)",
    type: "Full-time",
    order: 3,
    summary: "Build and evaluate document intelligence and language models for real institutional workloads.",
    body: "You will train, evaluate and deploy models for document understanding, retrieval and local-language tasks, and build the pipelines that keep them reliable in production.",
    requirements: ["3+ years in applied ML", "Strong Python and PyTorch", "Experience with LLMs or OCR pipelines", "A habit of measuring before and after"],
  },
];

async function main() {
  for (const [i, s] of services.entries()) {
    await prisma.service.upsert({ where: { slug: s.slug }, update: {}, create: { ...s, order: i + 1 } });
  }
  if ((await prisma.teamMember.count()) === 0) await prisma.teamMember.createMany({ data: team });
  for (const p of posts) {
    const { daysAgo, ...rest } = p;
    await prisma.post.upsert({ where: { slug: p.slug }, update: {}, create: { ...rest, publishedAt: new Date(Date.now() - daysAgo * 86400000) } });
  }
  for (const c of cases) await prisma.caseStudy.upsert({ where: { slug: c.slug }, update: {}, create: c });
  if ((await prisma.resource.count()) === 0) await prisma.resource.createMany({ data: resources });
  for (const j of jobs) await prisma.job.upsert({ where: { slug: j.slug }, update: {}, create: j });

  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 12) throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters.");
    const exists = await prisma.user.findUnique({ where: { email } });
    if (!exists) {
      await prisma.user.create({ data: { email, name: process.env.SEED_ADMIN_NAME || "Administrator", role: "ADMIN", passwordHash: await bcrypt.hash(password, 12) } });
      console.log(`Created administrator ${email}`);
    }
  } else {
    console.log("SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set: no administrator created. Run `npm run admin:create` later.");
  }
  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
