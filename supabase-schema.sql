-- ============================================================
-- GLN (Glow Like Nothing) — Supabase Database Schema Setup
-- ============================================================
-- INSTRUCTIONS:
-- 1. Open your Supabase Project Dashboard (https://supabase.com).
-- 2. Go to the "SQL Editor" tab on the left sidebar.
-- 3. Click "New Query", paste this entire script, and click "Run".
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- 1. TABLES CREATION
-- ─────────────────────────────────────────────────────────────

-- User Profiles (linked to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  area TEXT, -- 'Inside Dhaka' or 'Outside Dhaka'
  skin_type TEXT, -- Dry, Oily, Acne-Prone, Sensitive, Combination, Normal
  skin_concerns TEXT[], -- ['Acne', 'Aging', 'Brightening', etc.]
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Products Catalog
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY, -- PROD-001, PROD-002, etc.
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  category TEXT NOT NULL, -- sunscreen, cleanser, serum, essence, toner, lip, hair
  volume TEXT,
  price NUMERIC(10, 2) NOT NULL, -- Selling Price (BDT)
  cost NUMERIC(10, 2) NOT NULL, -- Sourcing Cost (BDT)
  stock INTEGER DEFAULT 10 NOT NULL,
  description TEXT,
  ingredients TEXT,
  benefits TEXT,
  skin_type_suitability TEXT,
  image_url TEXT,
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Orders Database
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY, -- ORD-1001, ORD-1002, etc.
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL, -- references logged in user, or NULL for guests
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  area TEXT NOT NULL, -- 'Inside Dhaka' or 'Outside Dhaka'
  product_id TEXT NOT NULL REFERENCES public.products(id),
  quantity INTEGER DEFAULT 1 NOT NULL,
  total_price NUMERIC(10, 2) NOT NULL,
  delivery_charge NUMERIC(10, 2) NOT NULL,
  payment_method TEXT NOT NULL, -- bKash, Nagad, Bank Transfer, COD
  payment_reference TEXT, -- Transaction ID
  payment_screenshot_url TEXT, -- Link to Supabase Storage screenshot
  courier_partner TEXT DEFAULT 'Steadfast' NOT NULL, -- Steadfast, Pathao, REDX
  order_status TEXT DEFAULT 'Pending' NOT NULL, -- Pending, Confirmed, Shipped, Delivered, Returned
  customer_status TEXT DEFAULT 'New' NOT NULL, -- New, Recurring
  notes TEXT
);

-- Enable Realtime for orders and products (optional, for real-time dashboard)
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;

-- ─────────────────────────────────────────────────────────────
-- 2. AUTOMATIC PROFILE SYNC ON SIGN UP
-- ─────────────────────────────────────────────────────────────

-- Create a function that handles new signup profile insertion
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, phone, address, area)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', ''),
    COALESCE(new.raw_user_meta_data->>'phone', ''),
    COALESCE(new.raw_user_meta_data->>'address', ''),
    COALESCE(new.raw_user_meta_data->>'area', 'Inside Dhaka')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to run handle_new_user function on new user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─────────────────────────────────────────────────────────────
-- 3. ROW LEVEL SECURITY (RLS) POLICIES
-- ─────────────────────────────────────────────────────────────

-- Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Products Policies: Anyone can read, only admin can write
CREATE POLICY "Allow public read access to products" ON public.products
  FOR SELECT USING (true);

CREATE POLICY "Allow admin write access to products" ON public.products
  FOR ALL USING (auth.role() = 'service_role' OR auth.jwt()->>'email' = 'admin@gln.co');

-- Profiles Policies: Users can read/write their own, admin can do everything
CREATE POLICY "Users can read own profiles" ON public.user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profiles" ON public.user_profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admin can access all profiles" ON public.user_profiles
  FOR ALL USING (auth.role() = 'service_role' OR auth.jwt()->>'email' = 'admin@gln.co');

-- Orders Policies: Users can read own orders, anyone can create (for guest checkout), admin can manage
CREATE POLICY "Users can read own orders" ON public.orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Allow public inserts (guest checkout)" ON public.orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin can manage all orders" ON public.orders
  FOR ALL USING (auth.role() = 'service_role' OR auth.jwt()->>'email' = 'admin@gln.co');

