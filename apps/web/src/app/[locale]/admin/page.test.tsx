import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { serverApi } from "../../../lib/server-api";
import AdminPage from "./page";

vi.mock("../../../lib/server-api", () => ({ serverApi: vi.fn() }));
vi.mock("../../../components/staff-module-nav", () => ({ StaffModuleNav: () => null }));

const props = (organization = "org-a") => ({ params: Promise.resolve({ locale: "en" }), searchParams: Promise.resolve({ organization }) });
function mockProfile(permissions: string[]) {
  vi.mocked(serverApi).mockImplementation(async path => {
    if (path === "/auth/me") return Response.json({ display_name: "Staff", email: "staff@example.com", grants: [
      { organization_id: "org-a", organization_name: "Organization A", permissions },
      { organization_id: "org-b", organization_name: "Organization B", permissions },
    ] });
    if (path.includes("/access")) return Response.json({});
    throw new Error("report unavailable");
  });
}
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.resetAllMocks(); });

describe("admin overview access", () => {
  it("does not fetch or show reports without report.view", async () => {
    mockProfile(["system.access"]);
    render(await AdminPage(props()));
    expect(screen.queryByRole("heading", { name: "Operational overview" })).toBeNull();
    expect(vi.mocked(serverApi).mock.calls.some(([path]) => path.includes("/reports/"))).toBe(false);
  });

  it("shows report metrics when report.view is granted and the service responds", async () => {
    mockProfile(["system.access", "report.view"]);
    const profileAndAccess = vi.mocked(serverApi).getMockImplementation()!;
    vi.mocked(serverApi).mockImplementation(async path => path.includes("/reports/") ? Response.json({
      filters: { from_date: "2026-01-01", through_date: "2026-01-30" }, caveat_en: "Reporting caveat",
      metrics: [{ key: "applications", label_en: "Submitted applications", value: 7, definition_en: "Submitted in the window.", caveat_en: "" }],
    }) : profileAndAccess(path));
    render(await AdminPage(props()));
    expect(screen.getByText("Submitted applications")).toBeTruthy();
    expect(screen.getByText("7")).toBeTruthy();
    expect(screen.getByText("Reporting caveat")).toBeTruthy();
  });

  it("requests a bounded report for the selected organization and remains usable if it fails", async () => {
    mockProfile(["system.access", "report.view"]);
    render(await AdminPage(props("org-b")));
    expect(screen.getByText("Report data is currently unavailable.")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Welcome back, Staff" })).toBeTruthy();
    const reportPath = vi.mocked(serverApi).mock.calls.find(([path]) => path.includes("/reports/"))?.[0];
    expect(reportPath).toMatch(/^\/reports\/organizations\/org-b\/dashboard\?from_date=\d{4}-\d{2}-\d{2}&through_date=\d{4}-\d{2}-\d{2}$/);
    const query = new URLSearchParams(reportPath!.split("?")[1]);
    expect((Date.parse(query.get("through_date")!) - Date.parse(query.get("from_date")!)) / 86400000).toBe(29);
  });

  it("remounts audit history on organization switch, clearing rows and offset", async () => {
    mockProfile(["system.access", "audit.view"]);
    const fetchMock = vi.fn((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("org-b")) return new Promise<Response>(() => {});
      const offset = new URL(url, "http://localhost").searchParams.get("offset");
      return Promise.resolve(Response.json(Array.from({ length: 25 }, (_, i) => ({ id: `${offset}-${i}`, action: offset === "0" ? `First page ${i}` : `Old organization ${i}`, created_at: "2026-01-01T00:00:00Z" }))));
    });
    vi.stubGlobal("fetch", fetchMock);
    const { rerender } = render(await AdminPage(props("org-a")));
    await screen.findByText("First page 0");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await screen.findByText("Old organization 0");
    rerender(await AdminPage(props("org-b")));
    expect(screen.queryByText("Old organization 0")).toBeNull();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith("/api/session/audit/org-b?offset=0", { cache: "no-store" }));
    expect(screen.getByRole("status")).toBeTruthy();
  });
});
