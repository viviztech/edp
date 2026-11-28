import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import SchemeExample from "./scheme-example";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
describe("PDF scheme example", () => {
  it("shows the actual matcher response and unchecked criteria after requesting the example", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "more_information_needed", reasons: [
      { field: "age", outcome: "matched", expected: "18 – 55" },
      { field: "additional_eligibility", outcome: "unknown", expected: "" },
    ] }), { status: 200 }));
    vi.stubGlobal("fetch", fetch);
    render(<SchemeExample locale="en" />);
    expect(screen.queryByText("Entrepreneurship Development Scheme")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show example" }));
    await screen.findByText("Entrepreneurship Development Scheme");
    expect(fetch).toHaveBeenCalledWith("/api/scheme-example", { cache: "no-store" });
    expect(screen.getByText("More information needed")).toBeTruthy();
    expect(screen.getByText(/Age: Matches/)).toBeTruthy();
    expect(screen.getByText(/Other eligibility conditions: Needs review/)).toBeTruthy();
    expect(screen.getByText(/cannot check these yet/)).toBeTruthy();
    expect(screen.getByText(/exactly ₹3 lakh needs official confirmation/)).toBeTruthy();
    expect(screen.getByText(/PDF page 25/)).toBeTruthy();
  });
  it("reports a service failure without presenting a simulated result", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    render(<SchemeExample locale="en" />);
    fireEvent.click(screen.getByRole("button", { name: "Show example" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("could not be loaded"));
    expect(screen.queryByText("Entrepreneurship Development Scheme")).toBeNull();
  });
});
