import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Home, { generateMetadata } from "./page";

afterEach(cleanup);

it.each([
  ["en", "How to apply", "Find schemes"],
  ["ta", "விண்ணப்பிப்பது எப்படி?", "திட்டங்களைத் தேடுங்கள்"],
])("offers localized application and scheme routes in %s", async (locale, apply, find) => {
  const props = { params: Promise.resolve({ locale }) };
  render(await Home(props));
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("link", { name: apply }).getAttribute("href")).toBe(`/${locale}/pages/apply`);
  expect(screen.getByRole("link", { name: find }).getAttribute("href")).toBe(`/${locale}/resources#scheme-finder-title`);
  expect((await generateMetadata(props)).alternates?.canonical).toBe(`/${locale}`);
});
