import { NextRequest, NextResponse } from "next/server";
import { aggregateSocialJobs } from "../../../lib/search";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const started = Date.now();
  try {
    const body = await req.json();
    const keywords: string = (body?.keywords ?? "").toString();
    const location: string = (body?.location ?? "Butwal, Nepal").toString();
    const platforms = body?.platforms ?? { facebook: true, linkedin: true, instagram: true };

    const { results, usedProvider, errors } = await aggregateSocialJobs({
      keywords,
      location,
      platforms,
    });

    return NextResponse.json(
      { results, usedProvider, tookMs: Date.now() - started, errors },
      { status: 200 },
    );
  } catch (e: any) {
    return NextResponse.json(
      { results: [], usedProvider: "none", tookMs: Date.now() - started, errors: [e?.message || "unknown error"] },
      { status: 200 },
    );
  }
}
