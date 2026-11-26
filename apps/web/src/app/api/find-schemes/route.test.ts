import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";
vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => ({ value: "csrf" }) }) }));
vi.mock("../../../lib/server-api", () => ({ csrfName: "edp_csrf", settings: () => ({ api: "http://api", key: "private-key", origin: "http://localhost:3000" }) }));
const org = "11111111-1111-4111-8111-111111111111";
function request(body: object, origin = "http://localhost:3000", query = "") {
  return new NextRequest("http://localhost:3000/api/find-schemes" + query, { method: "POST", body: JSON.stringify(body), headers: { origin, "content-type": "application/json", "x-csrf-token": "csrf", "x-browser-session": "attacker" } });
}
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
describe("scheme finder proxy", () => {
  it("rejects cross-origin, unknown fields and invalid input", async () => {
    const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
    expect((await POST(request({ locale: "en" }, "https://evil.test"))).status).toBe(403);
    expect((await POST(request({ locale: "en", organization: org }))).status).toBe(400);
    expect((await POST(request({ locale: "en", age: -1 }))).status).toBe(400);
    expect((await POST(request({ locale: "en" }, undefined, "?org=evil"))).status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("uses the configured organization without forwarding browser credentials", async () => {
    vi.stubEnv("PUBLIC_ORGANIZATION_ID", org);
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ items: [], truncated: false }), { status: 200 })); vi.stubGlobal("fetch", fetch);
    const response = await POST(request({ locale: "ta", state: "Tamil Nadu", annual_family_income: null }));
    expect(response.status).toBe(200); expect(response.headers.get("cache-control")).toBe("no-store");
    const [url, init] = fetch.mock.calls[0]; expect(url).toBe(`http://api/api/v1/public/organizations/${org}/knowledge/find-schemes`);
    expect(init.headers).toEqual({ "Content-Type": "application/json", "X-BFF-Key": "private-key" });
  });
});
