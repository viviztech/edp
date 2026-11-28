import { NextResponse } from "next/server";
import { settings } from "../../../lib/server-api";

// This example contains no user input and never reads or writes the catalogue.
export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const config = settings();
    const org = process.env.PUBLIC_ORGANIZATION_ID;
    if (!org || !/^[0-9a-f-]{36}$/i.test(org)) throw new Error("Missing organization");
    const response = await fetch(`${config.api}/api/v1/public/organizations/${org}/knowledge/scheme-example`, {
      headers: { "X-BFF-Key": config.key }, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Example unavailable");
    return NextResponse.json(await response.json(), { headers });
  } catch {
    return NextResponse.json({ error: "example_unavailable" }, { status: 503, headers });
  }
}
