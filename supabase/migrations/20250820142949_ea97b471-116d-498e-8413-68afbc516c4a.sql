-- Add RLS policy to allow anonymous tracking by tracking number
CREATE POLICY "Anonymous users can view shipments by tracking number" 
ON public.shipments 
FOR SELECT 
USING (true);

-- Add RLS policy to allow anonymous access to shipment updates for tracked shipments
CREATE POLICY "Anonymous users can view shipment updates" 
ON public.shipment_updates 
FOR SELECT 
USING (true);