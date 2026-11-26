import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LandingBanners } from "./LandingBanners";

afterEach(cleanup);

describe("landing banners", () => {
  it("starts with the entrepreneurs banner and switches only when a visitor selects another", () => {
    render(<LandingBanners locale="en" />);
    expect(screen.getByRole("img").getAttribute("alt")).toContain("Entrepreneurs Hub");
    const first = screen.getByRole("button", { name: "Show banner: Entrepreneurs Hub" });
    const second = screen.getByRole("button", { name: "Show banner: Social justice initiatives" });
    expect(first.getAttribute("aria-pressed")).toBe("true");
    expect(second.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(second);
    expect(screen.getByRole("img").getAttribute("alt")).toContain("2026 launch");
    expect(first.getAttribute("aria-pressed")).toBe("false");
    expect(second.getAttribute("aria-pressed")).toBe("true");
  });

  it("provides Tamil names and image descriptions", () => {
    render(<LandingBanners locale="ta" />);
    expect(screen.getByRole("region", { name: "முன்னெடுப்புகளின் சிறப்பம்சங்கள்" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "படத்தைக் காண்க: சமூகநீதி முன்னெடுப்புகள்" }));
    expect(screen.getByRole("img").getAttribute("alt")).toContain("2026");
  });
});
