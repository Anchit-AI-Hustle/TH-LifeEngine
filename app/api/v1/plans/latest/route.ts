import { NextResponse } from "next/server";
import type { LifeEnginePlan } from "@/app/types/lifeengine";
import { currentUserId } from "@/lib/auth";
import { db } from "@/lib/utils/db";

// Reads the account's stored plans from KV (lib/utils/db.ts). This route used
// to read two process-global stores, so a plan saved by one Worker instance was
// invisible to the next request.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const profile_id = url.searchParams.get("profile_id");

    if (!profile_id) {
      return NextResponse.json(
        { error: "profile_id query parameter is required" },
        { status: 400 }
      );
    }

    const uid = await currentUserId();
    if (!uid) {
      return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    }

    const rows = await db.listPlans(profile_id);
    if (rows.length === 0) {
      return NextResponse.json(
        { error: `No plans found for profile_id: ${profile_id}. Try generating a plan first.` },
        { status: 404 }
      );
    }

    const newest = rows.reduce((a, b) =>
      (b.createdAt ?? "") > (a.createdAt ?? "") ? b : a
    );
    const latestPlan = newest.planJSON as unknown as LifeEnginePlan;

    return NextResponse.json(latestPlan, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    console.error("Error fetching latest plan", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
