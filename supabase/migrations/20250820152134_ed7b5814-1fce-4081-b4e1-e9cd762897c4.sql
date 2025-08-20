-- Fix critical security vulnerability: Remove overly permissive anonymous access policy
-- and replace with a more secure approach

-- First, drop the dangerous anonymous policy that allows viewing all shipments
DROP POLICY IF EXISTS "Anonymous users can view shipments by tracking number" ON public.shipments;

-- Create a security definer function for anonymous tracking lookup
-- This function only returns specific fields and only when a tracking number is provided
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

-- Grant execute permission on the function to anonymous users
GRANT EXECUTE ON FUNCTION public.get_shipment_by_tracking(TEXT) TO anon;

-- Note: The shipment_updates table already has proper policies for anonymous access
-- that only allow viewing updates for shipments that are accessible

-- Add comment to document the security fix
COMMENT ON FUNCTION public.get_shipment_by_tracking(TEXT) IS 
'Security definer function to allow anonymous users to lookup shipments by tracking number only. Replaces overly permissive RLS policy that exposed all shipment data.';