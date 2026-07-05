-- backend.sql
-- Lovable Cloud / Postgres 예시: rsvp_submissions 및 guestbook_messages 테이블 생성

CREATE TABLE IF NOT EXISTS rsvp_submissions (
  id SERIAL PRIMARY KEY,
  name TEXT,
  phone TEXT,
  attendance TEXT,
  guest_count INTEGER,
  meal_preference TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE rsvp_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY rsvp_public_policy ON rsvp_submissions FOR SELECT USING (true);
CREATE POLICY rsvp_public_insert ON rsvp_submissions FOR INSERT WITH CHECK (true);

CREATE TABLE IF NOT EXISTS guestbook_messages (
  id SERIAL PRIMARY KEY,
  author TEXT,
  content TEXT,
  color_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
ALTER TABLE guestbook_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY guestbook_public_policy ON guestbook_messages FOR SELECT USING (true);
CREATE POLICY guestbook_public_insert ON guestbook_messages FOR INSERT WITH CHECK (true);

-- NOTE: Granting access to "public" role may be needed depending on your platform.
-- For example (Supabase-style):
-- GRANT SELECT, INSERT ON rsvp_submissions TO anon;
-- GRANT SELECT, INSERT ON guestbook_messages TO anon;

-- Production note: Allowing open INSERT/SELECT is convenient for a no-auth invite site,
-- but you should consider rate-limiting, spam filtering, and moderation in production.
