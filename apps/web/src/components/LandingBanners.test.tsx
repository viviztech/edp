import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LandingBanners } from "./LandingBanners";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("landing banners", () => {
  it("shows the first workshop banner and supports manual selection", () => {
    render(<LandingBanners locale="en" />);
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-1.jpeg");
    expect(screen.getByRole("img").getAttribute("alt")).not.toContain("2026");
    const first = screen.getByRole("button", { name: "Show banner: Entrepreneurship workshop" });
    const second = screen.getByRole("button", { name: "Show banner: Entrepreneurs at work" });
    expect(first.getAttribute("aria-pressed")).toBe("true");
    expect(second.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(second);
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-2.jpeg");
    expect(screen.getByRole("img").getAttribute("alt")).toContain("entrepreneurs at work");
    expect(first.getAttribute("aria-pressed")).toBe("false");
    expect(second.getAttribute("aria-pressed")).toBe("true");
  });

  it("advances automatically and lets visitors pause the slideshow", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));
    render(<LandingBanners locale="en" />);
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-2.jpeg");
    fireEvent.click(screen.getByRole("button", { name: "Pause slideshow" }));
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-2.jpeg");
  });

  it("does not autoplay when reduced motion is preferred", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
    render(<LandingBanners locale="en" />);
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-1.jpeg");
    expect(screen.getByRole("button", { name: "Play slideshow" })).toBeTruthy();
  });

  it("wraps with arrows, keyboard and a horizontal swipe", () => {
    render(<LandingBanners locale="en" />);
    const back = screen.getByRole("button", { name: "Previous banner" });
    fireEvent.click(back);
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-2.jpeg");
    fireEvent.keyDown(back, { key: "ArrowRight" });
    const image = screen.getByRole("img");
    expect(image.getAttribute("src")).toContain("banner-1.jpeg");
    fireEvent.touchStart(image, { touches: [{ clientX: 210, clientY: 100 }] });
    fireEvent.touchEnd(image, { changedTouches: [{ clientX: 60, clientY: 101 }] });
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-2.jpeg");
  });

  it("provides Tamil names and image descriptions", () => {
    render(<LandingBanners locale="ta" />);
    expect(screen.getByRole("region", { name: "முன்னெடுப்புகளின் சிறப்பம்சங்கள்" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "படத்தைக் காண்க: தொழிலில் தொழில்முனைவோர்" }));
    expect(screen.getByRole("img").getAttribute("alt")).toContain("தொழில்முனைவோர்");
  });
});
