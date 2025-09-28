import React, { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function BannerTest() {
  const [loading, setLoading] = useState(false);

  const testBannerCreation = async () => {
    setLoading(true);
    try {
      // Test with minimal data first
      const testData = {
        title: 'Test Banner',
        content: 'This is a test banner',
        banner_type: 'info',
        is_active: true,
        target_audience: 'all',
        priority: 0
      };

      console.log('Testing banner creation with data:', testData);

      const { data, error } = await supabase
        .from('banners')
        .insert([testData])
        .select();

      if (error) {
        console.error('Supabase error details:', error);
        toast.error(`Database error: ${error.message}`);
        return;
      }

      console.log('Banner created successfully:', data);
      toast.success('Test banner created successfully!');
    } catch (error: any) {
      console.error('Unexpected error:', error);
      toast.error(`Unexpected error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Banner Creation Test</h3>
      <Button onClick={testBannerCreation} disabled={loading}>
        {loading ? 'Testing...' : 'Test Banner Creation'}
      </Button>
    </div>
  );
}
