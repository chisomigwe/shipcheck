import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getUserRules, recordValidation } from "@/lib/supabase";

// POST /api/validate — Pre-plan validation endpoint
// AI agents call this to validate their plan against the user's rules.
export async function POST(request) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { plan, agent_name = "unknown" } = await request.json();

    if (!plan) {
      return NextResponse.json({ error: "Plan text is required" }, { status: 400 });
    }

    // Get user's active rules
    const rules = await getUserRules(userId);
    const activeRules = rules.filter((r) => r.is_active);

    if (activeRules.length === 0) {
      return NextResponse.json({
        status: "pass",
        message: "No active rules to validate against.",
        violations: [],
        validations: 0,
      });
    }

    const violations = [];
    const planLower = plan.toLowerCase();

    for (const rule of activeRules) {
      let status = "pass";

      // Pattern-based check
      if (rule.pattern) {
        try {
          const regex = new RegExp(rule.pattern, "gi");
          if (regex.test(plan)) {
            status = "fail";
            violations.push({
              rule_id: rule.id,
              rule_title: rule.title,
              severity: rule.severity,
              message: `Plan matches prohibited pattern: ${rule.pattern}`,
            });
          }
        } catch {
          // Invalid regex, skip
        }
      }

      // Record each validation
      await recordValidation(userId, {
        rule_id: rule.id,
        agent_name,
        status,
        context: plan.substring(0, 500),
      });
    }

    return NextResponse.json({
      status: violations.length > 0 ? "fail" : "pass",
      violations,
      validations: activeRules.length,
      message:
        violations.length > 0
          ? `${violations.length} rule violation(s) found.`
          : "All rules passed.",
    });
  } catch (error) {
    console.error("Error validating plan:", error);
    return NextResponse.json({ error: "Validation failed" }, { status: 500 });
  }
}
