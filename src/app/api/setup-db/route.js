import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// POST /api/setup-db — One-time database setup check
// Call: curl -X POST https://your-site/api/setup-db -H "Authorization: Bearer YOUR_SERVICE_ROLE_KEY"
export async function POST(request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  // Check if tables exist
  const { data: existing } = await supabaseAdmin
    .from("shipcheck_users")
    .select("id")
    .limit(1);

  if (existing !== null) {
    return NextResponse.json({
      message: "Tables already exist",
      hint: "If you need to recreate them, run the SQL migration manually in the Supabase dashboard.",
    });
  }

  return NextResponse.json({
    message: "Tables do not exist yet. Please run the SQL migration.",
    instructions: [
      "1. Go to Supabase dashboard > SQL Editor",
      "2. Paste contents of supabase/migrations/001_initial_schema.sql",
      "3. Click Run",
      "4. Tables created: shipcheck_users, shipcheck_rules, shipcheck_rule_packs, shipcheck_pack_installs, shipcheck_integrations, shipcheck_validations",
      "5. Seed data includes 8 community rule packs",
    ],
  });
}
