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
  Check,
  Code2,
  Zap,
  Users,
  GitBranch,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { WaitlistLanding } from "@/components/WaitlistLanding";
import { FAQSection } from "@/components/FAQSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

const iconMap = {
  Sparkles,
  Shield,
  BarChart3,
  Store,
  Layers,
  AlertTriangle,
};

export default function HomePage() {
  if (siteConfig.landingMode === "waitlist") {
    return <WaitlistLanding />;
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-slate-50 to-indigo-50 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700">
              <Zap className="h-4 w-4" />
              Governance for AI Coding Agents
            </div>
            <h1 className="font-bebas text-5xl tracking-tight text-gray-900 sm:text-7xl lg:text-8xl">
              {siteConfig.landing.hero.title}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 sm:text-xl">
              {siteConfig.landing.hero.subtitle}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <SignedOut>
                <SignUpButton mode="modal">
                  <Button
                    color="primary"
                    size="lg"
                    className="bg-violet-600 px-8 font-semibold hover:bg-violet-700"
                    endContent={<ArrowRight className="h-5 w-5" />}
                  >
                    {siteConfig.landing.hero.cta}
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Link href="/dashboard">
                  <Button
                    color="primary"
                    size="lg"
                    className="bg-violet-600 px-8 font-semibold hover:bg-violet-700"
                    endContent={<ArrowRight className="h-5 w-5" />}
                  >
                    Go to Dashboard
                  </Button>
                </Link>
              </SignedIn>
              <Link href="/features">
                <Button
                  variant="bordered"
                  size="lg"
                  className="border-violet-300 px-8 font-semibold text-violet-700 hover:bg-violet-50"
                >
                  {siteConfig.landing.hero.secondaryCta}
                </Button>
              </Link>
            </div>

            {/* Supported agents logos */}
            <div className="mt-16">
              <p className="text-sm font-medium uppercase tracking-wider text-gray-400">
                Works with your favorite AI coding tools
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-8 text-gray-400">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Code2 className="h-5 w-5" /> Claude Code
                </span>
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Code2 className="h-5 w-5" /> Cursor
                </span>
                <span className="flex items-center gap-2 text-sm font-medium">
                  <GitBranch className="h-5 w-5" /> Copilot
                </span>
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Code2 className="h-5 w-5" /> Windsurf
                </span>
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Code2 className="h-5 w-5" /> Cline
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-violet-200 opacity-30 blur-3xl" />
          <div className="absolute -bottom-40 left-0 h-[500px] w-[500px] rounded-full bg-indigo-200 opacity-30 blur-3xl" />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-violet-600">1.7x</p>
              <p className="mt-1 text-sm text-gray-500">More issues in AI-generated code</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-violet-600">40%</p>
              <p className="mt-1 text-sm text-gray-500">Review time on AI standard violations</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-violet-600">7+</p>
              <p className="mt-1 text-sm text-gray-500">AI coding agents supported</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-violet-600">&lt;50ms</p>
              <p className="mt-1 text-sm text-gray-500">Pre-plan validation latency</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Block */}
      {siteConfig.geo?.about?.enabled && (
        <section className="border-b border-gray-100 bg-white py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-lg leading-relaxed text-gray-700">
              {siteConfig.geo.about.blurb}
            </p>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-bebas text-4xl text-gray-900 sm:text-5xl">
              How ShipCheck Works
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Three steps to governed AI coding agents.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Define or Discover Rules",
                description:
                  "Write rules manually or let ShipCheck auto-discover them from your codebase, PR history, and existing config files.",
                icon: Sparkles,
              },
              {
                step: "2",
                title: "Connect Your Agents",
                description:
                  "Link your AI coding tools — Claude Code, Cursor, Copilot, and more. ShipCheck generates native config for each.",
                icon: Layers,
              },
              {
                step: "3",
                title: "Enforce & Monitor",
                description:
                  "Rules are validated before code generation. Track compliance in real-time across all teams and agents.",
                icon: Shield,
              },
            ].map((item) => (
              <div key={item.step} className="relative rounded-2xl bg-white p-8 shadow-sm">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-lg font-bold text-white">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-bebas text-4xl text-gray-900 sm:text-5xl">
              Why Choose {siteConfig.name}?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              The only platform that auto-discovers, validates, and enforces
              coding rules across every AI agent.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.landing.features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || Sparkles;
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100">
                    <Icon className="h-6 w-6 text-violet-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-gray-50 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-bebas text-4xl text-gray-900 sm:text-5xl">
              Simple, Transparent Pricing
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Start free, scale as your team grows.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {siteConfig.pricing.plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl bg-white p-8 shadow-sm ${
                  plan.highlighted
                    ? "ring-2 ring-violet-600"
                    : "border border-gray-200"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-violet-600 px-4 py-1 text-sm font-medium text-white">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="mt-2 text-gray-600">{plan.description}</p>
                  <div className="mt-6">
                    {plan.price === null ? (
                      <span className="text-4xl font-bold text-gray-900">Custom</span>
                    ) : (
                      <>
                        <span className="text-5xl font-bold text-gray-900">
                          ${plan.price}
                        </span>
                        {plan.period && (
                          <span className="text-gray-600">{plan.period}</span>
                        )}
                      </>
                    )}
                  </div>
                </div>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start">
                      <Check className="h-5 w-5 flex-shrink-0 text-violet-600" />
                      <span className="ml-3 text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <SignedOut>
                    <SignUpButton mode="modal">
                      <Button
                        color={plan.highlighted ? "primary" : "default"}
                        variant={plan.highlighted ? "solid" : "bordered"}
                        size="lg"
                        className={`w-full font-semibold ${
                          plan.highlighted ? "bg-violet-600 hover:bg-violet-700" : ""
                        }`}
                      >
                        {plan.cta}
                      </Button>
                    </SignUpButton>
                  </SignedOut>
                  <SignedIn>
                    <Link href="/dashboard">
                      <Button
                        color={plan.highlighted ? "primary" : "default"}
                        variant={plan.highlighted ? "solid" : "bordered"}
                        size="lg"
                        className={`w-full font-semibold ${
                          plan.highlighted ? "bg-violet-600 hover:bg-violet-700" : ""
                        }`}
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </SignedIn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-violet-600 px-6 py-16 text-center sm:px-12 sm:py-24">
            <h2 className="font-bebas text-4xl text-white sm:text-5xl">
              Stop Reviewing Bad AI Code
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-violet-100">
              Join engineering teams who enforce their standards before AI writes a single line. Free forever for individuals.
            </p>
            <div className="mt-10">
              <SignedOut>
                <SignUpButton mode="modal">
                  <Button
                    size="lg"
                    className="bg-white px-8 font-semibold text-violet-600 hover:bg-gray-100"
                  >
                    Get Started Free
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    className="bg-white px-8 font-semibold text-violet-600 hover:bg-gray-100"
                  >
                    Go to Dashboard
                  </Button>
                </Link>
              </SignedIn>
            </div>
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-violet-500 opacity-50 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-indigo-500 opacity-50 blur-3xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
