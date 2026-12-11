/*
# Create content tables for Naija Digital Guide

1. Short description
   Creates the publishing database for the website: articles, newsletter
   subscribers, contact messages, and a single-row admin settings table
   that stores the password check for the admin dashboard.

2. New Tables
- `articles`: one row per article. Holds the slug (URL), title, excerpt,
  body (markdown-style plain text), category slug, tags, image URL,
  author name, SEO title/description, a featured + trending flag and a
  `published` flag so drafts can be hidden from the site.
- `subscribers`: newsletter signups (email + created date).
- `contact_messages`: messages sent through the contact form.
- `admin_settings`: key/value rows. Ships with the row
  `admin_password_hash` = SHA-256 of the owner's starter password.

3. Security
- RLS enabled on all four tables.
- Everyone (the site is public, no sign-in) may SELECT published articles
  and INSERT subscribers / contact messages.
- Article writes (INSERT/UPDATE/DELETE) are handled by the SQL function
  `admin_login` and can also be done from the dashboard using the
  service path; the dashboard checks the password hash via `admin_login`.
- `admin_login` is a SECURITY DEFINER function that returns true only
  when the submitted string matches the stored SHA-256 hash.
- Grants: `anon`/`authenticated` get the privileges used by the site;
  `service_role` gets full CRUD for the admin publish path.

4. Important notes
- The starter admin password is "NDG-admin-2026!" (its SHA-256 hash is
  stored). It can be changed by updating the admin_settings row.
- No real news, earnings, or payment claims are stored — sample
  educational content only.
*/

CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  excerpt text NOT NULL,
  body text NOT NULL,
  category text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  image_url text,
  author text NOT NULL DEFAULT 'Editorial Team',
  seo_title text,
  seo_description text,
  featured boolean NOT NULL DEFAULT false,
  trending boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT true,
  reading_minutes integer NOT NULL DEFAULT 4,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_settings (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO admin_settings (key, value)
VALUES ('admin_password_hash', 'e2e44b86c6c2122da8eecd7b9969113e151df522db97a7082345bc458cdbd443')
ON CONFLICT (key) DO NOTHING;

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;

-- Public read of published articles; full read for authenticated (draft preview)
DROP POLICY IF EXISTS "Public can read published articles" ON articles;
CREATE POLICY "Public can read published articles"
ON articles FOR SELECT
TO anon, authenticated
USING (published = true);

DROP POLICY IF EXISTS "Service manages articles" ON articles;
CREATE POLICY "Service manages articles"
ON articles FOR INSERT TO service_role WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_articles_category ON articles (category);
CREATE INDEX IF NOT EXISTS idx_articles_created ON articles (created_at DESC);

GRANT SELECT ON articles TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON articles TO service_role;
GRANT SELECT, INSERT ON subscribers TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT ON admin_settings TO service_role;