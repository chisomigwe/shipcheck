import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getComplianceStats, getValidationHistory } from "@/lib/supabase";

export async function GET(request) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const url = new URL(request.url);
    const wantHistory = url.searchParams.get("history");

    if (wantHistory === "true") {
      const history = await getValidationHistory(userId);
      return NextResponse.json({ history });
    }

    const stats = await getComplianceStats(userId);
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error getting analytics:", error);
    return NextResponse.json({ error: "Failed to get analytics" }, { status: 500 });
  }
}
