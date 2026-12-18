import "server-only";
import { randomBytes } from "crypto";
import path from "path";
import { mkdir, writeFile, unlink } from "fs/promises";

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // Vercel serverless request limit is 4.5 MB

export const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
};

/** Checks the first bytes so a renamed executable can't pass as an image/PDF. */
function sniff(buf: Buffer, mime: string) {
  const b = buf.subarray(0, 12);
  const hex = b.toString("hex");
  if (mime === "image/jpeg") return hex.startsWith("ffd8ff");
  if (mime === "image/png") return hex.startsWith("89504e47");
  if (mime === "image/gif") return b.toString("ascii", 0, 3) === "GIF";
  if (mime === "image/webp") return b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP";
  if (mime === "image/avif") return b.toString("ascii", 4, 8) === "ftyp";
  if (mime === "application/pdf") return b.toString("ascii", 0, 4) === "%PDF";
  return hex.startsWith("504b0304"); // Office Open XML = zip
}

export async function storeUpload(file: File): Promise<{ url: string; filename: string; mime: string; size: number }> {
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) throw new Error("This file type is not allowed. Use JPG, PNG, WebP, GIF, AVIF, PDF, DOCX, PPTX or XLSX.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("File is larger than 4 MB.");
  const buf = Buffer.from(await file.arrayBuffer());
  if (!sniff(buf, file.type)) throw new Error("File contents do not match its type.");

  const base = path.parse(file.name).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "file";
  const name = `${base}-${randomBytes(4).toString("hex")}.${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`media/${name}`, buf, { access: "public", contentType: file.type });
    return { url: blob.url, filename: file.name, mime: file.type, size: file.size };
  }
  if (process.env.VERCEL) throw new Error("Uploads need a Vercel Blob store. Connect a Blob store to your Vercel project.");

  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), buf);
  return { url: `/uploads/${name}`, filename: file.name, mime: file.type, size: file.size };
}

export async function deleteStored(url: string) {
  try {
    if (url.includes(".blob.vercel-storage.com") && (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)) {
      const { del } = await import("@vercel/blob");
      await del(url);
    } else if (url.startsWith("/uploads/")) {
      await unlink(path.join(process.cwd(), "public", "uploads", path.basename(url)));
    }
  } catch {
    /* already gone */
  }
}
