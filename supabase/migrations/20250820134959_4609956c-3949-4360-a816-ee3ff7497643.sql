-- Add sample tracking updates for existing shipments
INSERT INTO public.shipment_updates (shipment_id, status, location, notes)
SELECT 
  s.id,
  'processing',
  'Origin Warehouse',
  'Shipment received and documented'
FROM public.shipments s
WHERE s.status = 'processing'
LIMIT 5;

INSERT INTO public.shipment_updates (shipment_id, status, location, notes)
SELECT 
  s.id,
  'in_transit',
  'Port of Shanghai',
  'Departed from origin port'
FROM public.shipments s
WHERE s.service_type = 'ocean_freight' AND s.status = 'in_transit'
LIMIT 3;

INSERT INTO public.shipment_updates (shipment_id, status, location, notes)
SELECT 
  s.id,
  'in_transit',
  'Los Angeles International Airport',
  'Arrived at destination airport'
FROM public.shipments s
WHERE s.service_type = 'air_cargo' AND s.status = 'processing'
LIMIT 2;