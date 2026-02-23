import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import {
  getMarketplacePacks,
  installPack,
  getUserInstalledPacks,
} from "@/lib/supabase";

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const installed = url.searchParams.get("installed");

    if (installed === "true") {
      const { userId } = await auth();
      if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      const data = await getUserInstalledPacks(userId);
      return NextResponse.json({ installed: data });
    }

    // Public: list all marketplace packs
    const packs = await getMarketplacePacks();
    return NextResponse.json({ packs });
  } catch (error) {
    console.error("Error getting marketplace:", error);
    return NextResponse.json({ error: "Failed to get marketplace" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { packId } = await request.json();
    const result = await installPack(userId, packId);
    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error("Error installing pack:", error);
    return NextResponse.json({ error: "Failed to install pack" }, { status: 500 });
  }
}
