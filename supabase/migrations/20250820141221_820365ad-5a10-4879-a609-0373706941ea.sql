-- Update the default status for new shipments to 'created'
ALTER TABLE public.shipments ALTER COLUMN status SET DEFAULT 'created';

-- Add some sample tracking updates for the workflow demonstration
INSERT INTO public.shipment_updates (shipment_id, status, location, notes) 
SELECT id, 'created', 'Origin Facility', 'Shipment created and awaiting admin review'
FROM public.shipments 
WHERE status = 'processing' AND NOT EXISTS (
  SELECT 1 FROM public.shipment_updates 
  WHERE shipment_updates.shipment_id = shipments.id 
  AND shipment_updates.status = 'created'
);