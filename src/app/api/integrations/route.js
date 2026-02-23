import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getUserIntegrations, upsertIntegration } from "@/lib/supabase";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const integrations = await getUserIntegrations(userId);
    return NextResponse.json({ integrations });
  } catch (error) {
    console.error("Error getting integrations:", error);
    return NextResponse.json({ error: "Failed to get integrations" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const integration = await upsertIntegration(userId, body);
    return NextResponse.json({ integration });
  } catch (error) {
    console.error("Error upserting integration:", error);
    return NextResponse.json({ error: "Failed to update integration" }, { status: 500 });
  }
}
