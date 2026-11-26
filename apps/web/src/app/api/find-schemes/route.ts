import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { validMutation } from "../../../lib/bff-security";
import { enquiryBody, EnquiryTransportError } from "../../../lib/enquiry-transport";
import { csrfName, settings } from "../../../lib/server-api";

const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
const fail = (status: number) => NextResponse.json({ error: { code: "finder_unavailable" } }, { status, headers });

export async function POST(request: NextRequest) {
  try {
    if (request.nextUrl.search) return fail(400);
    const config = settings(); const jar = await cookies();
    if (!validMutation(request.headers.get("origin"), config.origin, jar.get(csrfName)?.value, request.headers.get("x-csrf-token"))) return fail(403);
    const body = await enquiryBody(request);
    const fields = ["state", "sector", "business_stage", "registration_status", "funding_need"];
    const numbers = ["age", "investment", "turnover", "annual_family_income"];
    if (Object.keys(body).some((key) => !["locale", ...fields, ...numbers].includes(key)) || !["en", "ta"].includes(String(body.locale))) return fail(400);
    for (const key of fields) if (body[key] !== null && body[key] !== undefined && (typeof body[key] !== "string" || body[key].length > 120)) return fail(400);
    for (const key of numbers) if (body[key] !== null && body[key] !== undefined && (typeof body[key] !== "number" || !Number.isFinite(body[key]) || (body[key] as number) < 0)) return fail(400);
    const org = process.env.PUBLIC_ORGANIZATION_ID;
    if (!org || !/^[0-9a-f-]{36}$/i.test(org)) return fail(503);
    const response = await fetch(`${config.api}/api/v1/public/organizations/${org}/knowledge/find-schemes`, {
      method: "POST", headers: { "Content-Type": "application/json", "X-BFF-Key": config.key },
      body: JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return fail(response.status === 422 ? 422 : 503);
    return NextResponse.json(await response.json(), { headers });
  } catch (error) { return fail(error instanceof EnquiryTransportError ? error.status : 503); }
}
