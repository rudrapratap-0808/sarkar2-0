
-- Enums
CREATE TYPE public.app_role AS ENUM ('admin', 'customer', 'worker');
CREATE TYPE public.worker_status AS ENUM ('pending', 'approved', 'rejected', 'suspended');

-- Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles self read" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "profiles self update" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);
CREATE POLICY "profiles self insert" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- Roles
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "roles self read" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Auto-create profile + customer role on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (NEW.id, NEW.raw_user_meta_data ->> 'full_name', NEW.email)
  ON CONFLICT (id) DO NOTHING;
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'customer')
  ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Worker categories
CREATE TABLE public.worker_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  name_hi TEXT,
  icon TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.worker_categories TO anon, authenticated;
GRANT ALL ON public.worker_categories TO service_role;
ALTER TABLE public.worker_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "categories public read" ON public.worker_categories FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "admin manage categories" ON public.worker_categories FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- UP districts / cities / areas
CREATE TABLE public.up_districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE public.up_cities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  district_id UUID NOT NULL REFERENCES public.up_districts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  UNIQUE (district_id, name)
);
CREATE TABLE public.up_areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city_id UUID NOT NULL REFERENCES public.up_cities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  UNIQUE (city_id, name)
);
GRANT SELECT ON public.up_districts, public.up_cities, public.up_areas TO anon, authenticated;
GRANT ALL ON public.up_districts, public.up_cities, public.up_areas TO service_role;
ALTER TABLE public.up_districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.up_cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.up_areas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "districts public read" ON public.up_districts FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "cities public read" ON public.up_cities FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "areas public read" ON public.up_areas FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin manage districts" ON public.up_districts FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin manage cities" ON public.up_cities FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin manage areas" ON public.up_areas FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Worker profiles
CREATE TABLE public.worker_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  photo_url TEXT,
  mobile TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT,
  district TEXT NOT NULL,
  city TEXT NOT NULL,
  area TEXT NOT NULL,
  address TEXT NOT NULL,
  category_id UUID REFERENCES public.worker_categories(id),
  profession TEXT NOT NULL,
  experience_years INT DEFAULT 0,
  charges TEXT,
  available_time TEXT,
  work_photos TEXT[] DEFAULT '{}',
  identity_proof_url TEXT,
  selfie_url TEXT,
  bank_details TEXT,
  upi_id TEXT,
  status worker_status NOT NULL DEFAULT 'pending',
  rating_avg NUMERIC(3,2) DEFAULT 0,
  rating_count INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.worker_profiles TO authenticated;
GRANT SELECT ON public.worker_profiles TO anon;
GRANT ALL ON public.worker_profiles TO service_role;
ALTER TABLE public.worker_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "workers public approved read" ON public.worker_profiles FOR SELECT TO anon, authenticated USING (status = 'approved');
CREATE POLICY "workers self read" ON public.worker_profiles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "workers self insert" ON public.worker_profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "workers self update" ON public.worker_profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "admin read all workers" ON public.worker_profiles FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin update all workers" ON public.worker_profiles FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin delete workers" ON public.worker_profiles FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- Reports
CREATE TABLE public.worker_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID NOT NULL REFERENCES public.worker_profiles(id) ON DELETE CASCADE,
  reporter_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reason TEXT NOT NULL,
  details TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.worker_reports TO authenticated;
GRANT SELECT ON public.worker_reports TO authenticated;
GRANT ALL ON public.worker_reports TO service_role;
ALTER TABLE public.worker_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reports self insert" ON public.worker_reports FOR INSERT TO authenticated WITH CHECK (auth.uid() = reporter_id);
CREATE POLICY "admin read reports" ON public.worker_reports FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
CREATE TRIGGER worker_profiles_updated BEFORE UPDATE ON public.worker_profiles
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();
