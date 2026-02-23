import { createClient } from "@supabase/supabase-js";

// Guard: only create clients if env vars are set
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const supabaseAdmin =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey)
    : null;

// ─── User Management ────────────────────────────────────────────

export async function syncUserToSupabase(clerkId, email) {
  if (!supabaseAdmin) return null;
  const { data, error } = await supabaseAdmin
    .from("shipcheck_users")
    .upsert(
      { clerk_id: clerkId, email, updated_at: new Date().toISOString() },
      { onConflict: "clerk_id" }
    )
    .select()
    .single();
  if (error) {
    console.error("Error syncing user:", error);
    return null;
  }
  return data;
}

export async function getUserByClerkId(clerkId) {
  if (!supabaseAdmin) return null;
  const { data } = await supabaseAdmin
    .from("shipcheck_users")
    .select("*")
    .eq("clerk_id", clerkId)
    .single();
  return data;
}

export async function checkUserPaymentStatus(clerkId) {
  if (!supabaseAdmin) return { isPro: false, tier: "free" };
  const { data, error } = await supabaseAdmin
    .from("shipcheck_users")
    .select("payment_status, payment_tier, payment_id")
    .eq("clerk_id", clerkId)
    .single();
  if (error) return { isPro: false, tier: "free" };
  return {
    isPro: data?.payment_status === "paid",
    tier: data?.payment_tier || "free",
    paymentId: data?.payment_id,
  };
}

export async function updateUserPaymentStatus(clerkId, paymentId, amount) {
  if (!supabaseAdmin) return null;
  const { data, error } = await supabaseAdmin
    .from("shipcheck_users")
    .update({
      payment_status: "paid",
      payment_tier: "team",
      payment_id: paymentId,
      payment_amount: amount,
      paid_at: new Date().toISOString(),
    })
    .eq("clerk_id", clerkId)
    .select()
    .single();
  if (error) {
    console.error("Error updating payment:", error);
    return null;
  }
  return data;
}

// ─── Rules CRUD ─────────────────────────────────────────────────

export async function createRule(clerkId, ruleData) {
  if (!supabaseAdmin) return null;
  const { data, error } = await supabaseAdmin
    .from("shipcheck_rules")
    .insert({
      user_id: clerkId,
      title: ruleData.title,
      description: ruleData.description,
      category: ruleData.category || "general",
      severity: ruleData.severity || "warning",
      pattern: ruleData.pattern || null,
      is_active: true,
      agents: ruleData.agents || ["all"],
      created_at: new Date().toISOString(),
    })
    .select()
    .single();
  if (error) {
    console.error("Error creating rule:", error);
    return null;
  }
  return data;
}

export async function getUserRules(clerkId) {
  if (!supabaseAdmin) return [];
  const { data, error } = await supabaseAdmin
    .from("shipcheck_rules")
    .select("*")
    .eq("user_id", clerkId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Error getting rules:", error);
    return [];
  }
  return data || [];
}

export async function updateRule(ruleId, clerkId, updates) {
  if (!supabaseAdmin) return null;
  const { data, error } = await supabaseAdmin
    .from("shipcheck_rules")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", ruleId)
    .eq("user_id", clerkId)
    .select()
    .single();
  if (error) {
    console.error("Error updating rule:", error);
    return null;
  }
  return data;
}

export async function deleteRule(ruleId, clerkId) {
  if (!supabaseAdmin) return false;
  const { error } = await supabaseAdmin
    .from("shipcheck_rules")
    .delete()
    .eq("id", ruleId)
    .eq("user_id", clerkId);
  if (error) {
    console.error("Error deleting rule:", error);
    return false;
  }
  return true;
}

// ─── Rule Packs (Marketplace) ───────────────────────────────────

export async function getMarketplacePacks() {
  if (!supabaseAdmin) return [];
  const { data, error } = await supabaseAdmin
    .from("shipcheck_rule_packs")
    .select("*")
    .eq("is_public", true)
    .order("installs", { ascending: false });
  if (error) {
    console.error("Error getting packs:", error);
    return [];
  }
  return data || [];
}

export async function getPackById(packId) {
  if (!supabaseAdmin) return null;
  const { data } = await supabaseAdmin
    .from("shipcheck_rule_packs")
    .select("*")
    .eq("id", packId)
    .single();
  return data;
}

