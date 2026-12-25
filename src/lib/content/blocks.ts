import type { Field } from "./fields";

/**
 * Every editable block of page copy. Defaults are the sample content shown
 * until an administrator saves a block in the CMS (Admin → Page content).
 */
export type BlockDef = {
  key: string;
  label: string;
  group: string;
  description: string;
  path?: string;
  fields: Field[];
  defaults: Record<string, unknown>;
};

const heading: Field[] = [
  { name: "eyebrow", label: "Eyebrow (small label above the title)", type: "text" },
  { name: "title", label: "Title", type: "text", required: true, wide: true },
  { name: "intro", label: "Introduction", type: "textarea", wide: true },
];

const linkFields: Field[] = [
  { name: "label", label: "Label", type: "text", required: true },
  { name: "href", label: "Link (e.g. /services or https://…)", type: "url", required: true },
];

/** Extra fields that shape each mega menu panel (all optional). */
const megaFields: Field[] = [
  {
    name: "children", label: "Dropdown links (when Dropdown = manual)", type: "list", itemLabel: "Link",
    fields: [
      ...linkFields,
      { name: "description", label: "Short description", type: "text" },
      { name: "group", label: "Column heading", type: "text", help: "Links with the same heading are shown together in one column." },
      { name: "icon", label: "Icon", type: "icon" },
    ],
  },
  { name: "intro", label: "Mega menu: introduction", type: "textarea", help: "Short text in the left panel of the dropdown." },
  { name: "featureTitle", label: "Mega menu: feature card title", type: "text" },
  { name: "featureText", label: "Mega menu: feature card text", type: "textarea" },
  { name: "featureImage", label: "Mega menu: feature card image", type: "image" },
  { name: "featureLink", label: "Mega menu: feature card link", type: "list", itemLabel: "Link", fields: linkFields },
];

