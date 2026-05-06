-- Supabase Schema for EXPLORE MENU eCommerce

-- 1. Create Products Table
CREATE TABLE public.products (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name TEXT NOT NULL,
    price NUMERIC NOT NULL,
    description TEXT NOT NULL,
    category TEXT,
    image TEXT,
    video_link TEXT,
    timer_minutes INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Orders Table
CREATE TABLE public.orders (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    amount NUMERIC NOT NULL,
    status TEXT DEFAULT 'pending',
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Reviews Table
CREATE TABLE public.reviews (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    author TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title TEXT NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create Settings Table (Singleton)
CREATE TABLE public.settings (
    id TEXT PRIMARY KEY DEFAULT 'global-settings',
    website_name TEXT NOT NULL DEFAULT 'EXPLORE MENU',
    logo TEXT,
    about_story TEXT,
    admin_password TEXT NOT NULL DEFAULT 'Abu Nasir',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insert the default settings row
INSERT INTO public.settings (id, website_name, about_story, admin_password)
VALUES (
    'global-settings',
    'EXPLORE MENU',
    'EXPLORE MENU delivers premium, affordable fragrances tailored to your personality and lifestyle. We believe that a great scent is more than just a fragrance—it is an invisible extension of who you are, making every entrance memorable and every exit unforgettable.',
    'Abu Nasir'
) ON CONFLICT (id) DO NOTHING;

-- 5. Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

-- 6. Setup Basic Security Policies
-- (Note: For a fully production-ready system with Supabase Auth, you would restrict INSERT/UPDATE/DELETE to authenticated admins. 
-- For now, these policies are set to allow operations so the existing Express server can interact with the DB directly using the service role key).

-- Products: Everyone can read, Admin/Server can manage
CREATE POLICY "Enable read access for all users on products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Enable insert for all users on products" ON public.products FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all users on products" ON public.products FOR UPDATE USING (true);
CREATE POLICY "Enable delete for all users on products" ON public.products FOR DELETE USING (true);

-- Orders: Everyone can insert, Admin/Server can manage and read all
CREATE POLICY "Enable insert for all users" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable read/update for all users" ON public.orders FOR SELECT USING (true);
CREATE POLICY "Enable update for all users on orders" ON public.orders FOR UPDATE USING (true);

-- Reviews: Everyone can read and insert, Admin can delete
CREATE POLICY "Enable read access for all users on reviews" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Enable insert for all users on reviews" ON public.reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable delete for all users on reviews" ON public.reviews FOR DELETE USING (true);

-- Settings: Everyone can read, Admin can update
CREATE POLICY "Enable read access for all users on settings" ON public.settings FOR SELECT USING (true);
CREATE POLICY "Enable update for all users on settings" ON public.settings FOR UPDATE USING (true);