-- ─────────────────────────────────────────────────────────────
-- 4. SEED PRODUCTS DATA (The 16 Core SKUs)
-- ─────────────────────────────────────────────────────────────

INSERT INTO public.products (id, name, brand, category, volume, price, cost, stock, description, ingredients, benefits, skin_type_suitability, tags, image_url)
VALUES
  ('PROD-001', 'Salicylic Acid Daily Gentle Cleanser', 'COSRX', 'cleanser', '150ml', 1290.00, 820.00, 15, 'BHA-powered cleanser dissolves pore congestion, controls excess sebum, and gently exfoliates to fight acne.', 'Salicylic Acid 0.5%', 'Acne Control, Exfoliation', 'Oily, Acne-Prone', ARRAY['Acne-Prone', 'Oily Skin', 'Salicylic Acid'], '/images/prod-001.png'),
  ('PROD-002', 'Kind to Skin Moisturising Facial Wash', 'Simple', 'cleanser', '150ml', 980.00, 620.00, 20, '100% soap-free face wash packed with skin-loving vitamins. Gently cleanses without stripping natural moisture.', 'Pro-Vitamin B5, Vitamin E', 'Hydration, Gentle Cleansing', 'All Skin Types, Sensitive', ARRAY['Sensitive Skin', 'Hydrating', 'Fragrance-Free'], '/images/prod-002.png'),
  ('PROD-003', 'Foaming Facial Cleanser', 'CeraVe', 'cleanser', '236ml', 1850.00, 1250.00, 12, 'Dermatologist-recommended formula with 3 essential ceramides, hyaluronic acid, and niacinamide to restore skin barrier.', 'Ceramides, Hyaluronic Acid, Niacinamide', 'Barrier Repair, Hydration', 'Normal to Oily', ARRAY['Normal to Oily', 'Barrier Repair', 'Ceramides'], '/images/prod-003.png'),
  ('PROD-004', 'Low pH Good Morning Gel Cleanser', 'COSRX', 'cleanser', '150ml', 1190.00, 780.00, 18, 'Slightly acidic pH 5.5 cleanser with tea tree oil and natural BHA to refine skin texture and soothe breakouts.', 'Tea Tree Oil, BHA', 'pH Balancing, Gentle Cleansing', 'All Skin Types', ARRAY['All Skin Types', 'pH Balanced', 'Tea Tree'], '/images/prod-004.png'),
  ('PROD-005', 'Niacinamide 10% + Zinc 1%', 'The Ordinary', 'serum', '30ml', 1150.00, 720.00, 25, 'High-strength blemish and oil control formula that targets congestion, controls sebum production, and tightens pores.', 'Niacinamide 10%, Zinc PCA 1%', 'Brightening, Sebum Control', 'Oily, Combination', ARRAY['Oily Skin', 'Pore Care', 'Brightening'], '/images/prod-005.png'),
  ('PROD-006', 'Dark Spot Correcting Glow Serum', 'AXIS-Y', 'serum', '50ml', 1690.00, 1120.00, 10, '5% Niacinamide and plant-derived Squalane serum that fades dark spots, brightens skin tone, and locks in deep hydration.', 'Niacinamide 5%, Squalane', 'Brightening, Dark Spot Fading', 'All Skin Types', ARRAY['All Skin Types', 'Dark Spots', 'Glow'], '/images/prod-006.png'),
  ('PROD-007', 'Multi-Peptide Serum for Hair Density', 'The Ordinary', 'hair', '60ml', 1450.00, 950.00, 8, 'Concentrated serum formulated with Redensyl, Procapil, and CAPIXYL to promote thicker, denser, and healthier-looking hair.', 'Redensyl, Procapil, Biotin', 'Hair Density, Health', 'All Scalp Types', ARRAY['All Hair Types', 'Density', 'Scalp Care'], '/images/prod-007.png'),
  ('PROD-008', 'Glycolic Acid 7% Toning Solution', 'The Ordinary', 'toner', '240ml', 1290.00, 850.00, 15, 'Mild exfoliating toner that refines skin texture, improves clarity, and boosts radiance with 7% glycolic acid.', 'Glycolic Acid 7%', 'Exfoliation, Brightening', 'All Skin Types (Except Sensitive)', ARRAY['Exfoliating', 'Brightening', 'Body Care'], '/images/prod-008.png'),
  ('PROD-009', 'Advanced Snail 96 Mucin Power Essence', 'COSRX', 'essence', '100ml', 1550.00, 1050.00, 30, 'Cult-classic essence containing 96.3% snail secretion filtrate to deeply repair skin, fade post-acne marks, and hydrate.', 'Snail Secretion Filtrate 96%', 'Hydration, Skin Repair', 'All Skin Types', ARRAY['All Skin Types', 'Barrier Repair', 'Iconic Product'], '/images/prod-009.png'),
  ('PROD-010', 'Active Milk (Gold)', 'Omi Brotherhood', 'sunscreen', '30ml', 990.00, 620.00, 15, 'Super water-proof, matte finish sunscreen milk. Perfect for sports and outdoor humidity with high UV filters.', 'Zinc Oxide, Titanium Dioxide', 'Sun Protection, Waterproof', 'All Skin Types', ARRAY['Oily Skin', 'Matte Finish', 'Waterproof'], '/images/prod-010.png'),
  ('PROD-011', 'All-Around Safe Block Soft Finish Sun Milk', 'MISSHA', 'sunscreen', '70ml', 1290.00, 850.00, 10, 'Double-layer UV blocking system that provides a soft, matte finish while slightly toning up and evening skin complexion.', 'Silica, Antozone-Rose', 'Sun Protection, Tone Up', 'Oily, Combination', ARRAY['Combination Skin', 'Matte Finish', 'Tone Up'], '/images/prod-011.png'),
  ('PROD-012', 'Intensive UV Sunblock Cream', '3W Clinic', 'sunscreen', '70ml', 620.00, 380.00, 20, 'Moisturizing sunscreen that protects skin from UVA and UVB rays while keeping it hydrated with aloe leaf extract.', 'Aloe Barbadensis Leaf Extract', 'Sun Protection, Hydration', 'Dry, Normal', ARRAY['All Skin Types', 'Budget Pick', 'Moisturizing'], '/images/prod-012.png'),
  ('PROD-013', 'UV Aqua Rich Watery Essence', 'Biore', 'sunscreen', '50g', 1420.00, 920.00, 25, 'World-famous water-like gel texture. Invisible protection, zero white cast, and ultra-comfortable under makeup.', 'Hyaluronic Acid, Royal Jelly', 'Sun Protection, Hydration', 'All Skin Types', ARRAY['All Skin Types', 'Lightweight', 'No White Cast'], '/images/prod-013.png'),
  ('PROD-014', 'Watermelon Glow SPF 50+ PA++++', 'Dot & Key', 'sunscreen', '50g', 1290.00, 820.00, 12, 'Water-light gel sunscreen loaded with watermelon extract and hyaluronic acid for an instant dewy, fresh skin glow.', 'Watermelon Extract, UV Filters', 'Sun Protection, Glow', 'All Skin Types', ARRAY['All Skin Types', 'Dewy Glow', 'Cooling Gel'], '/images/prod-014.png'),
  ('PROD-015', 'Ceramide Lip Balm', 'WishCare', 'lip', '10g', 620.00, 380.00, 15, 'SPF 50 tinted lip balm enriched with ceramides and kojic acid to protect lips, lighten pigmentation, and repair cracks.', 'Ceramides, Shea Butter', 'Hydration, Barrier Repair', 'All Skin Types', ARRAY['Tinted Lip Care', 'SPF 50', 'Ceramides'], '/images/prod-015.png'),
  ('PROD-016', 'Lip Sleeping Mask', 'Laneige', 'lip', '20g', 1750.00, 1150.00, 20, 'Overnight lip mask that melts away dead skin cells and infuses lips with moisture, leaving them soft and plump.', 'Berry Fruit Complex, Vitamin C', 'Hydration, Exfoliation', 'All Skin Types', ARRAY['Overnight Care', 'Moisturizing', 'Berry Extract'], '/images/prod-016.png')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  category = EXCLUDED.category,
  volume = EXCLUDED.volume,
  price = EXCLUDED.price,
  cost = EXCLUDED.cost,
  stock = EXCLUDED.stock,
  description = EXCLUDED.description,
  ingredients = EXCLUDED.ingredients,
  benefits = EXCLUDED.benefits,
  skin_type_suitability = EXCLUDED.skin_type_suitability,
  tags = EXCLUDED.tags,
  image_url = EXCLUDED.image_url;
