import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LandingBanners } from "./LandingBanners";

afterEach(cleanup);

describe("landing banners", () => {
  it("starts with the entrepreneurs banner and switches only when a visitor selects another", () => {
    render(<LandingBanners locale="en" />);
    expect(screen.getByRole("img").getAttribute("src")).toContain("banner-1.jpeg");
    expect(screen.getByRole("img").getAttribute("alt")).toContain("31 December 2026");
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

  it("provides Tamil names and image descriptions", () => {
    render(<LandingBanners locale="ta" />);
    expect(screen.getByRole("region", { name: "முன்னெடுப்புகளின் சிறப்பம்சங்கள்" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "படத்தைக் காண்க: தொழிலில் தொழில்முனைவோர்" }));
    expect(screen.getByRole("img").getAttribute("alt")).toContain("31.12.2026");
  });
});
