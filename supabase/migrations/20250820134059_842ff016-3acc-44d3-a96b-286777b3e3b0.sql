-- Create shipments table
CREATE TABLE public.shipments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tracking_number TEXT NOT NULL UNIQUE,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  service_type TEXT NOT NULL CHECK (service_type IN ('ocean_freight', 'air_cargo', 'ground_transport')),
  status TEXT NOT NULL DEFAULT 'processing' CHECK (status IN ('processing', 'in_transit', 'delivered', 'cancelled')),
  description TEXT,
  weight DECIMAL(10,2),
  dimensions JSONB,
  estimated_delivery DATE,
  actual_delivery DATE,
  cost DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create shipment_updates table for tracking history
CREATE TABLE public.shipment_updates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  location TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipment_updates ENABLE ROW LEVEL SECURITY;

-- RLS Policies for shipments
CREATE POLICY "Users can view their own shipments" 
ON public.shipments 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own shipments" 
ON public.shipments 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own shipments" 
ON public.shipments 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all shipments" 
ON public.shipments 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage all shipments" 
ON public.shipments 
FOR ALL 
USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for shipment_updates
CREATE POLICY "Users can view updates for their shipments" 
ON public.shipment_updates 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.shipments 
    WHERE shipments.id = shipment_updates.shipment_id 
    AND shipments.user_id = auth.uid()
  )
);

CREATE POLICY "Admins can view all shipment updates" 
ON public.shipment_updates 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can create shipment updates" 
ON public.shipment_updates 
FOR INSERT 
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Function to generate tracking numbers
CREATE OR REPLACE FUNCTION public.generate_tracking_number()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  prefix TEXT := 'FE';
  year_suffix TEXT := EXTRACT(YEAR FROM NOW())::TEXT;
  random_part TEXT;
  tracking_num TEXT;
  exists_check BOOLEAN;
BEGIN
  LOOP
    -- Generate random 6-digit number
    random_part := LPAD((FLOOR(RANDOM() * 999999)::INT)::TEXT, 6, '0');
    tracking_num := prefix || '-' || year_suffix || '-' || random_part;
    
    -- Check if tracking number already exists
    SELECT EXISTS(SELECT 1 FROM public.shipments WHERE tracking_number = tracking_num) INTO exists_check;
    
    -- If it doesn't exist, return it
    IF NOT exists_check THEN
      RETURN tracking_num;
    END IF;
  END LOOP;
END;
$$;

-- Trigger to auto-generate tracking numbers
CREATE OR REPLACE FUNCTION public.set_tracking_number()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.tracking_number IS NULL OR NEW.tracking_number = '' THEN
    NEW.tracking_number := public.generate_tracking_number();
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_shipment_tracking_number
  BEFORE INSERT ON public.shipments
  FOR EACH ROW
  EXECUTE FUNCTION public.set_tracking_number();

-- Trigger for updated_at
CREATE TRIGGER update_shipments_updated_at
  BEFORE UPDATE ON public.shipments
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for shipments
ALTER TABLE public.shipments REPLICA IDENTITY FULL;
ALTER TABLE public.shipment_updates REPLICA IDENTITY FULL;

-- Add tables to realtime publication
ALTER publication supabase_realtime ADD TABLE public.shipments;
ALTER publication supabase_realtime ADD TABLE public.shipment_updates;

-- Insert some sample data for testing
INSERT INTO public.shipments (user_id, origin, destination, service_type, status, description, weight, cost, estimated_delivery) 
SELECT 
  auth.uid(),
  'Shanghai, China',
  'Los Angeles, USA',
  'ocean_freight',
  'in_transit',
  'Electronics shipment',
  2500.00,
  1250.00,
  CURRENT_DATE + INTERVAL '15 days'
WHERE auth.uid() IS NOT NULL;

INSERT INTO public.shipments (user_id, origin, destination, service_type, status, description, weight, cost, estimated_delivery) 
SELECT 
  auth.uid(),
  'London, UK',
  'New York, USA',
  'air_cargo',
  'processing',
  'Fashion goods',
  150.00,
  450.00,
  CURRENT_DATE + INTERVAL '3 days'
WHERE auth.uid() IS NOT NULL;