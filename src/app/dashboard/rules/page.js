"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Spinner,
  Input,
  Textarea,
  Select,
  SelectItem,
  Switch,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { Plus, Trash2, Edit3, Sparkles, FileText } from "lucide-react";

const categories = [
  { value: "security", label: "Security" },
  { value: "style", label: "Code Style" },
  { value: "architecture", label: "Architecture" },
  { value: "performance", label: "Performance" },
  { value: "testing", label: "Testing" },
  { value: "documentation", label: "Documentation" },
  { value: "general", label: "General" },
];

const severities = [
  { value: "error", label: "Error" },
  { value: "warning", label: "Warning" },
  { value: "info", label: "Info" },
];

export default function RulesPage() {
  const { user, isLoaded } = useUser();
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editingRule, setEditingRule] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "general",
    severity: "warning",
    pattern: "",
  });

  useEffect(() => {
    if (!isLoaded || !user) return;
    fetchRules();
  }, [isLoaded, user]);

  async function fetchRules() {
    try {
      const res = await fetch("/api/rules");
      const data = await res.json();
      setRules(data.rules || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function openCreateModal() {
    setEditingRule(null);
    setForm({ title: "", description: "", category: "general", severity: "warning", pattern: "" });
    onOpen();
  }

  function openEditModal(rule) {
    setEditingRule(rule);
    setForm({
      title: rule.title,
      description: rule.description || "",
      category: rule.category,
      severity: rule.severity,
      pattern: rule.pattern || "",
    });
    onOpen();
  }

  async function handleSave() {
    setSaving(true);
    try {
      const method = editingRule ? "PUT" : "POST";
      const body = editingRule ? { ...form, id: editingRule.id } : form;
      await fetch("/api/rules", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      onClose();
      fetchRules();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(ruleId) {
    if (!confirm("Delete this rule?")) return;
    await fetch("/api/rules", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: ruleId }),
    });
    fetchRules();
  }

  async function handleToggle(rule) {
    await fetch("/api/rules", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: rule.id, is_active: !rule.is_active }),
    });
    fetchRules();
  }

  async function handleAutoDiscover() {
    setSaving(true);
    try {
      const res = await fetch("/api/discover", { method: "POST" });
      const data = await res.json();
      if (data.rules?.length > 0) {
        fetchRules();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bebas text-4xl text-gray-900">Rules</h1>
          <p className="mt-1 text-gray-600">
            Define and manage your coding standards.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="bordered"
            className="border-violet-300 text-violet-700"
            startContent={<Sparkles className="h-4 w-4" />}
            onPress={handleAutoDiscover}
            isLoading={saving}
          >
            Auto-Discover
          </Button>
          <Button
            className="bg-violet-600 text-white hover:bg-violet-700"
            startContent={<Plus className="h-4 w-4" />}
            onPress={openCreateModal}
          >
            New Rule
          </Button>
        </div>
      </div>

      {rules.length === 0 ? (
        <Card>
          <CardBody>
            <div className="flex flex-col items-center py-16 text-center">
              <div className="mb-4 rounded-full bg-violet-50 p-4">
                <FileText className="h-8 w-8 text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                No rules yet
              </h3>
              <p className="mt-1 max-w-sm text-gray-600">
                Create your first rule or use auto-discovery to generate rules from your codebase patterns.
              </p>
              <div className="mt-6 flex gap-3">
                <Button
                  variant="bordered"
                  startContent={<Sparkles className="h-4 w-4" />}
                  onPress={handleAutoDiscover}
                >
                  Auto-Discover Rules
                </Button>
                <Button
                  className="bg-violet-600 text-white"
                  startContent={<Plus className="h-4 w-4" />}
                  onPress={openCreateModal}
                >
                  Create Rule
                </Button>
              </div>
            </div>
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-3">
          {rules.map((rule) => (
            <Card key={rule.id} className="border border-gray-100">
              <CardBody className="flex flex-row items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <Switch
                    size="sm"
                    isSelected={rule.is_active}
                    onValueChange={() => handleToggle(rule)}
                    color="secondary"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{rule.title}</p>
                    <p className="text-sm text-gray-500">{rule.description}</p>
                    <div className="mt-1 flex gap-2">
                      <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                        {rule.category}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 text-xs font-medium ${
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
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="light"
                    isIconOnly
                    onPress={() => openEditModal(rule)}
                  >
                    <Edit3 className="h-4 w-4 text-gray-400" />
                  </Button>
                  <Button
                    size="sm"
                    variant="light"
                    isIconOnly
                    onPress={() => handleDelete(rule.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-400" />
                  </Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="2xl">
        <ModalContent>
          <ModalHeader>
            {editingRule ? "Edit Rule" : "Create New Rule"}
          </ModalHeader>
          <ModalBody className="gap-4">
            <Input
              label="Rule Title"
              placeholder="e.g., Always use TypeScript strict mode"
              value={form.title}
              onValueChange={(v) => setForm({ ...form, title: v })}
            />
            <Textarea
              label="Description"
              placeholder="Describe what this rule enforces..."
              value={form.description}
              onValueChange={(v) => setForm({ ...form, description: v })}
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Category"
                selectedKeys={[form.category]}
                onSelectionChange={(keys) =>
                  setForm({ ...form, category: Array.from(keys)[0] })
                }
              >
                {categories.map((c) => (
                  <SelectItem key={c.value}>{c.label}</SelectItem>
                ))}
              </Select>
              <Select
                label="Severity"
                selectedKeys={[form.severity]}
                onSelectionChange={(keys) =>
                  setForm({ ...form, severity: Array.from(keys)[0] })
                }
              >
                {severities.map((s) => (
                  <SelectItem key={s.value}>{s.label}</SelectItem>
                ))}
              </Select>
            </div>
            <Textarea
              label="Pattern (optional)"
              placeholder="Regex or glob pattern to match..."
              value={form.pattern}
              onValueChange={(v) => setForm({ ...form, pattern: v })}
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="light" onPress={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-violet-600 text-white"
              onPress={handleSave}
              isLoading={saving}
              isDisabled={!form.title}
            >
              {editingRule ? "Update Rule" : "Create Rule"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
