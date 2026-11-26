import { describe, expect, it } from "vitest";
import config from "./next.config";

describe("document permissions", () => {
  it("enables the microphone only for the two scheme finder documents", async () => {
    const rules = await config.headers!();
    const policyRules = rules.flatMap(({ source, headers }) => headers
      .filter(({ key }) => key.toLowerCase() === "permissions-policy")
      .map(({ value }) => ({ source, value })));
    expect(policyRules).toEqual([
      { source: "/:path*", value: "camera=(), microphone=(), geolocation=()" },
      { source: "/en/resources", value: "camera=(), microphone=(self), geolocation=()" },
      { source: "/ta/resources", value: "camera=(), microphone=(self), geolocation=()" },
    ]);
  });
});
