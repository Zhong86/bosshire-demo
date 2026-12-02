import { buildPrequalPack } from "@/lib/prequalPack";

// GET /api/prequal-pack/                       -> full pack (cover, certificates, all passports)
// GET /api/prequal-pack/?sector=data-centres   -> full pack, passports for that sector
// GET /api/prequal-pack/?sector=…&part=passports -> sector passports only
export const runtime = "nodejs";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const sector = params.get("sector");
  const part = params.get("part") === "passports" ? "passports" : "full";
  try {
    const { bytes, count } = await buildPrequalPack(sector, part);
    const name = `Green-Cold-${part === "passports" ? "Project-Passports" : "PreQual-Pack"}${sector ? `-${sector}` : ""}.pdf`;
    return new Response(Buffer.from(bytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${name}"`,
        "X-Passport-Count": String(count),
        "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    console.error("Pre-Qual Pack failed:", err);
    return Response.json({ error: "The pack could not be built. Please try again or contact us." }, { status: 500 });
  }
}
