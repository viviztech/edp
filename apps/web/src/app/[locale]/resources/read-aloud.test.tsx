import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import ReadAloud from "./read-aloud";

class FakeUtterance {
  static instance: FakeUtterance;
  lang = "";
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(public text: string) { FakeUtterance.instance = this; }
}
const speak = vi.fn();
const cancel = vi.fn();
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.clearAllMocks(); });

describe("read aloud", () => {
  it("reads the supplied scheme text in Tamil and can be stopped", () => {
    vi.stubGlobal("SpeechSynthesisUtterance", FakeUtterance);
    vi.stubGlobal("speechSynthesis", { speak, cancel });
    render(<ReadAloud locale="ta" text="திட்ட விவரங்கள்" />);
    fireEvent.click(screen.getByRole("button", { name: "உரையைப் படித்துக் காட்டு" }));
    expect(FakeUtterance.instance.text).toBe("திட்ட விவரங்கள்");
    expect(FakeUtterance.instance.lang).toBe("ta-IN");
    expect(speak).toHaveBeenCalledWith(FakeUtterance.instance);
    fireEvent.click(screen.getByRole("button", { name: "படிப்பதை நிறுத்து" }));
    expect(cancel).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "உரையைப் படித்துக் காட்டு" })).toBeTruthy();
  });

  it("reports when read aloud is unavailable", () => {
    render(<ReadAloud locale="en" text="Scheme details" />);
    fireEvent.click(screen.getByRole("button", { name: "Read aloud" }));
    expect(screen.getByRole("status").textContent).toContain("unavailable");
  });

  it("resets after speech ends and cancels active speech on unmount", () => {
    vi.stubGlobal("SpeechSynthesisUtterance", FakeUtterance);
    vi.stubGlobal("speechSynthesis", { speak, cancel });
    const { unmount } = render(<ReadAloud locale="en" text="Scheme details" />);
    fireEvent.click(screen.getByRole("button", { name: "Read aloud" }));
    expect(FakeUtterance.instance.lang).toBe("en-IN");
    act(() => FakeUtterance.instance.onend?.());
    expect(screen.getByRole("button", { name: "Read aloud" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Read aloud" }));
    unmount();
    expect(cancel).toHaveBeenCalledOnce();
  });
});
