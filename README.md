# HimiloX Technologies PLC: website and CMS

A complete institutional website with a built-in content management system.

- **Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion
- **Backend:** Next.js server actions and route handlers, Prisma ORM, MySQL
- **CMS:** custom admin at `/admin` with secure sign-in, roles, page content, collections, media library, inquiry inbox, CSV export and an activity log
- **Hosting:** built for Vercel (any Node 20+ host also works)

---

> **Hosting note:** this copy is configured for MySQL and for Plesk/Linux hosting. Build with `npm run build` (uses Webpack), then `npm run db:deploy` and `npm run db:seed`. See DEPLOY-PLESK.md.

## 1. Sitemap

The original single-page concept (Our works, Why Himilo, Leadership, Process, Blog, Contact) has been reorganised into a multi-page structure. Nothing from the concept was removed: each section now has its own page with room to grow.

```
/                         Home
├── /about                About › Who we are (story, mission, vision, values, milestones)
│   ├── /about/leadership     Leadership and practice leads
│   ├── /about/why-himilox    Why HimiloX (reasons, comparison, commitments)
│   └── /about/process        How we work (6 steps + engagement models)
├── /services             Services overview + FAQ
│   └── /services/[slug]      6 service pages (AI, Custom Software, Mobile, Web, ERP, Digital Transformation)
├── /work                 Case studies
│   └── /work/[slug]
├── /insights             News & articles (filter by category)
│   ├── /insights/[slug]
│   └── /resources            Downloads (company profile, guides, papers)
├── /careers              Culture, benefits, open roles, general application
│   └── /careers/[slug]       Job detail + application form
├── /contact              Contact details + message form
├── /start-a-project      Service request (project brief) form
└── /legal/privacy · /legal/terms · /legal/security
```

**Navigation (Dec 2026 restyle):** the logo stays at the exact horizontal centre of the menu. A dark utility bar carries the email, phone, Resources and the "Start a project" button. Below it floats a glass pill menu built as a three-column grid with equal side columns: Home, About ▾, Services ▾, Work on the left, the logo in the middle, and Insights ▾, Careers, Contact on the right. Each ▾ item opens a full-width mega menu with an introduction panel, link columns with hexagon icons, and a feature card with an image. In the CMS (Page content › Navigation menus) every dropdown link can now have a **column heading** and an **icon**, and each menu item has optional **mega menu introduction** and **feature card title/text/image/link** fields. On mobile the logo stays centred in a white bar, with a full-screen menu drawer.

**Home page (Dec 2026 restyle):** hero with a 3D honeycomb of brand illustrations, four numbered quick-action cards (CMS block "Quick actions"), introduction with a hexagon image cluster, a horizontally scrolling services rail with step counter and tabs, Why HimiloX timeline, featured work with key figures, process timeline, **Meet the team** (portrait photo, role and background for each person, from the Team collection; heading in CMS block "Meet the team heading"), testimonials, newsroom and resources, and a contact band. Brand illustrations from the services content pack live in `public/images/services/` and are used wherever a service has no uploaded image.

If you have a different official sitemap, the menus, page copy and collections can be adjusted in the CMS; new page types need a small code change.

## 2. Brand and motion

- Colours come from the official emblem: obsidian ink `#0E0F0C`, ivory `#F7F4EC` and spear-blade gold `#D3A02A`.
- The shield and spears were redrawn as vectors from the official logo with the same proportions (`src/components/site/Emblem.tsx`). The original PNG is kept at `public/brand/himilox-logo-official.png`. You can upload a logo image in the CMS to replace the vector lockup.
- **Hero animation** (`HeroEmblem.tsx`): the shield, each spear and the centre boss are separate 3D layers. The shield sways with perspective and a pointer-following highlight; each spear drifts on its own timing and sits closer to the viewer, so it moves with more parallax. Clicking the emblem makes the spears salute. Everything is disabled when the visitor prefers reduced motion.

## 3. Run locally

Requirements: Node.js 20.9+ and MySQL 8 / MariaDB 10.5+.

```bash
cp .env.example .env          # then fill in DATABASE_URL, DIRECT_URL, AUTH_SECRET, SEED_ADMIN_*
npm install
npx prisma migrate deploy     # creates the tables
npm run db:seed               # sample content + first administrator
npm run dev                   # http://localhost:3000  ·  CMS: http://localhost:3000/admin
```

Generate a secret with `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`.

## 4. Deploy to Vercel

