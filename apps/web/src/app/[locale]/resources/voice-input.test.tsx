import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import VoiceInput from "./voice-input";

class FakeRecognition {
  static instance: FakeRecognition;
  lang = ""; continuous = true; interimResults = true;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  start = vi.fn(); stop = vi.fn(); abort = vi.fn();
  constructor() { FakeRecognition.instance = this; }
}

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("voice input", () => {
  it("lets users dictate in Tamil, stop, and review the final transcript", () => {
    vi.stubGlobal("webkitSpeechRecognition", FakeRecognition);
    const onTranscript = vi.fn();
    render(<VoiceInput locale="ta" onTranscript={onTranscript} />);
    fireEvent.click(screen.getByRole("button", { name: "பேசிப் பதிவு செய்க" }));
    const recognition = FakeRecognition.instance;
    expect(recognition.lang).toBe("ta-IN");
    expect(recognition.start).toHaveBeenCalledOnce();
    act(() => recognition.onresult?.({ resultIndex: 0, results: [{ isFinal: true, 0: { transcript: "என் தொழில்" } }] }));
    expect(onTranscript).toHaveBeenCalledWith("என் தொழில்");
    fireEvent.click(screen.getByRole("button", { name: "கேட்பதை நிறுத்து" }));
    expect(recognition.stop).toHaveBeenCalledOnce();
    act(() => recognition.onend?.());
    expect(screen.getByRole("button", { name: "பேசிப் பதிவு செய்க" })).toBeTruthy();
  });

  it("offers manual entry when speech is unavailable or permission is denied", () => {
    const { unmount } = render(<VoiceInput locale="en" onTranscript={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Speak instead" }));
    expect(screen.getByRole("status").textContent).toContain("unavailable");
    unmount();
    vi.stubGlobal("SpeechRecognition", FakeRecognition);
    render(<VoiceInput locale="en" onTranscript={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Speak instead" }));
    act(() => { FakeRecognition.instance.onerror?.({ error: "not-allowed" }); FakeRecognition.instance.onend?.(); });
    expect(screen.getByRole("status").textContent).toContain("permission was denied");
  });

  it("aborts an active recognition on unmount", () => {
    vi.stubGlobal("SpeechRecognition", FakeRecognition);
    const { unmount } = render(<VoiceInput locale="en" onTranscript={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Speak instead" }));
    const recognition = FakeRecognition.instance;
    unmount();
    expect(recognition.abort).toHaveBeenCalledOnce();
  });
});
