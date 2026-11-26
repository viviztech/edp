import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";

const jar = vi.hoisted(() => ({ session: "session", csrf: "csrf" }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: (key: string) => ({ value: key === "edp_csrf" ? jar.csrf : jar.session }) }) }));
vi.mock("../../../lib/server-api", () => ({ cookieName: "edp_session", csrfName: "edp_csrf", settings: () => ({ api: "http://api", key: "private-key", origin: "http://localhost:3000" }) }));
const org = "11111111-1111-4111-8111-111111111111";
function request(body: object, origin = "http://localhost:3000") {
  return new NextRequest("http://localhost:3000/api/scheme-assistant", { method: "POST", body: JSON.stringify(body), headers: { origin, "content-type": "application/json", "x-csrf-token": "csrf" } });
}
afterEach(() => { jar.session = "session"; vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
describe("scheme assistant proxy", () => {
  it("requires same origin, session, consent and bounded input", async () => {
    const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
    expect((await POST(request({ description: "food", locale: "en", consent: true }, "https://evil.test"))).status).toBe(403);
    expect((await POST(request({ description: "food", locale: "en", consent: false }))).status).toBe(400);
    expect((await POST(request({ description: "x".repeat(2001), locale: "en", consent: true }))).status).toBe(400);
    jar.session = "";
    expect((await POST(request({ description: "food", locale: "en", consent: true }))).status).toBe(401);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("forwards to the configured organization using the protected session", async () => {
    vi.stubEnv("PUBLIC_ORGANIZATION_ID", org);
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ fields: { state: "Tamil Nadu" } }), { status: 200 }));
    vi.stubGlobal("fetch", fetch);
    const response = await POST(request({ description: "food", locale: "en", consent: true }));
    expect(response.status).toBe(200); expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(fetch.mock.calls[0][0]).toBe(`http://api/api/v1/knowledge/organizations/${org}/scheme-assistant`);
    expect(fetch.mock.calls[0][1].headers["X-Browser-Session"]).toBe("session");
  });
});
