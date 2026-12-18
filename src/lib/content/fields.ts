/**
 * Field definitions drive every CMS form. The same definitions are used to
 * render the admin editor and to validate/coerce what gets saved.
 */
export type ScalarFieldType =
  | "text"
  | "textarea"
  | "markdown"
  | "url"
  | "image"
  | "file"
  | "icon"
  | "number"
  | "boolean"
  | "date"
  | "tags"
  | "slug";

export type Field =
  | { name: string; label: string; type: ScalarFieldType; help?: string; required?: boolean; placeholder?: string; wide?: boolean }
  | { name: string; label: string; type: "select"; options: string[]; help?: string; required?: boolean; wide?: boolean }
  | { name: string; label: string; type: "list"; fields: Field[]; itemLabel?: string; help?: string; wide?: boolean };

type Data = Record<string, unknown>;

function coerceOne(f: Field, v: unknown): unknown {
  switch (f.type) {
    case "number": {
      if (v === "" || v === null || v === undefined) return null;
      const n = Number(v);
      return Number.isFinite(n) ? n : null;
    }
    case "boolean":
      return v === true || v === "true" || v === "on";
    case "date": {
      if (!v) return null;
      const d = new Date(String(v));
      return Number.isNaN(d.getTime()) ? null : d.toISOString();
    }
    case "tags":
      if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean).slice(0, 60);
      return String(v ?? "")
        .split(/\n|,/)
        .map((x) => x.trim())
        .filter(Boolean)
        .slice(0, 60);
    case "list":
      if (!Array.isArray(v)) return [];
      return v.slice(0, 100).map((item) => coerce(f.fields, (item ?? {}) as Data));
    case "select": {
      const s = String(v ?? "");
      return f.options.includes(s) ? s : f.options[0];
    }
    case "url":
    case "image":
    case "file": {
      const s = String(v ?? "").trim();
      if (!s) return "";
      if (s.startsWith("/") || s.startsWith("#") || /^(https?:|mailto:|tel:)/i.test(s)) return s.slice(0, 2000);
      return "";
    }
    default:
      return String(v ?? "").slice(0, 50000);
  }
}

/** Coerce untrusted form data into the shape described by `fields`. Unknown keys are dropped. */
export function coerce(fields: Field[], input: Data): Data {
  const out: Data = {};
  for (const f of fields) out[f.name] = coerceOne(f, input?.[f.name]);
  return out;
}

/** Returns a list of human-readable validation errors (empty = valid). */
export function validate(fields: Field[], data: Data): string[] {
  const errors: string[] = [];
  for (const f of fields) {
    if ("required" in f && f.required) {
      const v = data[f.name];
      if (v === null || v === undefined || (typeof v === "string" && !v.trim())) errors.push(`${f.label} is required.`);
    }
    if (f.type === "slug") {
      const v = String(data[f.name] ?? "");
      if (v && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)) errors.push(`${f.label} may only contain lowercase letters, numbers and dashes.`);
    }
  }
  return errors;
}
