// @vitest-environment node
import { describe, it, expect, vi, afterEach } from "vitest";
import { POST } from "../src/app/api/contact/route";
const valid = {
  name: "Sample User",
  email: "sample@example.com",
  subject: "Enquiry",
  message: "Fictional test message only.",
};
const request = (body: unknown) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    body: JSON.stringify(body),
  });
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
const configure = () => {
  for (const key of [
    "RESEND_API_KEY",
    "CONTACT_EMAIL",
    "CONTACT_FROM_EMAIL",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
  ])
    vi.stubEnv(key, "test-only");
};
describe("delivery endpoint", () => {
  it("rejects invalid input and honeypots", async () => {
    expect((await POST(request({ ...valid, email: "bad" }))).status).toBe(400);
    expect((await POST(request({ ...valid, website: "bot" }))).status).toBe(
      400,
    );
  });
  it("reports unavailable without credentials", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await POST(request(valid))).status).toBe(503);
  });
  it("applies shared rate limits before email", async () => {
    configure();
    const fetcher = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ result: 6 })));
    vi.stubGlobal("fetch", fetcher);
    expect((await POST(request(valid))).status).toBe(429);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("delivers using validated reply-to with mocked provider", async () => {
    configure();
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ result: 1 })))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "mock" })));
    vi.stubGlobal("fetch", fetcher);
    expect((await POST(request(valid))).status).toBe(200);
    const mail = JSON.parse(fetcher.mock.calls[1][1].body);
    expect(mail.reply_to).toBe(valid.email);
    expect(mail.text).toContain(valid.message);
  });
  it("fails safely when provider fails", async () => {
    configure();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("secret failure")),
    );
    const result = await POST(request(valid));
    expect(result.status).toBe(503);
    expect(await result.text()).not.toContain("secret");
  });
});
