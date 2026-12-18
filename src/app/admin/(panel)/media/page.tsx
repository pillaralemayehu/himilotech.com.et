import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/admin/PageHeader";
import { MediaManager } from "@/components/admin/MediaManager";

export default async function MediaPage() {
  const items = await prisma.media.findMany({ orderBy: { createdAt: "desc" }, take: 500 });
  return (
    <>
      <PageHeader title="Media library" description="Images and documents used across the website. JPG, PNG, WebP, GIF, AVIF, PDF, DOCX, PPTX and XLSX up to 4 MB." />
      <MediaManager items={items.map((m) => ({ id: m.id, url: m.url, filename: m.filename, mime: m.mime, size: m.size, alt: m.alt }))} />
    </>
  );
}