export const BLOCKS: BlockDef[] = [
  // ───────────────────────── Site-wide ─────────────────────────
  {
    key: "site.settings",
    label: "Organisation & contact details",
    group: "Site-wide",
    description: "Company name, contact channels, social links and default SEO used across the whole website.",
    fields: [
      { name: "companyName", label: "Company name", type: "text", required: true },
      { name: "companySuffix", label: "Legal suffix", type: "text" },
      { name: "tagline", label: "Footer tagline", type: "textarea", wide: true },
      { name: "logo", label: "Custom logo image (optional, replaces the built-in vector logo)", type: "image", wide: true },
      { name: "emails", label: "Email addresses (one per line)", type: "tags" },
      { name: "phones", label: "Phone numbers (one per line)", type: "tags" },
      { name: "address", label: "Office address", type: "textarea" },
      { name: "hours", label: "Office hours", type: "text" },
      { name: "responseNote", label: "Response-time note", type: "text", wide: true },
      { name: "mapUrl", label: "Map link (Google Maps URL)", type: "url", wide: true },
      {
        name: "socials", label: "Social profiles", type: "list", itemLabel: "Profile", wide: true,
        fields: [
          { name: "platform", label: "Platform", type: "select", options: ["linkedin", "x", "github", "telegram", "facebook", "instagram", "youtube"] },
          { name: "url", label: "Profile URL", type: "url" },
        ],
      },
      { name: "seoTitle", label: "Default SEO title", type: "text", wide: true },
      { name: "seoDescription", label: "Default SEO description", type: "textarea", wide: true },
      { name: "ogImage", label: "Default social share image", type: "image", wide: true },
    ],
    defaults: {
      companyName: "HimiloX",
      companySuffix: "Technologies PLC",
      tagline: "Engineering transformative technology with ambitious purpose, architectural clarity and relentless foresight, from Addis Ababa to the world.",
      logo: "",
      emails: ["hello@himilox.com", "engineering@himilox.com"],
      phones: ["+251 11 000 0000"],
      address: "19th floor, ODA Tower, Stadium Area, Addis Ababa, Ethiopia",
      hours: "Monday to Friday, 8:30 to 17:30 EAT",
      responseNote: "We reply to every project inquiry within one business day.",
      mapUrl: "https://maps.google.com/?q=Stadium+Addis+Ababa",
      socials: [
        { platform: "linkedin", url: "https://www.linkedin.com/" },
        { platform: "x", url: "https://x.com/" },
        { platform: "github", url: "https://github.com/" },
        { platform: "telegram", url: "https://t.me/" },
      ],
      seoTitle: "HimiloX Technologies PLC | Enterprise software, AI and digital transformation",
      seoDescription: "HimiloX Technologies PLC builds enterprise software, AI, mobile, web and ERP systems for ambitious institutions, from Addis Ababa, Ethiopia.",
      ogImage: "",
    },
  },
  {
    key: "site.navigation",
    label: "Navigation menus",
    group: "Site-wide",
    description: "Menu items on either side of the centred logo, and the footer link columns. Keep the left and right sides roughly balanced.",
    fields: [
      {
        name: "left", label: "Left of logo", type: "list", itemLabel: "Menu item", wide: true,
        fields: [
          ...linkFields,
          { name: "dropdown", label: "Dropdown", type: "select", options: ["none", "manual", "services"], help: "\"services\" lists every published service automatically." },
          ...megaFields,
        ],
      },
      {
        name: "right", label: "Right of logo", type: "list", itemLabel: "Menu item", wide: true,
        fields: [
          ...linkFields,
          { name: "dropdown", label: "Dropdown", type: "select", options: ["none", "manual", "services"] },
          ...megaFields,
        ],
      },
      { name: "cta", label: "Header button", type: "list", itemLabel: "Button", fields: linkFields, help: "Only the first item is used." },
      {
        name: "footer", label: "Footer columns", type: "list", itemLabel: "Column", wide: true,
        fields: [{ name: "title", label: "Column title", type: "text" }, { name: "links", label: "Links", type: "list", itemLabel: "Link", fields: linkFields }],
      },
    ],
    defaults: {
      left: [
        {
          label: "About", href: "/about", dropdown: "manual",
          intro: "Who we are, the people who lead our work and how we deliver systems that hold up at national scale.",
          featureTitle: "Built for institutions that cannot afford to fail",
          featureText: "Principal-led engineering from Addis Ababa, for ministries, banks and enterprises.",
          featureImage: "/images/services/01-digitalization-audit.jpg",
          featureLink: [{ label: "Read our story", href: "/about" }],
          children: [
            { label: "Who we are", href: "/about", description: "Our story, mission and values", group: "The company", icon: "Building2" },
            { label: "Why HimiloX", href: "/about/why-himilox", description: "How we are different to work with", group: "The company", icon: "Award" },
            { label: "Leadership", href: "/about/leadership", description: "The people steering HimiloX", group: "People & method", icon: "Users" },
            { label: "How we work", href: "/about/process", description: "Our six-step delivery method", group: "People & method", icon: "GitBranch" },
          ],
        },
        {
          label: "Services", href: "/services", dropdown: "services", children: [],
          intro: "Find the service that matches what your team needs, from first audit to a system running in production.",
          featureTitle: "Not sure where to start?",
          featureText: "Book a digitalization audit and leave with a clear, costed roadmap.",
          featureImage: "/images/services/08-ai-solutions.jpg",
          featureLink: [{ label: "Start a project", href: "/start-a-project" }],
        },
        { label: "Work", href: "/work", dropdown: "none", children: [] },
      ],
      right: [
        {
          label: "Insights", href: "/insights", dropdown: "manual",
          intro: "News, engineering notes and resources from the HimiloX team.",
          featureTitle: "Company profile",
          featureText: "Download our capabilities, references and delivery approach in one document.",
          featureImage: "/images/services/02-web-design-development.jpg",
          featureLink: [{ label: "Go to resources", href: "/resources" }],
          children: [
            { label: "News & articles", href: "/insights", description: "Announcements and engineering notes", group: "Read", icon: "Lightbulb" },
            { label: "Resources", href: "/resources", description: "Company profile, guides and papers", group: "Download", icon: "ClipboardCheck" },
          ],
        },
        { label: "Careers", href: "/careers", dropdown: "none", children: [] },
        { label: "Contact", href: "/contact", dropdown: "none", children: [] },
      ],
      cta: [{ label: "Start a project", href: "/start-a-project" }],
      footer: [
        { title: "Company", links: [{ label: "About us", href: "/about" }, { label: "Leadership", href: "/about/leadership" }, { label: "Why HimiloX", href: "/about/why-himilox" }, { label: "Careers", href: "/careers" }] },
        { title: "Expertise", links: [{ label: "All services", href: "/services" }, { label: "Our process", href: "/about/process" }, { label: "Case studies", href: "/work" }, { label: "Start a project", href: "/start-a-project" }] },
        { title: "Insights", links: [{ label: "News & articles", href: "/insights" }, { label: "Resources", href: "/resources" }, { label: "Contact", href: "/contact" }] },
      ],
    },
  },

  // ───────────────────────── Home ─────────────────────────
  {
    key: "home.hero",
    label: "Hero",
    group: "Home page",
    path: "/",
    description: "The opening section with the animated shield and spears.",
    fields: [
      { name: "eyebrow", label: "Eyebrow", type: "text" },
      { name: "titleBefore", label: "Headline (first part)", type: "text", required: true, wide: true },
      { name: "titleHighlight", label: "Headline (gold highlighted part)", type: "text", wide: true },
      { name: "text", label: "Supporting text", type: "textarea", wide: true },
      { name: "primary", label: "Primary button", type: "list", itemLabel: "Button", fields: linkFields },
      { name: "secondary", label: "Secondary button", type: "list", itemLabel: "Button", fields: linkFields },
      { name: "stats", label: "Key figures", type: "list", itemLabel: "Figure", fields: [{ name: "value", label: "Value", type: "text" }, { name: "label", label: "Label", type: "text" }] },
    ],
    defaults: {
      eyebrow: "Himilo means vision and ambition",
      titleBefore: "Architecting the future where vision meets",
      titleHighlight: "exponential engineering",
      text: "We translate audacious institutional ideas into robust enterprise software, high-performance AI and digital ecosystems that hold up at national scale.",
      primary: [{ label: "Explore our services", href: "/services" }],
      secondary: [{ label: "Schedule a consultation", href: "/start-a-project" }],
      stats: [
        { value: "10+", label: "Years of senior leadership experience" },
        { value: "99.98%", label: "Uptime across managed platforms" },
        { value: "140+", label: "Production deployments shipped" },
      ],
    },
  },
  {
    key: "home.intro",
    label: "Introduction",
    group: "Home page",
    path: "/",
    description: "Who HimiloX is, in a few sentences, plus the sectors you serve.",
    fields: [
      ...heading,
      { name: "body", label: "Body", type: "markdown", wide: true },
      { name: "sectors", label: "Sectors served (one per line)", type: "tags", wide: true },
      { name: "link", label: "Read-more link", type: "list", itemLabel: "Link", fields: linkFields },
    ],
    defaults: {
      eyebrow: "Who we are",
      title: "A technology partner built for institutions that cannot afford to fail",
      intro: "",
      body: "HimiloX Technologies PLC is an Ethiopian software engineering company. We design, build and operate the systems that ministries, banks, manufacturers and fast-growing enterprises rely on every day.\n\nOur name comes from *Himilo*, a word for vision and aspiration. It is a promise we hold ourselves to: every engagement is principal-led, rigorously engineered and owned end to end by the people who designed it.",
      sectors: ["Government & public sector", "Banking & financial services", "Manufacturing & industry", "Logistics & trade", "Health", "Education", "NGOs & development partners"],
      link: [{ label: "More about HimiloX", href: "/about" }],
    },
  },
  {
    key: "home.priorities",
    label: "Why HimiloX (priorities)",
    group: "Home page",
    path: "/",
    description: "Four reasons to choose HimiloX. Also used on the Why HimiloX page.",
    fields: [
      ...heading,
      {
        name: "items", label: "Reasons", type: "list", itemLabel: "Reason", wide: true,
        fields: [
          { name: "icon", label: "Icon", type: "icon" },
          { name: "title", label: "Title", type: "text" },
          { name: "text", label: "Text", type: "textarea" },
          { name: "metric", label: "Proof point", type: "text" },
        ],
      },
    ],
    defaults: {
      eyebrow: "Why build with HimiloX",
      title: "Engineering discipline meets strategic velocity",
      intro: "We strip away layers of overhead to deliver high-conviction engineering with predictable results.",
      items: [
        { icon: "UserCog", title: "Led by industry experts", text: "Every engagement is led by principal architects and veteran engineering leads who have scaled production platforms.", metric: "100% principal-led engagements" },
        { icon: "ChartLine", title: "Strategic project management", text: "Clear milestones, capacity planning, transparent risk tracking and active executive steering on every deliverable.", metric: "Real-time risk burn-down" },
        { icon: "Layers", title: "A modern, proven stack", text: "Battle-tested frameworks, containerised architecture and current AI tooling from day one, with no legacy debt baked in.", metric: "Zero-debt blueprint" },
        { icon: "Handshake", title: "Agile and transparent", text: "Weekly demos, shared metrics, direct channels to the team and full ownership of your source code.", metric: "No vendor lock-in" },
      ],
    },
  },
  {
    key: "home.quick",
    label: "Quick actions",
    group: "Home page",
    path: "/",
    description: "The four numbered cards just below the hero.",
    fields: [
      {
        name: "items", label: "Cards", type: "list", itemLabel: "Card", wide: true,
        fields: [
          { name: "icon", label: "Icon", type: "icon" },
          { name: "title", label: "Title", type: "text" },
          { name: "text", label: "Text", type: "text" },
          { name: "href", label: "Link", type: "url" },
        ],
      },
    ],
    defaults: {
      items: [
        { icon: "Rocket", title: "Start a project", text: "Share a brief and get a plan within a week", href: "/start-a-project" },
        { icon: "Layers", title: "Explore our services", text: "AI, software, mobile, web, ERP and more", href: "/services" },
        { icon: "Award", title: "See our work", text: "Platforms we built and still operate", href: "/work" },
        { icon: "Handshake", title: "Talk to our team", text: "Questions, partnerships and support", href: "/contact" },
      ],
    },
  },
  {
    key: "home.team",
    label: "Meet the team heading",
    group: "Home page",
    path: "/",
    description: "Heading for the Meet the team section. Photos, roles and backgrounds are managed under Team.",
    fields: [...heading, { name: "link", label: "Link", type: "list", itemLabel: "Link", fields: linkFields }],
    defaults: {
      eyebrow: "Meet the team",
      title: "The people behind every system we ship",
      intro: "Senior engineers, designers and strategists who lead each engagement from the first workshop to go-live.",
      link: [{ label: "Full leadership team", href: "/about/leadership" }],
    },
  },
  {
    key: "home.services",
    label: "Services section heading",
    group: "Home page",
    path: "/",
    description: "Heading for the services grid. The services themselves are managed under Services.",
    fields: heading,
    defaults: {
      eyebrow: "What we do",
      title: "Six ways we plug into your organisation",
      intro: "Most of our work takes one of these shapes. Pick the one that matches what your team needs, or talk to us if you are not sure yet.",
    },
  },
  {
    key: "home.work",
    label: "Featured work heading",
    group: "Home page",
    path: "/",
    description: "Heading for the featured case studies.",
    fields: heading,
    defaults: {
      eyebrow: "Selected work",
      title: "Systems that carry real weight",
      intro: "A few of the platforms we have designed, built and continue to operate with our clients.",
    },
  },
  {
    key: "home.process",
    label: "Process teaser",
    group: "Home page",
    path: "/",
    description: "Short preview of the delivery method. Steps are edited on the Process page block.",
    fields: [...heading, { name: "link", label: "Link", type: "list", itemLabel: "Link", fields: linkFields }],
    defaults: {
      eyebrow: "How we work",
      title: "A human-centred method with engineering rigour",
      intro: "Rooted in design thinking and disciplined agile delivery, our six-step lifecycle moves you from discovery to a stable production system.",
      link: [{ label: "See the full process", href: "/about/process" }],
    },
  },
  {
    key: "home.testimonials",
    label: "Testimonials",
    group: "Home page",
    path: "/",
    description: "Quotes from clients and partners.",
    fields: [
      ...heading,
      {
        name: "items", label: "Testimonials", type: "list", itemLabel: "Testimonial", wide: true,
        fields: [
          { name: "quote", label: "Quote", type: "textarea" },
          { name: "name", label: "Name", type: "text" },
          { name: "role", label: "Role and organisation", type: "text" },
        ],
      },
    ],
    defaults: {
      eyebrow: "Client voices",
      title: "Trusted when it matters",
      intro: "",
      items: [
        { quote: "HimiloX treated our core banking integration as if it were their own balance sheet. The cut-over happened on a Saturday morning and our branches opened on Monday without a single incident.", name: "Head of Digital Channels", role: "Commercial bank (sample testimonial)" },
        { quote: "They spent the first two weeks on our factory floor before writing any code. The ERP we have now matches how we actually work.", name: "Chief Operating Officer", role: "Manufacturing group (sample testimonial)" },
        { quote: "Clear plans, honest risk reports and a team that answers the phone. That is rarer than it should be.", name: "Programme Director", role: "Development partner (sample testimonial)" },
      ],
    },
  },
  {
    key: "home.insights",
    label: "News & resources heading",
    group: "Home page",
    path: "/",
    description: "Heading above the latest articles and resources.",
    fields: heading,
    defaults: {
      eyebrow: "Insights",
      title: "News, notes from the build and resources",
      intro: "Ideas on engineering, AI and digital transformation in the Horn of Africa.",
    },
  },
  {
    key: "home.cta",
    label: "Closing call to action",
    group: "Home page",
    path: "/",
    description: "The engagement band above the footer, shown on most pages.",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, wide: true },
      { name: "text", label: "Text", type: "textarea", wide: true },
      { name: "primary", label: "Primary button", type: "list", itemLabel: "Button", fields: linkFields },
      { name: "secondary", label: "Secondary button", type: "list", itemLabel: "Button", fields: linkFields },
    ],
    defaults: {
      title: "Let's build something monumental together",
      text: "Speak with our lead architects about feasibility, timelines and delivery. The first conversation is free, and you will leave it with a clearer plan.",
      primary: [{ label: "Start a project", href: "/start-a-project" }],
      secondary: [{ label: "Contact us", href: "/contact" }],
    },
  },

  // ───────────────────────── About ─────────────────────────
  {
    key: "about.page",
    label: "About: who we are",
    group: "About",
    path: "/about",
    description: "Story, mission, vision, values and milestones.",
    fields: [
      ...heading,
      { name: "story", label: "Our story", type: "markdown", wide: true },
      { name: "mission", label: "Mission", type: "textarea" },
      { name: "vision", label: "Vision", type: "textarea" },
      { name: "values", label: "Values", type: "list", itemLabel: "Value", wide: true, fields: [{ name: "icon", label: "Icon", type: "icon" }, { name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" }] },
      { name: "milestones", label: "Milestones", type: "list", itemLabel: "Milestone", wide: true, fields: [{ name: "year", label: "Year", type: "text" }, { name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" }] },
    ],
    defaults: {
      eyebrow: "About HimiloX",
      title: "Vision, ambition and the engineering to back them",
      intro: "We are an Ethiopian technology company building the dependable digital infrastructure that ambitious institutions need.",
      story: "HimiloX was founded by engineers and executives who had spent their careers building critical systems for banks, telecom operators and governments across Africa, Europe and North America. They kept seeing the same pattern: important institutions in our region were being sold software that was designed elsewhere, for someone else, and supported from a distance.\n\nWe started HimiloX to change that. We bring world-class engineering practice to Addis Ababa and pair it with a deep understanding of local regulation, infrastructure and ways of working. Our teams sit with your people, design around your realities and stay accountable long after go-live.",
      mission: "To engineer secure, scalable and human-centred technology that helps institutions in Ethiopia and beyond serve people better.",
      vision: "A Horn of Africa where every critical public and private service runs on software that is built locally, trusted globally and owned by the people who use it.",
      values: [
        { icon: "Shield", title: "Protect what matters", text: "Security, privacy and resilience are designed in from the first diagram, not added at the end." },
        { icon: "Target", title: "Own the outcome", text: "We measure success by what changes for your users, not by tickets closed." },
        { icon: "Compass", title: "Think long-term", text: "We build systems your team can understand, extend and run for years." },
        { icon: "Handshake", title: "Earn trust daily", text: "Plain language, honest estimates and no surprises. If something is at risk, you hear it from us first." },
      ],
      milestones: [
        { year: "2016", title: "The founding team comes together", text: "Our founders begin collaborating on core banking and telecom platforms across the region." },
        { year: "2021", title: "HimiloX is incorporated", text: "HimiloX Technologies PLC is registered in Addis Ababa with a focus on enterprise software." },
        { year: "2023", title: "AI practice launches", text: "We open a dedicated applied AI team for document intelligence, forecasting and Amharic language tooling." },
        { year: "2026", title: "140+ deployments", text: "Our platforms now serve public agencies, financial institutions and manufacturers across East Africa." },
      ],
    },
  },
  {
    key: "about.leadership",
    label: "Leadership page heading",
    group: "About",
    path: "/about/leadership",
    description: "Heading for the leadership page. People are managed under Team.",
    fields: [...heading, { name: "teamTitle", label: "Second group title", type: "text" }, { name: "teamIntro", label: "Second group introduction", type: "textarea" }],
    defaults: {
      eyebrow: "Leadership",
      title: "Meet our executive and engineering leaders",
      intro: "Seasoned architects and technology pioneers guiding HimiloX toward transformative frontiers.",
      teamTitle: "Practice leads",
      teamIntro: "The senior engineers and designers who run our delivery practices day to day.",
    },
  },
  {
    key: "about.why",
    label: "Why HimiloX page",
    group: "About",
    path: "/about/why-himilox",
    description: "The comparison and commitments on the Why HimiloX page. The four reasons come from the Home › Why HimiloX block.",
    fields: [
      ...heading,
      { name: "commitments", label: "Our commitments", type: "list", itemLabel: "Commitment", wide: true, fields: [{ name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" }] },
      { name: "compare", label: "Comparison rows", type: "list", itemLabel: "Row", wide: true, fields: [{ name: "topic", label: "Topic", type: "text" }, { name: "typical", label: "Typical vendor", type: "text" }, { name: "himilox", label: "HimiloX", type: "text" }] },
    ],
    defaults: {
      eyebrow: "Why HimiloX",
      title: "A partner, not a vendor",
      intro: "Institutions choose us because we combine senior engineering judgement with the accountability of a team that is here, in the same city, for the long run.",
      commitments: [
        { title: "You own everything", text: "Source code, infrastructure accounts, documentation and designs belong to you from day one." },
        { title: "Senior people, start to finish", text: "The architects you meet in the first workshop are the ones who stay on your project." },
        { title: "Security by default", text: "Threat modelling, code scanning, role-based access and audit trails are standard in every build." },
        { title: "Support after launch", text: "Every engagement includes a stabilisation period, and most clients keep us on for managed operations." },
      ],
      compare: [
        { topic: "Who leads delivery", typical: "Account managers and junior teams", himilox: "Principal architects, every time" },
        { topic: "Code ownership", typical: "Licensed, often locked in", himilox: "Fully yours, with documentation" },
        { topic: "Progress visibility", typical: "Monthly status reports", himilox: "Weekly demos and live dashboards" },
        { topic: "Local context", typical: "Remote, generic templates", himilox: "On-site, built for local regulation" },
      ],
    },
  },
  {
    key: "about.process",
    label: "Process page",
    group: "About",
    path: "/about/process",
    description: "The six delivery steps and engagement models.",
    fields: [
      ...heading,
      { name: "steps", label: "Steps", type: "list", itemLabel: "Step", wide: true, fields: [{ name: "icon", label: "Icon", type: "icon" }, { name: "title", label: "Title", type: "text" }, { name: "sub", label: "Subtitle", type: "text" }, { name: "text", label: "Description", type: "textarea" }, { name: "outputs", label: "What you receive (one per line)", type: "tags" }] },
      { name: "modelsTitle", label: "Engagement models title", type: "text" },
      { name: "models", label: "Engagement models", type: "list", itemLabel: "Model", wide: true, fields: [{ name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" }, { name: "bestFor", label: "Best for", type: "text" }] },
    ],
    defaults: {
      eyebrow: "How we solve problems",
      title: "A systematic, human-centred engineering method",
      intro: "Rooted in design thinking and rigorous agile delivery, our six-step lifecycle accelerates discovery toward production readiness.",
      steps: [
        { icon: "Heart", title: "Empathise", sub: "Understand people and their situation", text: "Stakeholder immersion, user interviews, workflow observation and friction mapping.", outputs: ["Stakeholder map", "User research findings"] },
        { icon: "Target", title: "Define", sub: "Turn findings into a clear problem", text: "Pain points distilled into problem statements, success measures and feasibility baselines.", outputs: ["Problem statement", "KPIs and success criteria"] },
        { icon: "Lightbulb", title: "Ideate", sub: "Generate and test ideas", text: "Design sprints, architecture spikes and journey exploration against strict benchmarks.", outputs: ["Solution options", "Target architecture"] },
        { icon: "PenTool", title: "Prototype", sub: "Experience the solution early", text: "Interactive wireframes, clickable prototypes and proof-of-concept sandboxes.", outputs: ["Clickable prototype", "Validated backlog"] },
        { icon: "GitBranch", title: "Build & test", sub: "Disciplined, automated delivery", text: "Milestone-driven development with automated tests, code reviews and security scanning.", outputs: ["Working releases every sprint", "Test and security reports"] },
        { icon: "Rocket", title: "Go live", sub: "Calm cut-over and continued care", text: "Production deployment, monitoring, team training and post-launch support.", outputs: ["Runbooks and training", "Monitoring and SLAs"] },
      ],
      modelsTitle: "Ways to engage",
      models: [
        { title: "Fixed-scope project", text: "A defined outcome, budget and timeline, delivered in milestones you approve.", bestFor: "Well-understood systems and replacements" },
        { title: "Dedicated product team", text: "A cross-functional HimiloX squad working as an extension of your organisation.", bestFor: "Evolving products and long programmes" },
        { title: "Advisory & audits", text: "Architecture reviews, security assessments and technology strategy from our principals.", bestFor: "Decisions, procurement and rescues" },
      ],
    },
  },

  // ───────────────────────── Listing pages ─────────────────────────
  {
    key: "services.index",
    label: "Services overview page",
    group: "Services",
    path: "/services",
    description: "Heading and FAQs for the services overview. Individual services are managed under Services.",
    fields: [...heading, { name: "faq", label: "Frequently asked questions", type: "list", itemLabel: "Question", wide: true, fields: [{ name: "q", label: "Question", type: "text" }, { name: "a", label: "Answer", type: "textarea" }] }],
    defaults: {
      eyebrow: "Services",
      title: "End-to-end engineering for ambitious institutions",
      intro: "From the first strategy workshop to 24/7 operations, we cover the full lifecycle of critical software.",
      faq: [
        { q: "Do you work with organisations outside Ethiopia?", a: "Yes. We are based in Addis Ababa and work with clients across East Africa, the Gulf and Europe, on-site or remotely." },
        { q: "Who owns the software you build?", a: "You do. All source code, designs and documentation are transferred to you, and we avoid proprietary lock-in." },
        { q: "How long does a typical project take?", a: "Discovery usually takes two to four weeks. A first production release typically follows within three to six months, depending on scope." },
        { q: "Can you take over an existing system?", a: "Yes. We start with a technical audit, stabilise what is there and then plan improvements or a phased modernisation." },
      ],
    },
  },
  {
    key: "work.index",
    label: "Work page heading",
    group: "Work",
    path: "/work",
    description: "Heading for the case studies page.",
    fields: heading,
    defaults: { eyebrow: "Our work", title: "Case studies", intro: "How we have helped institutions modernise, automate and grow. Client names are withheld where agreements require it." },
  },
  {
    key: "insights.index",
    label: "Insights page heading",
    group: "Insights",
    path: "/insights",
    description: "Heading for the news and articles page.",
    fields: heading,
    defaults: { eyebrow: "Insights", title: "News and notes from the build", intro: "Company announcements and practical thinking on engineering, AI and digital transformation." },
  },
  {
    key: "resources.index",
    label: "Resources page heading",
    group: "Insights",
    path: "/resources",
    description: "Heading for the downloads page.",
    fields: heading,
    defaults: { eyebrow: "Resources", title: "Guides, papers and company documents", intro: "Download our company profile and practical guides written by our engineering leads." },
  },
  {
    key: "careers.index",
    label: "Careers page",
    group: "Careers",
    path: "/careers",
    description: "Heading, culture text and benefits for the careers page. Openings are managed under Careers.",
    fields: [
      ...heading,
      { name: "culture", label: "Culture text", type: "markdown", wide: true },
      { name: "perks", label: "Benefits", type: "list", itemLabel: "Benefit", wide: true, fields: [{ name: "icon", label: "Icon", type: "icon" }, { name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" }] },
      { name: "noOpenings", label: "Text when no roles are open", type: "textarea", wide: true },
    ],
    defaults: {
      eyebrow: "Careers",
      title: "Build the systems your country runs on",
      intro: "Join a team of engineers, designers and strategists who care about craft and about impact close to home.",
      culture: "We hire people who like hard problems and want to see their work used by millions. You will work alongside principal engineers, ship to production early, and be trusted with real responsibility.\n\nWe invest in growth through mentoring, conference budgets and certification support, and we keep teams small enough that everyone's work is visible.",
      perks: [
        { icon: "GraduationCap", title: "Learning budget", text: "Annual budget for courses, certifications and conferences." },
        { icon: "HeartPulse", title: "Health cover", text: "Medical cover for you and your immediate family." },
        { icon: "Clock", title: "Flexible hours", text: "Core collaboration hours with flexibility around them." },
        { icon: "Cpu", title: "Great equipment", text: "Modern laptops and the tools you need to do your best work." },
      ],
      noOpenings: "There are no open roles right now. We are always happy to hear from exceptional people, so send us a general application.",
    },
  },
  {
    key: "contact.page",
    label: "Contact page",
    group: "Contact",
    path: "/contact",
    description: "Heading and form messages for the contact page. Contact details come from Organisation & contact details.",
    fields: [...heading, { name: "formTitle", label: "Form title", type: "text" }, { name: "success", label: "Success message", type: "textarea", wide: true }],
    defaults: {
      eyebrow: "Contact us",
      title: "Talk to the people who will build it",
      intro: "Questions, partnerships or press: send us a message and the right person will reply within one business day.",
      formTitle: "Send us a message",
      success: "Thank you. Your message has been received and a member of our team will reply within one business day.",
    },
  },
  {
    key: "start.page",
    label: "Start a project page",
    group: "Contact",
    path: "/start-a-project",
    description: "Service request form copy, budget and timeline options.",
    fields: [
      ...heading,
      { name: "steps", label: "What happens next", type: "list", itemLabel: "Step", wide: true, fields: [{ name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" }] },
      { name: "budgets", label: "Budget options (one per line)", type: "tags" },
      { name: "timelines", label: "Timeline options (one per line)", type: "tags" },
      { name: "success", label: "Success message", type: "textarea", wide: true },
    ],
    defaults: {
      eyebrow: "Start a project",
      title: "Request a discovery session",
      intro: "Tell us what you are trying to achieve. A senior technical partner will review your brief and come back with questions, options and next steps.",
      steps: [
        { title: "We review your brief", text: "A principal architect reads your request and checks fit, urgency and constraints." },
        { title: "Discovery call", text: "A 45-minute conversation to understand goals, users and the current landscape." },
        { title: "Proposal", text: "You receive a written approach, team, timeline and budget range within a week." },
      ],
      budgets: ["Under $25,000", "$25,000 to $75,000", "$75,000 to $200,000", "Over $200,000", "Not sure yet"],
      timelines: ["As soon as possible", "Within 3 months", "3 to 6 months", "6 months or more", "Flexible"],
      success: "Thank you. Your project brief has been received. A senior technical partner will contact you within one business day.",
    },
  },

  // ───────────────────────── Legal ─────────────────────────
  {
    key: "legal.privacy",
    label: "Privacy policy",
    group: "Legal",
    path: "/legal/privacy",
    description: "Privacy policy page.",
    fields: [{ name: "title", label: "Title", type: "text", required: true }, { name: "updated", label: "Last updated", type: "text" }, { name: "body", label: "Body", type: "markdown", wide: true }],
    defaults: {
      title: "Privacy policy",
      updated: "December 2026",
      body: "This policy explains how HimiloX Technologies PLC (\"HimiloX\", \"we\") collects and uses personal information through this website.\n\n## What we collect\n\nWhen you submit a contact, project or career form we collect the details you provide, such as your name, email address, phone number, organisation and message. We also record basic technical information needed to protect the site from abuse.\n\n## How we use it\n\nWe use your information only to respond to your request, to manage a resulting business relationship, and to keep the website secure. We do not sell personal information.\n\n## How long we keep it\n\nInquiries are retained for up to 24 months unless they lead to a contract, in which case they are kept for the duration required by law.\n\n## Your rights\n\nYou may ask us to access, correct or delete your personal information at any time by writing to hello@himilox.com.\n\n*This is sample text. Please have it reviewed by your legal adviser before publishing.*",
    },
  },
  {
    key: "legal.terms",
    label: "Terms of use",
    group: "Legal",
    path: "/legal/terms",
    description: "Terms of use page.",
    fields: [{ name: "title", label: "Title", type: "text", required: true }, { name: "updated", label: "Last updated", type: "text" }, { name: "body", label: "Body", type: "markdown", wide: true }],
    defaults: {
      title: "Terms of use",
      updated: "December 2026",
      body: "By using this website you agree to these terms.\n\n## Content\n\nThe content on this website is provided for general information. It does not form an offer or contract. Case studies may be anonymised or simplified.\n\n## Intellectual property\n\nThe HimiloX name, logo, emblem and website content are the property of HimiloX Technologies PLC and may not be reused without written permission.\n\n## Liability\n\nWe take care to keep information accurate but accept no liability for decisions made solely on the basis of this website.\n\n## Governing law\n\nThese terms are governed by the laws of the Federal Democratic Republic of Ethiopia.\n\n*This is sample text. Please have it reviewed by your legal adviser before publishing.*",
    },
  },
  {
    key: "legal.security",
    label: "Security",
    group: "Legal",
    path: "/legal/security",
    description: "Security and responsible disclosure page.",
    fields: [{ name: "title", label: "Title", type: "text", required: true }, { name: "updated", label: "Last updated", type: "text" }, { name: "body", label: "Body", type: "markdown", wide: true }],
    defaults: {
      title: "Security & responsible disclosure",
      updated: "December 2026",
      body: "Security is central to the systems we build for our clients and to how we run our own company.\n\n## Our practices\n\n- Encryption in transit and at rest for client data\n- Role-based access control and audit logging\n- Automated dependency and code scanning in every pipeline\n- Regular penetration testing of production systems\n\n## Reporting a vulnerability\n\nIf you believe you have found a security issue in a HimiloX system, please email security@himilox.com with a description and steps to reproduce. Please do not publicly disclose the issue until we have had a reasonable time to fix it. We will acknowledge your report within two business days.",
    },
  },
];

export const BLOCK_MAP: Record<string, BlockDef> = Object.fromEntries(BLOCKS.map((b) => [b.key, b]));
