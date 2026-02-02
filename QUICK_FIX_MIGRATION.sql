-- ========================================
-- CRITICAL: Run this in Supabase SQL Editor
-- This will fix all 404 errors
-- ========================================

-- Create warehouses table
CREATE TABLE IF NOT EXISTS public.warehouses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  address JSONB NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  postal_code TEXT,
  phone TEXT,
  email TEXT,
  manager_name TEXT,
  capacity_sqft DECIMAL(10,2),
  current_utilization DECIMAL(5,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  services TEXT[] DEFAULT '{}',
  operating_hours JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create analytics table
CREATE TABLE IF NOT EXISTS public.analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL CHECK (event_type IN ('shipment_created', 'shipment_delivered', 'user_registered', 'quote_requested', 'payment_completed')),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  shipment_id UUID REFERENCES public.shipments(id) ON DELETE SET NULL,
  event_data JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create invoices table
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  invoice_number TEXT NOT NULL UNIQUE,
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue', 'cancelled')),
  subtotal DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  billing_address JSONB,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('shipment_update', 'payment_reminder', 'system_alert', 'promotion', 'general')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  is_read BOOLEAN DEFAULT false,
  action_url TEXT,
  action_text TEXT,
  metadata JSONB,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create documents table
CREATE TABLE IF NOT EXISTS public.documents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL CHECK (document_type IN ('bill_of_lading', 'commercial_invoice', 'packing_list', 'certificate_of_origin', 'customs_declaration', 'insurance', 'other')),
  title TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size DECIMAL(10,2),
  mime_type TEXT,
  uploaded_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.warehouses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- Basic RLS Policies
CREATE POLICY "Everyone can view active warehouses" ON public.warehouses FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage warehouses" ON public.warehouses FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can view all analytics" ON public.analytics FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "System can insert analytics" ON public.analytics FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view their own invoices" ON public.invoices FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all invoices" ON public.invoices FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can view their own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all notifications" ON public.notifications FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can view documents for their shipments" ON public.documents FOR SELECT USING (EXISTS (SELECT 1 FROM public.shipments WHERE shipments.id = documents.shipment_id AND shipments.user_id = auth.uid()));
CREATE POLICY "Admins can view all documents" ON public.documents FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_warehouses_active ON public.warehouses(is_active);
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON public.analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON public.analytics(created_at);
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON public.invoices(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_documents_shipment_id ON public.documents(shipment_id);

-- Insert sample data for testing
INSERT INTO public.warehouses (name, code, address, city, country, postal_code, phone, email, manager_name, capacity_sqft, current_utilization, services) VALUES
('Los Angeles Distribution Center', 'LAX-001', '{"street": "1234 Commerce Way", "city": "Los Angeles", "state": "CA"}', 'Los Angeles', 'United States', '90001', '+1-555-0123', 'lax.manager@freightease.com', 'John Smith', 500000, 75.5, ARRAY['storage', 'cross_docking', 'fulfillment']),
('New York Regional Hub', 'NYC-002', '{"street": "567 Logistics Blvd", "city": "New York", "state": "NY"}', 'New York', 'United States', '10001', '+1-555-0124', 'nyc.manager@freightease.com', 'Sarah Johnson', 750000, 82.3, ARRAY['storage', 'customs_brokerage', 'freight_forwarding']),
('Shanghai Gateway', 'SHA-003', '{"street": "890 Port Avenue", "city": "Shanghai", "district": "Pudong"}', 'Shanghai', 'China', '200000', '+86-21-1234-5678', 'sha.manager@freightease.com', 'Wei Chen', 1000000, 91.2, ARRAY['storage', 'international_freight', 'customs_clearance']);

INSERT INTO public.notifications (user_id, title, message, type, priority, is_read, action_url, action_text) VALUES
('00000000-0000-0000-0000-000000000000', 'System Setup Complete', 'All database tables have been created successfully!', 'system_alert', 'high', false, '/admin', 'View Dashboard'),
('00000000-0000-0000-0000-000000000000', 'Welcome to FreightEase', 'Your logistics management system is ready to use.', 'general', 'medium', false, '/dashboard', 'Get Started');

INSERT INTO public.analytics (event_type, event_data) VALUES
('system_initialized', '{"tables_created": 5, "timestamp": "' || NOW() || '"}'),
('user_registered', '{"source": "system_setup"}');

-- Success message
SELECT 'Migration completed successfully! All tables created with sample data.' as status;
