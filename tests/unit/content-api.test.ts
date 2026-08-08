import { afterEach, describe, expect, it, vi } from "vitest";
import { getContentPage, getDoctor, getService, getServices } from "@/lib/api/content";
import { WordPressPayloadError } from "@/lib/wordpress/client";

const service = {
  id: 9,
  slug: "rhinoplasty-2",
  title: "Rhinoplasty",
  content: "<p>Test content from WordPress</p>",
  excerpt: "Test content from WordPress",
  featuredImage: null,
  summary: "",
  resultTime: "",
  angle: "",
  consentStatus: "",
  reviewer: "",
  lastReviewed: "",
};

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("WordPress content contract", () => {
  it("always maps the WordPress service payload even if CONTENT_SOURCE is incorrectly set to mock", async () => {
    vi.stubEnv("CONTENT_SOURCE", "mock"); vi.stubEnv("WORDPRESS_API_URL", "https://cms.drmahdavi-ent.com");
    const fetchMock=vi.fn().mockResolvedValue(new Response(JSON.stringify([service]), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const items = await getServices("en");
    expect(items[0]).toMatchObject({ slug: "rhinoplasty-2", title: "Rhinoplasty", short: "Test content from WordPress", overview: "Test content from WordPress" });
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("returns undefined for a missing service detail instead of producing an internal error", async () => {
    vi.stubEnv("WORDPRESS_API_URL", "https://cms.drmahdavi-ent.com");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 404 })));
    await expect(getService("en", "missing")).resolves.toBeUndefined();
  });

  it("treats an empty 200 response as null for optional WordPress resources", async () => {
    vi.stubEnv("WORDPRESS_API_URL", "https://cms.drmahdavi-ent.com");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 200 })));
    await expect(getDoctor("en")).resolves.toBeNull();
    await expect(getContentPage("en", "home")).resolves.toBeNull();
  });

  it("reports malformed JSON as a WordPress payload error instead of leaking JSON.parse errors", async () => {
    vi.stubEnv("WORDPRESS_API_URL", "https://cms.drmahdavi-ent.com");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{", { status: 200 })));
    await expect(getServices("en")).rejects.toBeInstanceOf(WordPressPayloadError);
  });
});
