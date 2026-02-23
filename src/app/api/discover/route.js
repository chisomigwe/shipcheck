import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { saveDiscoveredRules } from "@/lib/supabase";

// POST /api/discover — Auto-discover rules from common patterns
// In production, this would scan the user's connected repos.
// For now, we return a set of sensible default rules.
export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const discoveredRules = [
      {
        title: "Use TypeScript strict mode",
        description: "All TypeScript projects must enable strict mode in tsconfig.json.",
        category: "style",
        severity: "error",
        pattern: "tsconfig.json",
        source: "auto-discovery",
      },
      {
        title: "No console.log in production",
        description: "Remove all console.log statements before merging to main.",
        category: "general",
        severity: "warning",
        pattern: "console\\.log",
        source: "auto-discovery",
      },
      {
        title: "Use environment variables for secrets",
        description: "Never hardcode API keys, tokens, or passwords. Use environment variables.",
        category: "security",
        severity: "error",
        pattern: "(api_key|secret|password)\\s*=\\s*['\"]",
        source: "auto-discovery",
      },
      {
        title: "Prefer async/await over .then()",
        description: "Use async/await syntax for cleaner promise handling.",
        category: "style",
        severity: "info",
        pattern: "\\.then\\(",
        source: "auto-discovery",
      },
      {
        title: "Add error handling to API routes",
        description: "All API route handlers must have try/catch blocks with proper error responses.",
        category: "architecture",
        severity: "warning",
        source: "auto-discovery",
      },
      {
        title: "Write tests for new features",
        description: "Every new feature must include unit tests with at least 80% coverage.",
        category: "testing",
        severity: "warning",
        source: "auto-discovery",
      },
      {
        title: "Validate user input at API boundaries",
        description: "All user-facing API endpoints must validate and sanitize input.",
        category: "security",
        severity: "error",
        source: "auto-discovery",
      },
      {
        title: "Use semantic HTML elements",
        description: "Prefer semantic elements (section, article, nav) over generic divs.",
        category: "style",
        severity: "info",
        source: "auto-discovery",
      },
    ];

    const saved = await saveDiscoveredRules(userId, discoveredRules);
    return NextResponse.json({
      rules: saved,
      count: saved.length,
      message: `Discovered ${saved.length} rules from common patterns.`,
    });
  } catch (error) {
    console.error("Error discovering rules:", error);
    return NextResponse.json({ error: "Failed to discover rules" }, { status: 500 });
  }
}
