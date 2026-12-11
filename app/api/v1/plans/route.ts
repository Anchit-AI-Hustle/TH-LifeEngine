import { NextResponse } from "next/server";
import type { LifeEnginePlan, PlanPostResponse } from "@/app/types/lifeengine";
import { currentUserId } from "@/lib/auth";
import { db } from "@/lib/utils/db";
import type { PlanRow, StoredPlan } from "@/lib/utils/db";

// Plans are kept in the account's own document in the Worker's KV namespace
// (lib/utils/db.ts -> lib/storage/jsonStore.ts). This route used to push them
// into a globalThis array, which lasts only as long as one Worker instance.
function generatePlanId(): string {
  return (
    "plan_" +
    Math.random().toString(36).slice(2) +
    Date.now().toString(36)
  );
}

export async function POST(req: Request) {
  try {
    const uid = await currentUserId();
    if (!uid) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    const body = await req.json();

    // Validate required fields
    if (
      !body?.summary ||
      !body?.weekly_schedule ||
      !body?.metadata ||
      !body?.recovery_tips ||
      !body?.hydration_goals
    ) {
      return NextResponse.json(
        { error: "Invalid payload - missing required fields" },
        { status: 400 }
      );
    }

    // Validate metadata
    if (
      !body.metadata.generated_by ||
      !body.metadata.plan_type ||
      !body.metadata.language ||
      !body.metadata.timestamp
    ) {
      return NextResponse.json(
        { error: "Invalid metadata - missing required fields" },
        { status: 400 }
      );
    }

    const plan: LifeEnginePlan = body;
    const plan_id = generatePlanId();

    const row: PlanRow = {
      planId: plan_id,
      profileId: body.metadata.profile_id ?? "",
      planName: `${Array.isArray(body.metadata.plan_type) ? body.metadata.plan_type.join(", ") : "life"} plan`,
      days: Object.keys(body.weekly_schedule ?? {}).length,
      confidence: 1,
      warnings: [],
      planJSON: plan as unknown as StoredPlan,
      createdAt: new Date().toISOString(),
      source: "custom-gpt",
    };

    await db.savePlan(row);

    const response: PlanPostResponse = {
      ok: true,
      plan_id,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("Error storing plan", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
