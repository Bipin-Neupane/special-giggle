-- Create tables for ebooks platform
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Ebooks table
CREATE TABLE ebooks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  cover_image_url TEXT,
  sample_file_url TEXT,
  pdf_file_url TEXT,
  epub_file_url TEXT,
  mobi_file_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT NOT NULL,
  ebook_id UUID REFERENCES ebooks(id) ON DELETE RESTRICT,
  payment_provider TEXT NOT NULL CHECK (payment_provider IN ('stripe', 'paddle', 'paypal')),
  payment_id TEXT,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  download_token TEXT UNIQUE NOT NULL,
  download_count INTEGER DEFAULT 0,
  download_expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Support tickets table
CREATE TABLE support_tickets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE ebooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

-- RLS Policies for ebooks (public read)
CREATE POLICY "Public can view ebooks" ON ebooks
  FOR SELECT USING (true);

-- RLS Policies for orders (admin only for now, since guest checkout)
CREATE POLICY "Admin can view all orders" ON orders
  FOR ALL USING (auth.role() = 'service_role');

-- RLS Policies for support tickets (public insert, admin read)
CREATE POLICY "Public can insert support tickets" ON support_tickets
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin can view all support tickets" ON support_tickets
  FOR ALL USING (auth.role() = 'service_role');

-- Function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_ebooks_updated_at BEFORE UPDATE ON ebooks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();