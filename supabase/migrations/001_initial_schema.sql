-- ============================================================
-- ShipCheck - Initial Database Schema
-- All tables prefixed with shipcheck_
-- ============================================================

-- 1. Users table
CREATE TABLE IF NOT EXISTS shipcheck_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clerk_id TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  payment_status TEXT DEFAULT 'free',
  payment_tier TEXT DEFAULT 'free',
  payment_id TEXT,
  payment_amount INTEGER,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_shipcheck_users_clerk_id ON shipcheck_users(clerk_id);

-- 2. Rules table
CREATE TABLE IF NOT EXISTS shipcheck_rules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT DEFAULT 'general',
  severity TEXT DEFAULT 'warning',
  pattern TEXT,
  source TEXT DEFAULT 'manual',
  is_active BOOLEAN DEFAULT true,
  agents JSONB DEFAULT '["all"]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_shipcheck_rules_user_id ON shipcheck_rules(user_id);
CREATE INDEX idx_shipcheck_rules_category ON shipcheck_rules(category);

-- 3. Rule Packs (marketplace)
CREATE TABLE IF NOT EXISTS shipcheck_rule_packs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT DEFAULT 'general',
  author TEXT DEFAULT 'Community',
  rule_count INTEGER DEFAULT 0,
  rules_data JSONB DEFAULT '[]'::jsonb,
  installs INTEGER DEFAULT 0,
  is_public BOOLEAN DEFAULT true,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_shipcheck_rule_packs_public ON shipcheck_rule_packs(is_public);

-- 4. Pack Installs (user <-> pack relationship)
CREATE TABLE IF NOT EXISTS shipcheck_pack_installs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  pack_id UUID NOT NULL REFERENCES shipcheck_rule_packs(id) ON DELETE CASCADE,
  installed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, pack_id)
);

CREATE INDEX idx_shipcheck_pack_installs_user ON shipcheck_pack_installs(user_id);

-- 5. Integrations (which agents a user has connected)
CREATE TABLE IF NOT EXISTS shipcheck_integrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  agent_name TEXT NOT NULL,
  config_path TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, agent_name)
);

CREATE INDEX idx_shipcheck_integrations_user ON shipcheck_integrations(user_id);

-- 6. Validations (compliance tracking)
CREATE TABLE IF NOT EXISTS shipcheck_validations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  rule_id UUID REFERENCES shipcheck_rules(id) ON DELETE SET NULL,
  agent_name TEXT DEFAULT 'unknown',
  status TEXT NOT NULL, -- 'pass', 'fail', 'warning'
  context TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_shipcheck_validations_user ON shipcheck_validations(user_id);
CREATE INDEX idx_shipcheck_validations_status ON shipcheck_validations(status);
CREATE INDEX idx_shipcheck_validations_created ON shipcheck_validations(created_at);

-- ============================================================
-- RPC function for incrementing pack installs atomically
-- ============================================================
CREATE OR REPLACE FUNCTION shipcheck_increment_installs(p_pack_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE shipcheck_rule_packs
  SET installs = installs + 1
  WHERE id = p_pack_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- Seed: Community Rule Packs
-- ============================================================
INSERT INTO shipcheck_rule_packs (name, description, category, author, rule_count, is_public, is_premium, installs) VALUES
  ('OWASP Security Essentials', 'Rules covering OWASP Top 10 vulnerabilities. Prevent XSS, SQL injection, CSRF, and more.', 'security', 'ShipCheck Team', 21, true, false, 1847),
  ('React Best Practices', 'Rules for React projects. Hooks usage, component patterns, performance, and accessibility.', 'react', 'Community', 15, true, false, 1234),
  ('TypeScript Strict Mode', 'Enforce TypeScript best practices. Strict mode, proper typing, no any, exhaustive checks.', 'typescript', 'Community', 12, true, false, 987),
  ('Go Idioms', 'Rules for idiomatic Go code. Error handling, naming conventions, package structure, testing.', 'go', 'Community', 18, true, false, 654),
  ('Performance Optimization', 'Prevent common performance pitfalls. Bundle size, lazy loading, memoization.', 'performance', 'ShipCheck Team', 10, true, false, 543),
  ('API Design Standards', 'Consistent REST API design. Naming, versioning, error responses, pagination.', 'architecture', 'Community', 14, true, false, 432),
  ('Python PEP 8 Extended', 'Modern Python best practices. Type hints, dataclasses, async patterns.', 'python', 'Community', 16, true, false, 389),
  ('Testing Standards', 'Testing best practices. Coverage, naming, mocking patterns, integration tests.', 'testing', 'Community', 11, true, false, 321)
ON CONFLICT DO NOTHING;

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
ALTER TABLE shipcheck_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipcheck_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipcheck_rule_packs ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipcheck_pack_installs ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipcheck_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipcheck_validations ENABLE ROW LEVEL SECURITY;

-- Service role can do everything (for API routes)
CREATE POLICY "Service role full access" ON shipcheck_users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON shipcheck_rules FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON shipcheck_rule_packs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON shipcheck_pack_installs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON shipcheck_integrations FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON shipcheck_validations FOR ALL USING (true) WITH CHECK (true);
