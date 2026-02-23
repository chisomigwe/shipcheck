import Link from "next/link";
import { Button } from "@heroui/react";
import { SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { Check, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export const metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for ShipCheck. Start free, scale as your team grows.",
};

const comparisonFeatures = [
  { name: "Unlimited rules", free: true, team: true, enterprise: true },
  { name: "AI agent integrations", free: "3", team: "Unlimited", enterprise: "Unlimited" },
  { name: "Pre-plan validation", free: true, team: true, enterprise: true },
  { name: "Auto-discovery", free: "1 repo", team: "Unlimited", enterprise: "Unlimited" },
  { name: "Community rule packs", free: true, team: true, enterprise: true },
  { name: "Team rule management", free: false, team: true, enterprise: true },
  { name: "Compliance dashboard", free: false, team: true, enterprise: true },
  { name: "Rule conflict detection", free: false, team: true, enterprise: true },
  { name: "AI rule suggestions", free: false, team: true, enterprise: true },
  { name: "Slack notifications", free: false, team: true, enterprise: true },
  { name: "SSO / SAML", free: false, team: false, enterprise: true },
  { name: "Custom integrations", free: false, team: false, enterprise: true },
  { name: "Dedicated onboarding", free: false, team: false, enterprise: true },
  { name: "SLA guarantee", free: false, team: false, enterprise: true },
  { name: "Private rule marketplace", free: false, team: false, enterprise: true },
  { name: "Priority support", free: false, team: false, enterprise: true },
];

function FeatureCell({ value }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-violet-600" />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-gray-300" />;
  return <span className="text-sm font-medium text-gray-700">{value}</span>;
}

export default function PricingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-50 to-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-bebas text-5xl text-gray-900 sm:text-7xl">
            Pricing
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Start free, scale as your team grows. No credit card required.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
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

      {/* Comparison Table */}
      <section className="border-t border-gray-100 bg-gray-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-bebas text-4xl text-gray-900">
            Compare Plans
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-4 text-left text-sm font-semibold text-gray-900">
                    Feature
                  </th>
                  <th className="py-4 text-center text-sm font-semibold text-gray-900">
                    Free
                  </th>
                  <th className="py-4 text-center text-sm font-semibold text-violet-600">
                    Team
                  </th>
                  <th className="py-4 text-center text-sm font-semibold text-gray-900">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100"
                  >
                    <td className="py-3 text-sm text-gray-700">{feature.name}</td>
                    <td className="py-3 text-center">
                      <FeatureCell value={feature.free} />
                    </td>
                    <td className="py-3 text-center bg-violet-50/50">
                      <FeatureCell value={feature.team} />
                    </td>
                    <td className="py-3 text-center">
                      <FeatureCell value={feature.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-bebas text-4xl text-gray-900">
            Start Governing Today
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            No credit card required. Upgrade anytime.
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
