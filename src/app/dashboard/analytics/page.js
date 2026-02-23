"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardBody, CardHeader, Spinner } from "@heroui/react";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  BarChart3,
} from "lucide-react";

export default function AnalyticsPage() {
  const { user, isLoaded } = useUser();
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded || !user) return;
    Promise.all([
      fetch("/api/analytics").then((r) => r.json()),
      fetch("/api/analytics?history=true").then((r) => r.json()),
    ])
      .then(([statsData, historyData]) => {
        setStats(statsData);
        setHistory(historyData.history || []);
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="font-bebas text-4xl text-gray-900">
          Compliance Analytics
        </h1>
        <p className="mt-1 text-gray-600">
          Track rule adherence across your agents and projects.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100">
              <BarChart3 className="h-6 w-6 text-violet-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.total || 0}</p>
              <p className="text-sm text-gray-500">Total Validations</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.passed || 0}</p>
              <p className="text-sm text-gray-500">Passed</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.failed || 0}</p>
              <p className="text-sm text-gray-500">Failed</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.rate || 0}%</p>
              <p className="text-sm text-gray-500">Compliance Rate</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Compliance Bar */}
      <Card className="mt-8">
        <CardHeader>
          <p className="text-lg font-semibold">Compliance Overview</p>
        </CardHeader>
        <CardBody>
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-gray-600">Overall Compliance</span>
            <span className="font-semibold text-violet-600">
              {stats?.rate || 0}%
            </span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-violet-600 transition-all"
              style={{ width: `${stats?.rate || 0}%` }}
            />
          </div>
          <div className="mt-3 flex gap-6 text-sm">
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full bg-green-500" /> Passed:{" "}
              {stats?.passed || 0}
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full bg-red-500" /> Failed:{" "}
              {stats?.failed || 0}
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full bg-amber-500" /> Warnings:{" "}
              {stats?.warnings || 0}
            </span>
          </div>
        </CardBody>
      </Card>

      {/* Validation History */}
      <Card className="mt-8">
        <CardHeader>
          <p className="text-lg font-semibold">Recent Validations</p>
        </CardHeader>
        <CardBody>
          {history.length === 0 ? (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="mb-3 rounded-full bg-gray-100 p-3">
                <BarChart3 className="h-6 w-6 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">
                No validation data yet. Validations will appear here as your agents check code against your rules.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {history.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-lg border border-gray-100 p-3"
                >
                  <div className="flex items-center gap-3">
                    {v.status === "pass" ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : v.status === "fail" ? (
                      <XCircle className="h-5 w-5 text-red-500" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                    )}
                    <div>
                      <p className="text-sm font-medium">
                        {v.shipcheck_rules?.title || "Rule validation"}
                      </p>
                      <p className="text-xs text-gray-400">
                        {v.agent_name} &middot;{" "}
                        {new Date(v.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      v.status === "pass"
                        ? "bg-green-100 text-green-700"
                        : v.status === "fail"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {v.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