1. Push this folder to a GitHub repository and import it in Vercel.
2. **Database:** in Vercel › Storage, add a Neon Postgres database (or use any Postgres). Set:
   - `DATABASE_URL`: the pooled connection string
   - `DIRECT_URL`: the direct (non-pooled) connection string
3. **Media:** in Vercel › Storage, create a Blob store. Vercel adds `BLOB_READ_WRITE_TOKEN` automatically. Uploads go there (Vercel's filesystem is read-only).
4. Add the other environment variables from `.env.example`: `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL` and, optionally, `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` for e-mail alerts on new inquiries.
5. Deploy. The `vercel-build` script runs `prisma migrate deploy` before building, so tables are created automatically.
6. Seed once from your computer against the production database:
   ```bash
   DATABASE_URL="<prod pooled url>" DIRECT_URL="<prod direct url>" SEED_ADMIN_EMAIL="you@himilox.com" SEED_ADMIN_PASSWORD="<strong password>" npm run db:seed
   ```
   Or create just an administrator: `npm run admin:create -- you@himilox.com "Your Name" ADMIN`.

## 5. Using the CMS

Sign in at `/admin`. Everything saves and publishes immediately.

| Area | What it manages |
|---|---|
| Dashboard | New/in-progress inquiry counts, latest inquiries, quick actions |
| Inquiries | Contact messages, service requests and job applications. Filter, search, set status (New, In progress, Resolved, Archived), add internal notes, reply by e-mail, export CSV |
| Page content | Every heading, paragraph, list and button on every page, plus organisation details, social links, SEO defaults and the navigation menus. "Restore defaults" brings back the original copy |
| Services, Case studies, News & articles, Resources, Team, Careers | Create, edit, reorder, publish/unpublish and delete records. Each has SEO fields where relevant |
| Media library | Upload images and documents (drag and drop), set alt text, copy URLs, delete |
| Users (administrators only) | Add editors/administrators, change roles, disable, reset passwords |
| Activity log (administrators only) | Who changed what, and when |

**Roles:** Editors can manage all content, media and inquiries. Administrators can also manage users, delete inquiries and see the activity log.

Content uses simple Markdown: `## Heading`, `**bold**`, `*italic*`, `- list item`, `[link](https://…)`. Each editor has a Preview button.

## 6. Security

- Passwords hashed with bcrypt (cost 12); minimum 12 characters with mixed case and a number.
- Sessions are signed JWTs (HS256) in an `HttpOnly`, `SameSite=Lax`, `Secure` (in production) cookie, valid for 8 hours. Each request re-checks the user in the database; changing a password, role or status signs that user out everywhere.
- Login throttling: after repeated failures per IP and per e-mail, sign-in is blocked for 15 minutes. Unknown e-mails take the same time to reject as wrong passwords.
- `/admin` is guarded by `src/proxy.ts` and again by every page and server action. Admin pages send `noindex`.
- Public forms: schema validation (zod), honeypot field, same-origin check, 5 submissions per IP per 10 minutes, IPs stored only as salted hashes.
- Uploads: type allow-list, content sniffing (magic bytes), 4 MB limit, SVG blocked, random file names.
- CMS links are restricted to `/…`, `https:`, `mailto:` and `tel:`; Markdown is rendered without raw HTML.
- Security headers (HSTS, nosniff, frame options, referrer and permissions policies). CSV export is protected against formula injection.

## 7. Project structure

```
prisma/                 schema.prisma, migrations, seed.ts (sample content)
scripts/create-admin.ts CLI to create or reset an administrator
src/proxy.ts            /admin route guard
src/app/(site)/         public pages
src/app/admin/          CMS (login, panel pages, server actions)
src/app/api/            inquiry submission, uploads, CSV export
src/components/site/    Header (centred logo), Footer, HeroEmblem, Emblem/Logo, cards, forms
src/components/admin/   generic field editor, media manager, inquiry editor, users
src/lib/content/        blocks.ts (editable page copy + defaults), collections.ts, fields.ts
src/lib/                auth, session, data access, storage, notifications, SEO
```

To add a new editable field to a page, add it to the block in `src/lib/content/blocks.ts` and use it in the page; the CMS form updates automatically.

## 8. Sample content

Team names, phone number, testimonials, case-study figures, job openings and legal text are **sample content** from the concept or written as placeholders. Replace them in the CMS before launch. Resources show "Request a copy" until you upload a file.
