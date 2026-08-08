import { z } from "zod";
import type { Locale } from "@/lib/site-content";

const wpEnvelope = z.object({ success: z.boolean().optional(), reference: z.string().optional() }).passthrough();
const endpoint = () => process.env.WORDPRESS_API_URL?.replace(/\/$/, "");

export class WordPressRequestError extends Error {
  constructor(public status: number, public path: string) {
    super(`WordPress request failed: ${status} ${path}`);
    this.name = "WordPressRequestError";
  }
}

export class WordPressPayloadError extends Error {
  constructor(public status: number, public path: string, public reason: string) {
    super(`Invalid WordPress response: ${status} ${path} (${reason})`);
    this.name = "WordPressPayloadError";
  }
}

export async function wordpressFetch<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit & { next?: { revalidate?: number } },
): Promise<T> {
  const base = endpoint();
  if (!base) throw new Error("WORDPRESS_API_URL is not configured");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetch(`${base}/wp-json/drmahdavi/v1${path}`, {
      ...init,
      signal: controller.signal,
      next: init?.method && init.method !== "GET" ? undefined : { revalidate: 300, ...init?.next },
    });
    if (!response.ok) throw new WordPressRequestError(response.status, path);
    const body = await response.text();

    // Some WordPress/WAF combinations return an empty 200 response when an
    // optional REST resource is missing. Nullable schemas may safely treat
    // that as null; collection/object endpoints still fail loudly.
    if (!body.trim()) {
      const emptyResult = schema.safeParse(null);
      if (emptyResult.success) return emptyResult.data;
      throw new WordPressPayloadError(response.status, path, "empty response body");
    }

    let payload: unknown;
    try {
      payload = JSON.parse(body);
    } catch {
      throw new WordPressPayloadError(response.status, path, "response is not valid JSON");
    }

    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      throw new WordPressPayloadError(response.status, path, "response does not match the API contract");
    }
    return parsed.data;
  } finally {
    clearTimeout(timeout);
  }
}

export async function sendWordPressConsultation(payload: unknown) {
  return wordpressFetch("/consultations", wpEnvelope, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function sendWordPressContact(payload: unknown) {
  return wordpressFetch("/messages", wpEnvelope, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function localizedPath(path: string, locale: Locale) {
  return `${path}${path.includes("?") ? "&" : "?"}lang=${locale}`;
}