export async function installPack(clerkId, packId) {
  if (!supabaseAdmin) return null;
  // Record installation
  const { data, error } = await supabaseAdmin
    .from("shipcheck_pack_installs")
    .upsert(
      { user_id: clerkId, pack_id: packId, installed_at: new Date().toISOString() },
      { onConflict: "user_id,pack_id" }
    )
    .select()
    .single();
  if (error) {
    console.error("Error installing pack:", error);
    return null;
  }
  // Increment install count
  await supabaseAdmin.rpc("shipcheck_increment_installs", { p_pack_id: packId });
  return data;
}

export async function getUserInstalledPacks(clerkId) {
  if (!supabaseAdmin) return [];
  const { data } = await supabaseAdmin
    .from("shipcheck_pack_installs")
    .select("*, shipcheck_rule_packs(*)")
    .eq("user_id", clerkId);
  return data || [];
}

// ─── Integrations ───────────────────────────────────────────────

export async function getUserIntegrations(clerkId) {
  if (!supabaseAdmin) return [];
  const { data, error } = await supabaseAdmin
    .from("shipcheck_integrations")
    .select("*")
    .eq("user_id", clerkId);
  if (error) {
    console.error("Error getting integrations:", error);
    return [];
  }
  return data || [];
}

export async function upsertIntegration(clerkId, integrationData) {
  if (!supabaseAdmin) return null;
  const { data, error } = await supabaseAdmin
    .from("shipcheck_integrations")
    .upsert(
      {
        user_id: clerkId,
        agent_name: integrationData.agent_name,
        config_path: integrationData.config_path || null,
        is_active: integrationData.is_active ?? true,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,agent_name" }
    )
    .select()
    .single();
  if (error) {
    console.error("Error upserting integration:", error);
    return null;
  }
  return data;
}

// ─── Compliance / Analytics ─────────────────────────────────────

export async function recordValidation(clerkId, validationData) {
  if (!supabaseAdmin) return null;
  const { data, error } = await supabaseAdmin
    .from("shipcheck_validations")
    .insert({
      user_id: clerkId,
      rule_id: validationData.rule_id,
      agent_name: validationData.agent_name,
      status: validationData.status, // "pass" | "fail" | "warning"
      context: validationData.context || null,
      created_at: new Date().toISOString(),
    })
    .select()
    .single();
  if (error) {
    console.error("Error recording validation:", error);
    return null;
  }
  return data;
}

export async function getComplianceStats(clerkId) {
  if (!supabaseAdmin)
    return { total: 0, passed: 0, failed: 0, warnings: 0, rate: 0 };
  const { data, error } = await supabaseAdmin
    .from("shipcheck_validations")
    .select("status")
    .eq("user_id", clerkId);
  if (error || !data) return { total: 0, passed: 0, failed: 0, warnings: 0, rate: 0 };
  const total = data.length;
  const passed = data.filter((v) => v.status === "pass").length;
  const failed = data.filter((v) => v.status === "fail").length;
  const warnings = data.filter((v) => v.status === "warning").length;
  return {
    total,
    passed,
    failed,
    warnings,
    rate: total > 0 ? Math.round((passed / total) * 100) : 0,
  };
}

export async function getValidationHistory(clerkId, limit = 50) {
  if (!supabaseAdmin) return [];
  const { data, error } = await supabaseAdmin
    .from("shipcheck_validations")
    .select("*, shipcheck_rules(title, category, severity)")
    .eq("user_id", clerkId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("Error getting validation history:", error);
    return [];
  }
  return data || [];
}

// ─── Auto-Discovery ─────────────────────────────────────────────

export async function saveDiscoveredRules(clerkId, rules) {
  if (!supabaseAdmin) return [];
  const inserts = rules.map((r) => ({
    user_id: clerkId,
    title: r.title,
    description: r.description,
    category: r.category || "discovered",
    severity: r.severity || "info",
    pattern: r.pattern || null,
    source: r.source || "auto-discovery",
    is_active: false, // discovered rules start inactive for user review
    agents: r.agents || ["all"],
    created_at: new Date().toISOString(),
  }));
  const { data, error } = await supabaseAdmin
    .from("shipcheck_rules")
    .insert(inserts)
    .select();
  if (error) {
    console.error("Error saving discovered rules:", error);
    return [];
  }
  return data || [];
}
