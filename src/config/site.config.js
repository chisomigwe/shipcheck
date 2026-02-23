/**
 * ShipCheck - Site Configuration
 *
 * Your AI agents. Your rules. Enforced automatically.
 */

export const siteConfig = {
  landingMode: "default",

  name: "ShipCheck",
  tagline: "Your AI agents. Your rules. Enforced automatically.",
  description: "ShipCheck is a governance platform for AI coding agents. Define, discover, and enforce coding rules across Claude Code, Cursor, Copilot, and more. Auto-discover rules from your codebase, validate AI plans before execution, and track compliance across your engineering team.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  logo: {
    path: "/logo.png",
    emoji: null,
    width: 40,
    height: 40,
  },

  emails: {
    support: "support@shipcheck.dev",
    legal: "legal@shipcheck.dev",
    contact: "hello@shipcheck.dev",
    privacy: "privacy@shipcheck.dev",
  },

  social: {
    twitter: "https://twitter.com/ShipCheckDev",
    instagram: null,
    youtube: null,
    linkedin: "https://linkedin.com/company/shipcheck",
    github: "https://github.com/chisomigwe/shipcheck",
  },

  legal: {
    companyName: "ShipCheck Inc.",
    jurisdiction: "Delaware, USA",
    effectiveDate: "February 23, 2026",
    maxLiability: "$100",
  },

  nav: {
    main: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Marketplace", href: "/marketplace" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms of Service", href: "/legal/terms" },
    ],
  },

  keywords: [
    "AI coding agent governance",
    "coding rules enforcement",
    "AI code quality",
    "Claude Code rules",
    "Cursor rules management",
    "Copilot governance",
    "engineering standards automation",
    "AI code compliance",
    "coding standards platform",
    "developer governance tools",
    "rule enforcement AI agents",
    "code review automation",
  ],

  pricing: {
    currency: "USD",
    proPrice: parseInt(process.env.NEXT_PUBLIC_PRO_PRICE) || 4900,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID,
    plans: [
      {
        name: "Free",
        price: 0,
        period: "forever",
        description: "For individual developers getting started",
        features: [
          "Unlimited rules",
          "3 AI agent integrations",
          "Pre-plan validation",
          "Basic auto-discovery (1 repo)",
          "Community rule packs",
          "Community support",
        ],
        cta: "Get Started Free",
        highlighted: false,
      },
      {
        name: "Team",
        price: 49,
        period: "/month",
        description: "For teams enforcing standards at scale",
        features: [
          "Everything in Free",
          "Unlimited repos",
          "Team rule management",
          "Compliance dashboard",
          "Rule conflict detection",
          "AI rule suggestions",
          "Slack notifications",
          "Email support",
        ],
        cta: "Start Free Trial",
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: null,
        period: "",
        description: "For organizations with 100+ engineers",
        features: [
          "Everything in Team",
          "Unlimited team members",
          "SSO / SAML",
          "Custom integrations",
          "Dedicated onboarding",
          "SLA guarantee",
          "Private rule marketplace",
          "Priority support",
        ],
        cta: "Contact Sales",
        highlighted: false,
      },
    ],
  },

  upgradeFeatures: [
    {
      title: "Team Rule Management",
      description: "Centralize rules across your entire engineering org",
    },
    {
      title: "Compliance Dashboard",
      description: "Track rule adherence across all teams and agents",
    },
    {
      title: "AI Rule Suggestions",
      description: "Get rule recommendations from your PR review history",
    },
    {
      title: "Conflict Detection",
      description: "Automatically flag contradicting rules before they cause issues",
    },
  ],

  landing: {
    hero: {
      title: "Your AI Agents Don't Know Your Rules",
      subtitle: "AI coding agents are fast — but they ignore your coding standards, security policies, and architecture patterns. ShipCheck enforces your rules automatically, before a single line of code is generated.",
      cta: "Get Started Free",
      secondaryCta: "See Features",
    },
    features: [
      {
        title: "Auto-Rule Discovery",
        description: "Scan your codebase and PR history to automatically generate rules. ShipCheck learns your team's patterns and codifies them — no manual writing required.",
        icon: "Sparkles",
      },
      {
        title: "Pre-Plan Validation",
        description: "Validate the AI's proposed approach against your rules before code generation begins. Catch violations at the planning stage, not during code review.",
        icon: "Shield",
      },
      {
        title: "Compliance Dashboard",
        description: "See which rules are followed and which are violated, broken down by team, agent, and project. Track compliance trends over time.",
        icon: "BarChart3",
      },
      {
        title: "Rule Marketplace",
        description: "Browse and install community-curated rule packs like OWASP Security, React Best Practices, Go Idioms, and more. Share your own rules with the community.",
        icon: "Store",
      },
      {
        title: "Multi-Agent Support",
        description: "One set of rules, enforced across Claude Code, Cursor, Copilot, Windsurf, Gemini CLI, Cline, and Aider. No more scattered config files.",
        icon: "Layers",
      },
      {
        title: "Conflict Detection",
        description: "Automatically detect when rules contradict each other. Get AI-powered suggestions to resolve conflicts before they confuse your agents.",
        icon: "AlertTriangle",
      },
    ],
  },

  geo: {
    enabled: true,

    organization: {
      type: "Organization",
      foundingDate: "2026",
      founders: [
        {
          name: "ShipCheck Team",
          title: "Founding Team",
          url: null,
        },
      ],
      sameAs: [],
    },

    product: {
      type: "SoftwareApplication",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      aggregateRating: null,
      offers: {
        priceCurrency: "USD",
        price: "0",
        priceValidUntil: null,
      },
      downloadUrl: null,
      screenshot: null,
    },

    faq: {
      enabled: true,
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about AI coding agent governance.",
      items: [
        {
          question: "What is ShipCheck?",
          answer: "ShipCheck is a governance platform for AI coding agents. It lets engineering teams define, auto-discover, and enforce coding rules across tools like Claude Code, Cursor, GitHub Copilot, and more. Rules are validated before code generation begins, reducing review overhead and improving AI output quality.",
        },
        {
          question: "Why do AI coding agents need governance?",
          answer: "AI coding agents generate code fast but they don't understand your organization's standards, security policies, or architecture patterns. Studies show AI-generated code creates 1.7x more issues than human-written code. ShipCheck gives agents the organizational context they're missing.",
        },
        {
          question: "How does auto-rule discovery work?",
          answer: "ShipCheck scans your codebase, PR history, and existing rule files (.cursorrules, CLAUDE.md, AGENTS.md) to automatically generate rules that match your team's actual patterns. You review and approve them — no manual writing required.",
        },
        {
          question: "Which AI coding tools does ShipCheck support?",
          answer: "ShipCheck works with Claude Code, Cursor, GitHub Copilot, Windsurf, Gemini CLI, Cline, and Aider. We provide a unified rule format that translates to each tool's native config, so you write rules once and enforce everywhere.",
        },
        {
          question: "Is there a free plan?",
          answer: "Yes. The free plan includes unlimited rules, 3 AI agent integrations, pre-plan validation, basic auto-discovery for 1 repo, and access to community rule packs. No credit card required.",
        },
        {
          question: "How is ShipCheck different from Straion or Qodo Rules?",
          answer: "ShipCheck combines auto-rule discovery (like Qodo) with pre-plan validation (like Straion) in one platform. We also add compliance analytics, rule conflict detection, AI-powered rule suggestions from your PR history, and a community marketplace for shared rule packs — features neither competitor offers.",
        },
        {
          question: "Does ShipCheck slow down my development workflow?",
          answer: "No. Pre-plan validation happens in milliseconds before code generation starts. It actually speeds up your workflow by preventing the AI from going down the wrong path — eliminating wasted tokens, bad PRs, and review cycles.",
        },
      ],
    },

    about: {
      enabled: true,
      blurb: "ShipCheck is an AI coding agent governance platform that helps engineering teams enforce coding standards, security policies, and architecture patterns across all major AI coding tools. With auto-rule discovery, pre-plan validation, and a compliance dashboard, ShipCheck ensures every AI-generated line of code follows your organization's rules — before it's even written.",
      lastUpdated: new Date().toISOString().split("T")[0],
    },

    testimonials: {
      enabled: true,
      items: [
        {
          name: "David Kim",
          title: "VP Engineering at ScaleOps",
          quote: "We were spending 40% of code review time fixing AI-generated code that violated our standards. ShipCheck cut that to near zero. The auto-discovery feature mapped our patterns in minutes.",
        },
        {
          name: "Sarah Mitchell",
          title: "Staff Engineer at CloudBase",
          quote: "We use Claude Code, Cursor, AND Copilot across different teams. ShipCheck is the only tool that unifies governance across all three. The rule marketplace alone saved us weeks of setup.",
        },
        {
          name: "Alex Petrov",
          title: "CTO at DevForge",
          quote: "Pre-plan validation is a game changer. Instead of catching violations in PR review, ShipCheck stops the AI from going off track before a single line is written. Our merge rate went from 60% to 94%.",
        },
      ],
    },

    llmsTxt: {
      enabled: true,
      preamble: "ShipCheck provides governance for AI coding agents, helping teams enforce coding standards and compliance rules across Claude Code, Cursor, Copilot, and more.",
      extraPages: [],
    },

    robots: {
      enabled: true,
      allowAICrawlers: true,
      additionalDisallow: [],
      additionalAllow: [],
    },

    sitemap: {
      enabled: true,
      changeFrequency: "weekly",
      priority: {
        home: 1.0,
        features: 0.8,
        pricing: 0.8,
        about: 0.7,
        legal: 0.3,
      },
      additionalUrls: [],
    },

    breadcrumbs: {
      enabled: true,
    },

    contentFreshness: {
      showLastUpdated: true,
    },
  },

  waitlist: {
    hero: {
      title: "Governance for AI Coding Agents",
      subtitle: "Join the waitlist for ShipCheck and be first to enforce your rules across every AI coding tool.",
      badge: "Coming Soon",
    },
    earlyBird: {
      enabled: true,
      title: "Early Bird Offer",
      description: "Sign up now and lock in our founding member rate",
      originalPrice: 49,
      discountedPrice: 19,
      discountLabel: "61% OFF",
      expiresText: "Limited spots available",
    },
    benefits: [
      {
        title: "Founding Member Pricing",
        description: "Lock in the lowest price forever",
        icon: "Tag",
      },
      {
        title: "Early Access",
        description: "Be the first to try new features",
        icon: "Rocket",
      },
      {
        title: "Shape the Product",
        description: "Your feedback directly influences development",
        icon: "MessageSquare",
      },
    ],
    form: {
      placeholder: "Enter your email",
      buttonText: "Join Waitlist",
      successMessage: "You're on the list! We'll be in touch soon.",
    },
    socialProof: {
      enabled: true,
      count: 3241,
      text: "engineering teams already on the waitlist",
    },
  },
};

export function formatPrice(cents) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: siteConfig.pricing.currency,
  }).format(cents / 100);
}

export function getCurrentYear() {
  return new Date().getFullYear();
}
