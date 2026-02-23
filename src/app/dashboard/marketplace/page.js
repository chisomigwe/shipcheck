"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardBody, Button, Spinner, Input, Chip } from "@heroui/react";
import { Search, Download, Star, Shield, Code2, Zap, Lock } from "lucide-react";

const categoryIcons = {
  security: Shield,
  react: Code2,
  performance: Zap,
  general: Star,
};

export default function DashboardMarketplacePage() {
  const { user, isLoaded } = useUser();
  const [packs, setPacks] = useState([]);
  const [installed, setInstalled] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [installing, setInstalling] = useState(null);

  useEffect(() => {
    if (!isLoaded || !user) return;
    Promise.all([
      fetch("/api/marketplace").then((r) => r.json()),
      fetch("/api/marketplace?installed=true").then((r) => r.json()),
    ])
      .then(([packsData, installedData]) => {
        setPacks(packsData.packs || []);
        setInstalled((installedData.installed || []).map((i) => i.pack_id));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isLoaded, user]);

  async function handleInstall(packId) {
    setInstalling(packId);
    try {
      await fetch("/api/marketplace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId }),
      });
      setInstalled((prev) => [...prev, packId]);
      setPacks((prev) =>
        prev.map((p) =>
          p.id === packId ? { ...p, installs: (p.installs || 0) + 1 } : p
        )
      );
    } catch (err) {
      console.error(err);
    } finally {
      setInstalling(null);
    }
  }

  const filtered = packs.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase())
  );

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
        <h1 className="font-bebas text-4xl text-gray-900">Rule Marketplace</h1>
        <p className="mt-1 text-gray-600">
          Browse and install community-curated rule packs.
        </p>
      </div>

      <div className="mb-6">
        <Input
          placeholder="Search rule packs..."
          value={search}
          onValueChange={setSearch}
          startContent={<Search className="h-4 w-4 text-gray-400" />}
          className="max-w-md"
        />
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardBody>
            <div className="flex flex-col items-center py-16 text-center">
              <div className="mb-4 rounded-full bg-violet-50 p-4">
                <Shield className="h-8 w-8 text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {search ? "No packs match your search" : "No rule packs available yet"}
              </h3>
              <p className="mt-1 text-gray-600">
                {search
                  ? "Try adjusting your search terms."
                  : "Rule packs will appear here once the database is set up."}
              </p>
            </div>
          </CardBody>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pack) => {
            const isInstalled = installed.includes(pack.id);
            const Icon = categoryIcons[pack.category] || Star;
            return (
              <Card key={pack.id} className="border border-gray-100">
                <CardBody className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                      <Icon className="h-5 w-5 text-violet-600" />
                    </div>
                    {pack.is_premium && (
                      <Chip size="sm" color="warning" variant="flat">
                        <Lock className="mr-1 inline h-3 w-3" /> Premium
                      </Chip>
                    )}
                  </div>
                  <h3 className="mt-3 font-semibold text-gray-900">{pack.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{pack.description}</p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
                    <span>{pack.rule_count || 0} rules</span>
                    <span>{pack.installs || 0} installs</span>
                    {pack.author && <span>by {pack.author}</span>}
                  </div>
                  <Button
                    size="sm"
                    className={`mt-4 w-full ${
                      isInstalled
                        ? "bg-green-50 text-green-700"
                        : "bg-violet-600 text-white hover:bg-violet-700"
                    }`}
                    isDisabled={isInstalled}
                    isLoading={installing === pack.id}
                    onPress={() => handleInstall(pack.id)}
                    startContent={
                      isInstalled ? null : <Download className="h-4 w-4" />
                    }
                  >
                    {isInstalled ? "Installed" : "Install"}
                  </Button>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
