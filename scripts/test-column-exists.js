import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function testColumnExists() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase environment variables');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    console.log('Testing if target_user_ids column exists...');
    
    // Try to select the target_user_ids column specifically
    const { data, error } = await supabase
      .from('banners')
      .select('target_user_ids')
      .limit(1);

    if (error) {
      if (error.message.includes('target_user_ids')) {
        console.log('❌ target_user_ids column does not exist');
        console.log('You need to run the migration SQL in your Supabase dashboard');
        console.log('See scripts/manual-migration-instructions.md for details');
      } else {
        console.log('❌ Other error:', error.message);
      }
      return;
    }

    console.log('✅ target_user_ids column exists!');
    console.log('The banner table schema is correct.');

    // Test inserting a banner with target_user_ids
    const testBanner = {
      title: 'Column Test Banner',
      content: 'Testing target_user_ids column',
      banner_type: 'info',
      is_active: true,
      target_audience: 'specific_users',
      target_user_ids: ['00000000-0000-0000-0000-000000000000'],
      priority: 0
    };

    const { data: insertData, error: insertError } = await supabase
      .from('banners')
      .insert([testBanner])
      .select();

    if (insertError) {
      console.log('❌ Insert failed (likely due to RLS policies):', insertError.message);
      console.log('This is expected if you are not authenticated as an admin user.');
    } else {
      console.log('✅ Insert successful! Column is working correctly.');
      
      // Clean up test banner
      if (insertData && insertData[0]) {
        await supabase
          .from('banners')
          .delete()
          .eq('id', insertData[0].id);
        console.log('🧹 Cleaned up test banner');
      }
    }

  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

testColumnExists();
