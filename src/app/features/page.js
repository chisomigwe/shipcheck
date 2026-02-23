import Link from "next/link";
import { Button } from "@heroui/react";
import { SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import {
  Sparkles,
  Shield,
  BarChart3,
  Store,
  Layers,
  AlertTriangle,
  ArrowRight,
  Code2,
  GitBranch,
  Terminal,
  FileText,
  Zap,
  RefreshCw,
} from "lucide-react";

export const metadata = {
  title: "Features",
  description:
    "Auto-rule discovery, pre-plan validation, compliance dashboard, rule marketplace, multi-agent support, and conflict detection.",
};

const features = [
  {
    title: "Auto-Rule Discovery",
    description:
      "Scan your codebase, PR history, and existing config files (.cursorrules, CLAUDE.md, AGENTS.md) to automatically generate rules. No manual writing required.",
    icon: Sparkles,
    details: [
      "Scans codebase patterns and conventions",
      "Analyzes PR review history for recurring feedback",
      "Imports existing rule files from any format",
      "Suggests rules based on industry best practices",
    ],
  },
  {
    title: "Pre-Plan Validation",
    description:
      "Validate the AI's proposed approach against your rules before code generation begins. Catch violations at the planning stage, not during code review.",
    icon: Shield,
    details: [
      "Sub-50ms validation latency",
      "Pattern matching against rule definitions",
      "Severity-based blocking (error, warning, info)",
      "Detailed violation reports with suggestions",
    ],
  },
  {
    title: "Compliance Dashboard",
    description:
      "See which rules are followed and which are violated, broken down by team, agent, and project. Track compliance trends over time.",
    icon: BarChart3,
    details: [
      "Real-time compliance rate tracking",
      "Per-agent and per-rule analytics",
      "Validation history with full context",
      "Exportable compliance reports",
    ],
  },
  {
    title: "Rule Marketplace",
    description:
      "Browse and install community-curated rule packs like OWASP Security, React Best Practices, Go Idioms, and more.",
    icon: Store,
    details: [
      "Community-curated rule packs",
      "One-click installation",
      "OWASP, React, TypeScript, Go packs",
      "Share your own rule packs",
    ],
  },
  {
    title: "Multi-Agent Support",
    description:
      "One set of rules, enforced across Claude Code, Cursor, Copilot, Windsurf, Gemini CLI, Cline, and Aider.",
    icon: Layers,
    details: [
      "7+ AI coding agents supported",
      "Unified rule format",
      "Auto-generates native config files",
      "Consistent enforcement everywhere",
    ],
  },
  {
    title: "Conflict Detection",
    description:
      "Automatically detect when rules contradict each other. Get AI-powered suggestions to resolve conflicts.",
    icon: AlertTriangle,
    details: [
      "Automatic contradiction detection",
      "AI-powered conflict resolution",
      "Priority-based rule ordering",
      "Visual conflict map",
    ],
  },
];

const agents = [
  { name: "Claude Code", icon: Terminal, file: "CLAUDE.md" },
  { name: "Cursor", icon: Code2, file: ".cursorrules" },
  { name: "GitHub Copilot", icon: GitBranch, file: "copilot-instructions.md" },
  { name: "Windsurf", icon: Code2, file: ".windsurfrules" },
  { name: "Cline", icon: Terminal, file: ".clinerules" },
  { name: "Aider", icon: Terminal, file: ".aider.conf.yml" },
  { name: "Gemini CLI", icon: Terminal, file: "GEMINI.md" },
];

export default function FeaturesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-50 to-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-bebas text-5xl text-gray-900 sm:text-7xl">
            Features
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Everything you need to govern AI coding agents across your entire
            engineering organization.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`flex flex-col gap-12 lg:flex-row lg:items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100">
                    <feature.icon className="h-6 w-6 text-violet-600" />
                  </div>
                  <h2 className="font-bebas text-3xl text-gray-900 sm:text-4xl">
                    {feature.title}
                  </h2>
                  <p className="mt-4 text-lg text-gray-600">
                    {feature.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {feature.details.map((detail, di) => (
                      <li key={di} className="flex items-center gap-3">
                        <Zap className="h-4 w-4 text-violet-500" />
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1">
                  <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-3 w-3 rounded-full bg-red-400" />
                      <div className="h-3 w-3 rounded-full bg-yellow-400" />
                      <div className="h-3 w-3 rounded-full bg-green-400" />
                    </div>
                    <div className="space-y-2 font-mono text-sm text-gray-600">
                      <p className="text-violet-600">// ShipCheck Rule</p>
                      <p>{`{`}</p>
                      <p className="pl-4">{`"title": "${feature.title}",`}</p>
                      <p className="pl-4">{`"severity": "error",`}</p>
                      <p className="pl-4">{`"agents": ["all"],`}</p>
                      <p className="pl-4">{`"enforced": true`}</p>
                      <p>{`}`}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Agents */}
      <section className="border-t border-gray-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-bebas text-4xl text-gray-900">
              Supported AI Coding Agents
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Write rules once, enforce across every tool your team uses.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent) => (
              <div
                key={agent.name}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                  <agent.icon className="h-5 w-5 text-violet-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{agent.name}</p>
                  <p className="text-xs text-gray-400">{agent.file}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-bebas text-4xl text-gray-900 sm:text-5xl">
            Ready to Govern Your AI Agents?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Start enforcing your coding standards in minutes. Free forever for individuals.
          </p>
          <div className="mt-8">
            <SignedOut>
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  className="bg-violet-600 px-8 font-semibold text-white hover:bg-violet-700"
                  endContent={<ArrowRight className="h-5 w-5" />}
                >
                  Get Started Free
                </Button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-violet-600 px-8 font-semibold text-white hover:bg-violet-700"
                  endContent={<ArrowRight className="h-5 w-5" />}
                >
                  Go to Dashboard
                </Button>
              </Link>
            </SignedIn>
          </div>
        </div>
      </section>
    </div>
  );
}
