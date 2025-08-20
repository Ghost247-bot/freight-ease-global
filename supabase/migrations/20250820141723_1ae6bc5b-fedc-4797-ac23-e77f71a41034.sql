-- Drop the existing check constraint that's blocking 'created' status
ALTER TABLE public.shipments DROP CONSTRAINT IF EXISTS shipments_status_check;

-- Add a new check constraint that includes all valid status values
ALTER TABLE public.shipments 
ADD CONSTRAINT shipments_status_check 
CHECK (status IN ('created', 'pending', 'processing', 'in_transit', 'delivered', 'cancelled'));