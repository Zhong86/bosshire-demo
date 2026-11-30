import { revalidateTag } from "next/cache";
import { PASSPORTS_TAG } from "@/lib/passports";

// "Publish now": the sheet's Apps Script button POSTs here so changes appear at once instead of
// within the hourly refresh. Requires the REVALIDATE_SECRET environment variable.
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  // "max" = stale-while-revalidate: pages keep serving the last good data while the sheet is
  // re-read, so a sheet outage can never take the passport pages down.
  revalidateTag(PASSPORTS_TAG, "max");
  return Response.json({ ok: true, revalidated: new Date().toISOString() });
}
