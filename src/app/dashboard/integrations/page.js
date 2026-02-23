"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardBody, Button, Spinner, Switch, Chip } from "@heroui/react";
import { Plug, Code2, GitBranch, Terminal, CheckCircle } from "lucide-react";

const AGENTS = [
  {
    name: "claude-code",
    label: "Claude Code",
    icon: Terminal,
    configFile: "CLAUDE.md",
    description: "Anthropic's coding agent with native rule file support.",
  },
  {
    name: "cursor",
    label: "Cursor",
    icon: Code2,
    configFile: ".cursorrules",
    description: "AI-first code editor with customizable rules.",
  },
  {
    name: "copilot",
    label: "GitHub Copilot",
    icon: GitBranch,
    configFile: ".github/copilot-instructions.md",
    description: "GitHub's AI pair programmer.",
  },
  {
    name: "windsurf",
    label: "Windsurf",
    icon: Code2,
    configFile: ".windsurfrules",
    description: "Codeium's AI-powered IDE.",
  },
  {
    name: "cline",
    label: "Cline",
    icon: Terminal,
    configFile: ".clinerules",
    description: "Autonomous coding agent for VS Code.",
  },
  {
    name: "aider",
    label: "Aider",
    icon: Terminal,
    configFile: ".aider.conf.yml",
    description: "AI pair programming in your terminal.",
  },
  {
    name: "gemini-cli",
    label: "Gemini CLI",
    icon: Terminal,
    configFile: "GEMINI.md",
    description: "Google's AI coding agent.",
  },
];

export default function IntegrationsPage() {
  const { user, isLoaded } = useUser();
  const [integrations, setIntegrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(null);

  useEffect(() => {
    if (!isLoaded || !user) return;
    fetch("/api/integrations")
      .then((r) => r.json())
      .then((data) => setIntegrations(data.integrations || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isLoaded, user]);

  async function handleToggle(agentName, currentlyActive) {
    setToggling(agentName);
    try {
      await fetch("/api/integrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agent_name: agentName,
          is_active: !currentlyActive,
        }),
      });
      // Refresh
      const res = await fetch("/api/integrations");
      const data = await res.json();
      setIntegrations(data.integrations || []);
    } catch (err) {
      console.error(err);
    } finally {
      setToggling(null);
    }
  }

  function isAgentConnected(agentName) {
    return integrations.some((i) => i.agent_name === agentName && i.is_active);
  }

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const connectedCount = AGENTS.filter((a) => isAgentConnected(a.name)).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="font-bebas text-4xl text-gray-900">Integrations</h1>
        <p className="mt-1 text-gray-600">
          Connect your AI coding agents to enforce rules automatically.
        </p>
        <div className="mt-3 flex items-center gap-2">
          <Plug className="h-4 w-4 text-violet-600" />
          <span className="text-sm font-medium text-violet-600">
            {connectedCount} of {AGENTS.length} agents connected
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AGENTS.map((agent) => {
          const connected = isAgentConnected(agent.name);
          const integration = integrations.find(
            (i) => i.agent_name === agent.name
          );
          return (
            <Card
              key={agent.name}
              className={`border ${
                connected ? "border-violet-200 bg-violet-50/30" : "border-gray-100"
              }`}
            >
              <CardBody className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                    <agent.icon className="h-5 w-5 text-violet-600" />
                  </div>
                  <Switch
                    size="sm"
                    isSelected={connected}
                    isDisabled={toggling === agent.name}
                    onValueChange={() => handleToggle(agent.name, connected)}
                    color="secondary"
                  />
                </div>
                <h3 className="mt-3 font-semibold text-gray-900">
                  {agent.label}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {agent.description}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <Chip size="sm" variant="flat" color="default">
                    {agent.configFile}
                  </Chip>
                  {connected && (
                    <Chip
                      size="sm"
                      variant="flat"
                      color="success"
                      startContent={<CheckCircle className="h-3 w-3" />}
                    >
                      Connected
                    </Chip>
                  )}
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
