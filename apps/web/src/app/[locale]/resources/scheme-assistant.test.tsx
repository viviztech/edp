import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import SchemeAssistant from "./scheme-assistant";

const mutation = vi.hoisted(() => vi.fn());
vi.mock("../knowledge/view", () => ({ knowledgeMutation: mutation }));
afterEach(() => { cleanup(); vi.resetAllMocks(); });

function prepare() {
  fireEvent.change(screen.getByLabelText("Business description"), { target: { value: "  I run a tailoring business in Tamil Nadu  " } });
  fireEvent.click(screen.getByRole("checkbox", { name: /I agree to send this description to OpenAI/ }));
}

describe("scheme assistant", () => {
  it("requires explicit consent and an explicit request, and applies suggestions only after review", async () => {
    const apply = vi.fn();
    mutation.mockResolvedValue(new Response(JSON.stringify({ fields: { state: "Tamil Nadu", age: 29, turnover: null } }), { status: 200 }));
    render(<SchemeAssistant locale="en" onApply={apply} />);
    const suggest = screen.getByRole("button", { name: "Suggest answers" });
    expect((suggest as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Business description"), { target: { value: "  I run a tailoring business in Tamil Nadu  " } });
    expect((suggest as HTMLButtonElement).disabled).toBe(true);
    expect(mutation).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("checkbox", { name: /I agree to send this description to OpenAI/ }));
    expect((suggest as HTMLButtonElement).disabled).toBe(false);
    expect(mutation).not.toHaveBeenCalled();
    fireEvent.click(suggest);
    expect(mutation).toHaveBeenCalledWith("/api/scheme-assistant", { description: "I run a tailoring business in Tamil Nadu", locale: "en", consent: true });
    expect(await screen.findByText("Tamil Nadu")).toBeTruthy();
    expect(screen.getByText("29")).toBeTruthy();
    expect(apply).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Apply suggestions" }));
    expect(apply).toHaveBeenCalledWith({ state: "Tamil Nadu", age: 29, turnover: null });
    expect(screen.queryByText("Tamil Nadu")).toBeNull();
    expect(screen.getByText(/Suggestions added/)).toBeTruthy();
  });

  it.each([
    [429, /Too many requests/],
    [503, /AI suggestions are unavailable/],
  ])("shows a useful error for response %s", async (status, message) => {
    mutation.mockResolvedValue(new Response(null, { status }));
    render(<SchemeAssistant locale="en" onApply={vi.fn()} />);
    prepare();
    fireEvent.click(screen.getByRole("button", { name: "Suggest answers" }));
    expect(await screen.findByText(message)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Apply suggestions" })).toBeNull();
  });

  it("discards a late response after the description changes", async () => {
    let resolve!: (response: Response) => void;
    mutation.mockReturnValue(new Promise<Response>((done) => { resolve = done; }));
    render(<SchemeAssistant locale="en" onApply={vi.fn()} />);
    prepare();
    fireEvent.click(screen.getByRole("button", { name: "Suggest answers" }));
    fireEvent.change(screen.getByLabelText("Business description"), { target: { value: "A different business" } });
    await act(async () => { resolve(new Response(JSON.stringify({ fields: { state: "Tamil Nadu" } }), { status: 200 })); });
    expect(screen.queryByText("Tamil Nadu")).toBeNull();
    expect(screen.queryByRole("button", { name: "Apply suggestions" })).toBeNull();
    expect((screen.getByRole("button", { name: "Suggest answers" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("discards a late response if consent is withdrawn", async () => {
    let resolve!: (response: Response) => void;
    mutation.mockReturnValue(new Promise<Response>((done) => { resolve = done; }));
    render(<SchemeAssistant locale="en" onApply={vi.fn()} />);
    prepare();
    fireEvent.click(screen.getByRole("button", { name: "Suggest answers" }));
    fireEvent.click(screen.getByRole("checkbox", { name: /I agree to send this description to OpenAI/ }));
    await act(async () => { resolve(new Response(JSON.stringify({ fields: { state: "Tamil Nadu" } }), { status: 200 })); });
    expect(screen.queryByText("Tamil Nadu")).toBeNull();
    expect((screen.getByRole("button", { name: "Suggest answers" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("clears displayed suggestions when the description changes", async () => {
    mutation.mockResolvedValue(new Response(JSON.stringify({ fields: { state: "Tamil Nadu" } }), { status: 200 }));
    render(<SchemeAssistant locale="en" onApply={vi.fn()} />);
    prepare();
    fireEvent.click(screen.getByRole("button", { name: "Suggest answers" }));
    await screen.findByText("Tamil Nadu");
    fireEvent.change(screen.getByLabelText("Business description"), { target: { value: "Changed description" } });
    expect(screen.queryByRole("button", { name: "Apply suggestions" })).toBeNull();
  });
});
