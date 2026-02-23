"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardBody, CardHeader, Spinner, Button } from "@heroui/react";
import {
  Shield,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Plug,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const [stats, setStats] = useState(null);
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded || !user) return;

    // Sync user
    fetch("/api/user/sync", { method: "POST" }).catch(console.error);

    // Fetch dashboard data
    Promise.all([
      fetch("/api/analytics").then((r) => r.json()),
      fetch("/api/rules").then((r) => r.json()),
    ])
      .then(([analyticsData, rulesData]) => {
        setStats(analyticsData);
        setRules(rulesData.rules || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isLoaded, user]);

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const complianceRate = stats?.rate || 0;
  const totalRules = rules.length;
  const activeRules = rules.filter((r) => r.is_active).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-bebas text-4xl text-gray-900">
          Welcome back, {user?.firstName || "there"}!
        </h1>
        <p className="mt-1 text-gray-600">
          Here&apos;s your rule governance overview.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100">
              <FileText className="h-6 w-6 text-violet-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalRules}</p>
              <p className="text-sm text-gray-500">Total Rules</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{activeRules}</p>
              <p className="text-sm text-gray-500">Active Rules</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{complianceRate}%</p>
              <p className="text-sm text-gray-500">Compliance Rate</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100">
              <AlertTriangle className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.failed || 0}</p>
              <p className="text-sm text-gray-500">Violations</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Recent Rules */}
        <Card>
          <CardHeader className="flex justify-between">
            <div>
              <p className="text-lg font-semibold">Your Rules</p>
              <p className="text-sm text-gray-500">Recently created rules</p>
            </div>
            <Link href="/dashboard/rules">
              <Button size="sm" variant="light" className="text-violet-600">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardBody>
            {rules.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="mb-3 rounded-full bg-gray-100 p-3">
                  <FileText className="h-6 w-6 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500">No rules yet</p>
                <Link href="/dashboard/rules">
                  <Button
                    size="sm"
                    className="mt-3 bg-violet-600 text-white hover:bg-violet-700"
                  >
                    Create Your First Rule
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {rules.slice(0, 5).map((rule) => (
                  <div
                    key={rule.id}
                    className="flex items-center justify-between rounded-lg border border-gray-100 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          rule.is_active ? "bg-green-500" : "bg-gray-300"
                        }`}
                      />
                      <div>
                        <p className="text-sm font-medium">{rule.title}</p>
                        <p className="text-xs text-gray-400">{rule.category}</p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        rule.severity === "error"
                          ? "bg-red-100 text-red-700"
                          : rule.severity === "warning"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {rule.severity}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <div>
              <p className="text-lg font-semibold">Quick Actions</p>
              <p className="text-sm text-gray-500">Common governance tasks</p>
            </div>
          </CardHeader>
          <CardBody className="gap-3">
            <Link href="/dashboard/rules">
              <Button
                variant="bordered"
                className="w-full justify-start"
                startContent={<FileText className="h-4 w-4 text-violet-600" />}
              >
                Create New Rule
              </Button>
            </Link>
            <Link href="/dashboard/marketplace">
              <Button
                variant="bordered"
                className="w-full justify-start"
                startContent={<Shield className="h-4 w-4 text-violet-600" />}
              >
                Browse Rule Packs
              </Button>
            </Link>
            <Link href="/dashboard/integrations">
              <Button
                variant="bordered"
                className="w-full justify-start"
                startContent={<Plug className="h-4 w-4 text-violet-600" />}
              >
                Connect AI Agent
              </Button>
            </Link>
            <Link href="/dashboard/analytics">
              <Button
                variant="bordered"
                className="w-full justify-start"
                startContent={<TrendingUp className="h-4 w-4 text-violet-600" />}
              >
                View Compliance Report
              </Button>
            </Link>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
