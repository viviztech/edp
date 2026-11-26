import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { validMutation } from "../../../lib/bff-security";
import { enquiryBody, EnquiryTransportError } from "../../../lib/enquiry-transport";
import { cookieName, csrfName, settings } from "../../../lib/server-api";

const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
const fail = (status: number) => NextResponse.json({ error: { code: "assistant_unavailable" } }, { status, headers });

export async function POST(request: NextRequest) {
  try {
    if (request.nextUrl.search) return fail(400);
    const config = settings(); const jar = await cookies();
    const csrf = request.headers.get("x-csrf-token");
    if (!validMutation(request.headers.get("origin"), config.origin, jar.get(csrfName)?.value, csrf)) return fail(403);
    const session = jar.get(cookieName)?.value;
    if (!session) return fail(401);
    const body = await enquiryBody(request);
    if (Object.keys(body).some((key) => !["description", "locale", "consent"].includes(key)) ||
      typeof body.description !== "string" || !body.description.trim() || body.description.length > 2000 ||
      !["en", "ta"].includes(String(body.locale)) || body.consent !== true) return fail(400);
    const org = process.env.PUBLIC_ORGANIZATION_ID;
    if (!org || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(org)) return fail(503);
    const response = await fetch(`${config.api}/api/v1/knowledge/organizations/${org}/scheme-assistant`, {
      method: "POST", headers: { "Content-Type": "application/json", "X-BFF-Key": config.key,
        "X-Browser-Session": session, "X-CSRF-Token": csrf ?? "" },
      body: JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) return fail([401, 403, 422, 429].includes(response.status) ? response.status : 503);
    return NextResponse.json(await response.json(), { headers });
  } catch (error) { return fail(error instanceof EnquiryTransportError ? error.status : 503); }
}
