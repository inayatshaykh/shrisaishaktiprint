# Supabase Setup Guide — Shri Sai Shakti Print

## Why Supabase?
Free tier: 500 MB database, 1 GB file storage, 50K active users/month.
Stores: enquiries, products, categories, clients — replaces localStorage.

---

## Step 1 — Create Your Supabase Project

1. Go to https://supabase.com and sign up free
2. Click "New Project"
3. Project name: `shrisaishaktiprint`
4. Database password: (save this somewhere safe)
5. Region: Asia (Singapore) — closest to Noida
6. Click "Create new project" — takes ~2 minutes

---

## Step 2 — Run This SQL to Create Tables

Go to your project → SQL Editor → paste and run:

```sql
-- Enquiries table
CREATE TABLE enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  product TEXT,
  quantity TEXT,
  required_date TEXT,
  message TEXT,
  status TEXT DEFAULT 'new'
);

-- Products table
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT,
  category TEXT,
  description TEXT,
  image TEXT,
  active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 1,
  options JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT,
  display_order INT DEFAULT 1
);

-- Clients table
CREATE TABLE clients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT,
  active BOOLEAN DEFAULT TRUE
);

-- Enable public read on products, categories, clients
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read products" ON products FOR SELECT USING (TRUE);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (TRUE);
CREATE POLICY "Public read clients" ON clients FOR SELECT USING (TRUE);
CREATE POLICY "Anyone can insert enquiries" ON enquiries FOR INSERT WITH CHECK (TRUE);
```

---

## Step 3 — Get Your API Keys

1. Go to Project Settings → API
2. Copy:
   - **Project URL**: `https://xxxx.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

---

## Step 4 — Add Keys to the Website

Open `js/supabase-config.js` and fill in:

```js
var SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
var SUPABASE_KEY = 'YOUR_ANON_KEY';
```

---

## Step 5 — Test

Submit the enquiry form on the website.
Check Supabase → Table Editor → enquiries — the row should appear.

---

## File Storage (for product images later)

1. Supabase → Storage → New bucket: `product-images` (public)
2. Upload images there
3. Use the public URL in product image fields
