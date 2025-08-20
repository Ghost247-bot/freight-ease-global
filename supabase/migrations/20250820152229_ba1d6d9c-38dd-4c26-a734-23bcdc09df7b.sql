-- Fix function search path security warning
-- Update the function to have a proper search_path setting for security

CREATE OR REPLACE FUNCTION public.get_shipment_by_tracking(tracking_num TEXT)
RETURNS TABLE (
    id UUID,
    tracking_number TEXT,
    origin TEXT,
    destination TEXT,
    service_type TEXT,
    status TEXT,
    description TEXT,
    weight NUMERIC,
    dimensions JSONB,
    estimated_delivery DATE,
    actual_delivery DATE,
    created_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ
) 
LANGUAGE SQL
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
    SELECT 
        s.id,
        s.tracking_number,
        s.origin,
        s.destination,
        s.service_type,
        s.status,
        s.description,
        s.weight,
        s.dimensions,
        s.estimated_delivery,
        s.actual_delivery,
        s.created_at,
        s.updated_at
    FROM public.shipments s 
    WHERE s.tracking_number = get_shipment_by_tracking.tracking_num;
$$;