import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { authMessages } from "../../../lib/auth-messages";
import Audit from "./view";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it("shows real audit rows in a Tamil table and refreshes them", async () => {
  const fetchMock = vi.fn().mockResolvedValue(Response.json([
    { id: "event-1", action: "resource.published", created_at: "2026-01-01T00:00:00Z" },
  ]));
  vi.stubGlobal("fetch", fetchMock);
  render(<Audit organization="org-a" text={authMessages.ta} locale="ta" />);
  const table = await screen.findByRole("table", { name: "சமீபத்திய செயல்பாடுகள்" });
  expect(table.textContent).toContain("resource.published");
  expect(screen.getByRole("columnheader", { name: "செயல்" })).toBeTruthy();
  expect(screen.getByRole("columnheader", { name: "தேதி மற்றும் நேரம்" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: authMessages.ta.refresh }));
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(fetchMock).toHaveBeenLastCalledWith("/api/session/audit/org-a?offset=0", { cache: "no-store" });
});
