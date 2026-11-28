import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { components } from "../../../lib/api-contracts";
import { OverviewMetrics, reportWindow } from "./overview-metrics";

afterEach(cleanup);

describe("admin overview metrics", () => {
  it("uses a 30-day inclusive UTC reporting window", () => {
    expect(reportWindow(new Date("2026-01-10T23:30:00Z"))).toEqual({ from_date: "2025-12-12", through_date: "2026-01-10" });
  });
  it("shows actual zero values, dates and caveats", () => {
    const dashboard = {
      filters: { from_date: "2026-01-01", through_date: "2026-01-30" }, caveat_en: "Current statuses are observed at generation time.",
      metrics: [{ key: "applications", label_en: "Submitted applications", value: 0, definition_en: "Applications submitted in the window.", caveat_en: "" }],
    } as components["schemas"]["ReportDashboard"];
    render(<OverviewMetrics dashboard={dashboard} locale="en" organization="org" />);
    expect(screen.getByText("0")).toBeTruthy();
    expect(screen.getByText(/2026-01-01 — 2026-01-30/)).toBeTruthy();
    expect(screen.getByText("Current statuses are observed at generation time.")).toBeTruthy();
    expect(screen.getByRole("link", { name: /view all reports/i }).getAttribute("href")).toBe("/en/admin/reports?organization=org");
  });
  it("shows an unavailable state when the report cannot be loaded", () => {
    render(<OverviewMetrics dashboard={null} locale="en" organization="org" />);
    expect(screen.getByRole("status").textContent).toContain("unavailable");
  });
});
