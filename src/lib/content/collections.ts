import type { Field } from "./fields";

/**
 * Collections are lists of records (services, posts, people…). The admin
 * list/edit screens and the save logic are generated from this config.
 */
export type CollectionDef = {
  key: string; // URL segment under /admin/collections/
  model: "service" | "teamMember" | "post" | "caseStudy" | "resource" | "job";
  label: string;
  singular: string;
  description: string;
  titleField: string;
  columns: { field: string; label: string }[];
  orderBy: Record<string, "asc" | "desc">[];
  fields: Field[];
  publicPath?: (r: Record<string, unknown>) => string;
};

export const COLLECTIONS: CollectionDef[] = [
  {
    key: "services",
    model: "service",
    label: "Services",
    singular: "Service",
    description: "The service lines shown on the home page, the services overview and each service page.",
    titleField: "title",
    columns: [{ field: "title", label: "Title" }, { field: "slug", label: "URL" }, { field: "order", label: "Order" }, { field: "published", label: "Published" }],
    orderBy: [{ order: "asc" }, { title: "asc" }],
    publicPath: (r) => `/services/${r.slug}`,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", required: true, help: "Used in the address, e.g. ai-solutions" },
      { name: "tagline", label: "Tagline", type: "text", required: true, wide: true },
      { name: "icon", label: "Icon", type: "icon" },
      { name: "order", label: "Display order", type: "number" },
      { name: "summary", label: "Summary (cards and SEO)", type: "textarea", required: true, wide: true },
      { name: "body", label: "Page body", type: "markdown", wide: true },
      { name: "capabilities", label: "Capabilities (one per line)", type: "tags", wide: true },
      { name: "technologies", label: "Technologies (one per line)", type: "tags" },
      { name: "outcomes", label: "Typical outcomes (one per line)", type: "tags" },
      { name: "image", label: "Feature image (optional)", type: "image", wide: true },
      { name: "seoTitle", label: "SEO title (optional)", type: "text", wide: true },
      { name: "seoDesc", label: "SEO description (optional)", type: "textarea", wide: true },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    key: "team",
    model: "teamMember",
    label: "Team",
    singular: "Team member",
    description: "Leadership and practice leads shown on the leadership page.",
    titleField: "name",
    columns: [{ field: "name", label: "Name" }, { field: "role", label: "Role" }, { field: "group", label: "Group" }, { field: "order", label: "Order" }, { field: "published", label: "Published" }],
    orderBy: [{ group: "asc" }, { order: "asc" }],
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      { name: "role", label: "Role / title", type: "text", required: true },
      { name: "group", label: "Group", type: "select", options: ["leadership", "practice"] },
      { name: "order", label: "Display order", type: "number" },
      { name: "bio", label: "Short biography", type: "textarea", required: true, wide: true },
      { name: "quote", label: "Quote (optional)", type: "textarea", wide: true },
      { name: "photo", label: "Portrait photo", type: "image", wide: true },
      { name: "linkedin", label: "LinkedIn URL", type: "url", wide: true },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    key: "posts",
    model: "post",
    label: "News & articles",
    singular: "Article",
    description: "Announcements, news and blog articles in Insights.",
    titleField: "title",
    columns: [{ field: "title", label: "Title" }, { field: "category", label: "Category" }, { field: "publishedAt", label: "Date" }, { field: "published", label: "Published" }],
    orderBy: [{ publishedAt: "desc" }],
    publicPath: (r) => `/insights/${r.slug}`,
    fields: [
      { name: "title", label: "Title", type: "text", required: true, wide: true },
      { name: "slug", label: "URL slug", type: "slug", required: true },
      { name: "category", label: "Category", type: "select", options: ["News", "Announcement", "Engineering", "AI", "ERP", "Mobile", "Insight"] },
      { name: "publishedAt", label: "Publish date", type: "date" },
      { name: "author", label: "Author", type: "text" },
      { name: "excerpt", label: "Excerpt", type: "textarea", required: true, wide: true },
      { name: "body", label: "Article body", type: "markdown", required: true, wide: true },
      { name: "cover", label: "Cover image", type: "image", wide: true },
      { name: "featured", label: "Feature on home page", type: "boolean" },
      { name: "seoTitle", label: "SEO title (optional)", type: "text", wide: true },
      { name: "seoDesc", label: "SEO description (optional)", type: "textarea", wide: true },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    key: "work",
    model: "caseStudy",
    label: "Case studies",
    singular: "Case study",
    description: "Projects shown on the Work page and featured on the home page.",
    titleField: "title",
    columns: [{ field: "title", label: "Title" }, { field: "sector", label: "Sector" }, { field: "year", label: "Year" }, { field: "featured", label: "Featured" }, { field: "published", label: "Published" }],
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    publicPath: (r) => `/work/${r.slug}`,
    fields: [
      { name: "title", label: "Title", type: "text", required: true, wide: true },
      { name: "slug", label: "URL slug", type: "slug", required: true },
      { name: "client", label: "Client (or anonymised description)", type: "text", required: true },
      { name: "sector", label: "Sector", type: "text", required: true },
      { name: "service", label: "Service line", type: "text", required: true },
      { name: "year", label: "Year", type: "number" },
      { name: "order", label: "Display order", type: "number" },
      { name: "summary", label: "Summary", type: "textarea", required: true, wide: true },
      { name: "challenge", label: "The challenge", type: "markdown", required: true, wide: true },
      { name: "solution", label: "Our solution", type: "markdown", required: true, wide: true },
      { name: "results", label: "Results (one per line, e.g. \"62% | faster onboarding\")", type: "tags", wide: true },
      { name: "stack", label: "Technology (one per line)", type: "tags" },
      { name: "cover", label: "Cover image", type: "image", wide: true },
      { name: "featured", label: "Feature on home page", type: "boolean" },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    key: "resources",
    model: "resource",
    label: "Resources",
    singular: "Resource",
    description: "Downloadable documents on the Resources page.",
    titleField: "title",
    columns: [{ field: "title", label: "Title" }, { field: "kind", label: "Type" }, { field: "fileUrl", label: "File" }, { field: "published", label: "Published" }],
    orderBy: [{ order: "asc" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, wide: true },
      { name: "kind", label: "Type", type: "select", options: ["Company profile", "Whitepaper", "Guide", "Brochure", "Report", "Policy"] },
      { name: "order", label: "Display order", type: "number" },
      { name: "description", label: "Description", type: "textarea", required: true, wide: true },
      { name: "fileUrl", label: "File (PDF or document)", type: "file", wide: true, help: "Leave empty to show a \"Request a copy\" button instead of a download." },
      { name: "cover", label: "Cover image (optional)", type: "image", wide: true },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    key: "careers",
    model: "job",
    label: "Careers",
    singular: "Job opening",
    description: "Open positions on the Careers page.",
    titleField: "title",
    columns: [{ field: "title", label: "Title" }, { field: "team", label: "Team" }, { field: "location", label: "Location" }, { field: "open", label: "Open" }],
    orderBy: [{ order: "asc" }],
    publicPath: (r) => `/careers/${r.slug}`,
    fields: [
      { name: "title", label: "Job title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", required: true },
      { name: "team", label: "Team", type: "text", required: true },
      { name: "location", label: "Location", type: "text", required: true },
      { name: "type", label: "Employment type", type: "select", options: ["Full-time", "Part-time", "Contract", "Internship"] },
      { name: "order", label: "Display order", type: "number" },
      { name: "summary", label: "Summary", type: "textarea", required: true, wide: true },
      { name: "body", label: "Role description", type: "markdown", required: true, wide: true },
      { name: "requirements", label: "Requirements (one per line)", type: "tags", wide: true },
      { name: "open", label: "Accepting applications", type: "boolean" },
    ],
  },
];

export const COLLECTION_MAP: Record<string, CollectionDef> = Object.fromEntries(COLLECTIONS.map((c) => [c.key, c]));
