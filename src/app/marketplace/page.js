import Link from "next/link";
import { Button } from "@heroui/react";
import { SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import {
  Shield,
  Code2,
  Zap,
  FileText,
  ArrowRight,
  Star,
  Download,
  Lock,
  Globe,
} from "lucide-react";

export const metadata = {
  title: "Rule Marketplace",
  description:
    "Browse community-curated rule packs for ShipCheck. OWASP Security, React Best Practices, TypeScript Strict, and more.",
};

const featuredPacks = [
  {
    name: "OWASP Security Essentials",
    description:
      "21 rules covering OWASP Top 10 vulnerabilities. Prevent XSS, SQL injection, CSRF, and more in AI-generated code.",
    category: "Security",
    icon: Shield,
    rules: 21,
    installs: 1847,
    author: "ShipCheck Team",
    featured: true,
  },
  {
    name: "React Best Practices",
    description:
      "15 rules for React projects. Hooks usage, component patterns, performance optimizations, and accessibility.",
    category: "React",
    icon: Code2,
    rules: 15,
    installs: 1234,
    author: "Community",
    featured: true,
  },
  {
    name: "TypeScript Strict Mode",
    description:
      "12 rules enforcing TypeScript best practices. Strict mode, proper typing, no any, exhaustive checks.",
    category: "TypeScript",
    icon: FileText,
    rules: 12,
    installs: 987,
    author: "Community",
    featured: true,
  },
  {
    name: "Go Idioms",
    description:
      "18 rules for idiomatic Go code. Error handling, naming conventions, package structure, testing patterns.",
    category: "Go",
    icon: Code2,
    rules: 18,
    installs: 654,
    author: "Community",
    featured: false,
  },
  {
    name: "Performance Optimization",
    description:
      "10 rules to prevent common performance pitfalls in AI-generated code. Bundle size, lazy loading, memoization.",
    category: "Performance",
    icon: Zap,
    rules: 10,
    installs: 543,
    author: "ShipCheck Team",
    featured: false,
  },
  {
    name: "API Design Standards",
    description:
      "14 rules for consistent REST API design. Naming, versioning, error responses, pagination patterns.",
    category: "Architecture",
    icon: Globe,
    rules: 14,
    installs: 432,
    author: "Community",
    featured: false,
  },
  {
    name: "Python PEP 8 Extended",
    description:
      "16 rules extending PEP 8 with modern Python best practices. Type hints, dataclasses, async patterns.",
    category: "Python",
    icon: Code2,
    rules: 16,
    installs: 389,
    author: "Community",
    featured: false,
  },
  {
    name: "Testing Standards",
    description:
      "11 rules for testing best practices. Coverage requirements, test naming, mocking patterns, integration tests.",
    category: "Testing",
    icon: FileText,
    rules: 11,
    installs: 321,
    author: "Community",
    featured: false,
  },
];

export default function MarketplacePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-50 to-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-bebas text-5xl text-gray-900 sm:text-7xl">
            Rule Marketplace
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Browse community-curated rule packs. Install in one click, enforce across all your AI agents.
          </p>
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <FileText className="h-4 w-4" /> {featuredPacks.reduce((a, p) => a + p.rules, 0)}+ rules
            </span>
            <span className="flex items-center gap-1">
              <Download className="h-4 w-4" /> {featuredPacks.reduce((a, p) => a + p.installs, 0).toLocaleString()} installs
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4" /> {featuredPacks.length} packs
            </span>
          </div>
        </div>
      </section>

      {/* Featured Packs */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-bebas text-3xl text-gray-900 mb-8">Featured Packs</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPacks.filter(p => p.featured).map((pack, index) => (
              <div
                key={index}
                className="rounded-2xl border-2 border-violet-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100">
                    <pack.icon className="h-6 w-6 text-violet-600" />
                  </div>
                  <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-medium text-violet-700">
                    Featured
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{pack.name}</h3>
                <p className="mt-2 text-sm text-gray-500">{pack.description}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
                  <span>{pack.rules} rules</span>
                  <span>{pack.installs.toLocaleString()} installs</span>
                  <span>by {pack.author}</span>
                </div>
                <SignedOut>
                  <SignUpButton mode="modal">
                    <Button size="sm" className="mt-4 w-full bg-violet-600 text-white hover:bg-violet-700">
                      Sign Up to Install
                    </Button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <Link href="/dashboard/marketplace">
                    <Button size="sm" className="mt-4 w-full bg-violet-600 text-white hover:bg-violet-700">
                      Install from Dashboard
                    </Button>
                  </Link>
                </SignedIn>
              </div>
            ))}
          </div>

          <h2 className="font-bebas text-3xl text-gray-900 mb-8 mt-16">All Rule Packs</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPacks.filter(p => !p.featured).map((pack, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                  <pack.icon className="h-5 w-5 text-violet-600" />
                </div>
                <h3 className="mt-3 font-semibold text-gray-900">{pack.name}</h3>
                <p className="mt-1 text-xs text-gray-500 line-clamp-2">{pack.description}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
                  <span>{pack.rules} rules</span>
                  <span>{pack.installs} installs</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-bebas text-4xl text-gray-900">
            Share Your Own Rules
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Create rule packs from your team&apos;s best practices and share them with the community.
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
              <Link href="/dashboard/marketplace">
                <Button
                  size="lg"
                  className="bg-violet-600 px-8 font-semibold text-white hover:bg-violet-700"
                  endContent={<ArrowRight className="h-5 w-5" />}
                >
                  Go to Marketplace
                </Button>
              </Link>
            </SignedIn>
          </div>
        </div>
      </section>
    </div>
  );
}
