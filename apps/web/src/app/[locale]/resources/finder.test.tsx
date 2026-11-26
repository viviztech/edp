import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import SchemeFinder from "./finder";
import { resource } from "../knowledge/test-fixtures";

const mutation = vi.hoisted(() => vi.fn());
vi.mock("../knowledge/view", () => ({ knowledgeMutation: mutation }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe("scheme finder", () => {
  it("submits optional answers and explains unknown and failed criteria", async () => {
    mutation.mockResolvedValue(new Response(JSON.stringify({ truncated: false, items: [{
      item: resource({ title: "Example scheme", kind: "scheme" }), status: "more_information_needed",
      reasons: [{ field: "state", outcome: "matched", expected: "Tamil Nadu" }, { field: "annual_family_income", outcome: "unknown", expected: "≤ 100000" }, { field: "additional_eligibility", outcome: "unknown", expected: "" }],
    }] }), { status: 200 }));
    render(<SchemeFinder locale="en" />);
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "Tamil Nadu" } });
    fireEvent.change(screen.getByLabelText("Age"), { target: { value: "29" } });
    fireEvent.click(screen.getByRole("button", { name: "Find schemes" }));
    const results = await screen.findByRole("region", { name: "Scheme results" });
    expect(mutation).toHaveBeenCalledWith("/api/find-schemes", expect.objectContaining({ locale: "en", state: "Tamil Nadu", age: 29, annual_family_income: null }));
    expect(within(results).getByText("More information needed", { selector: "strong" })).toBeTruthy();
    expect(within(results).getByText(/Annual family income.*More information needed/)).toBeTruthy();
    expect(within(results).getByText(/Other eligibility criteria.*More information needed/)).toBeTruthy();
    expect(within(results).getByRole("link", { name: "Official source" })).toBeTruthy();
  });
  it("shows Tamil feedback, clears stale results after editing and handles failure", async () => {
    mutation.mockResolvedValueOnce(new Response(JSON.stringify({ items: [], truncated: true }), { status: 200 })).mockRejectedValueOnce(new Error());
    render(<SchemeFinder locale="ta" />);
    fireEvent.click(screen.getByRole("button", { name: "திட்டங்களைக் கண்டறி" }));
    expect(await screen.findByText(/முதல் 500 திட்டங்கள்/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("மாநிலம்"), { target: { value: "Tamil Nadu" } });
    expect(screen.queryByText(/முதல் 500 திட்டங்கள்/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "திட்டங்களைக் கண்டறி" }));
    expect(await screen.findByText(/தற்போது திட்டங்களைக் கண்டறிய முடியவில்லை/)).toBeTruthy();
  });
  it("applies reviewed suggestions to the questionnaire without changing other answers or searching", async () => {
    mutation.mockResolvedValueOnce(new Response(JSON.stringify({ fields: { state: "Tamil Nadu", age: 29, sector: null } }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ items: [], truncated: false }), { status: 200 }));
    render(<SchemeFinder locale="en" />);
    fireEvent.change(screen.getByLabelText("Business sector"), { target: { value: "tailoring" } });
    fireEvent.change(screen.getByLabelText("Business description"), { target: { value: "A 29-year-old in Tamil Nadu" } });
    fireEvent.click(screen.getByRole("checkbox", { name: /I agree to send this description to OpenAI/ }));
    fireEvent.click(screen.getByRole("button", { name: "Suggest answers" }));
    await screen.findByText("Tamil Nadu");
    expect((screen.getByLabelText("State") as HTMLInputElement).value).toBe("");
    expect(mutation).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Apply suggestions" }));
    expect((screen.getByLabelText("State") as HTMLInputElement).value).toBe("Tamil Nadu");
    expect((screen.getByLabelText("Age") as HTMLInputElement).value).toBe("29");
    expect((screen.getByLabelText("Business sector") as HTMLInputElement).value).toBe("tailoring");
    expect(mutation).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Find schemes" }));
    await screen.findByRole("region", { name: "Scheme results" });
    expect(mutation).toHaveBeenLastCalledWith("/api/find-schemes", expect.objectContaining({ state: "Tamil Nadu", age: 29, sector: "tailoring" }));
  });
});
