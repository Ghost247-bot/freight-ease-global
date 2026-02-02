import { createClient } from '@supabase/supabase-js';

// Test database connection and banner table
async function testBannerSchema() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase environment variables');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    console.log('Testing banner table schema...');

    // Test 1: Check if table exists and get structure
    const { data: tableInfo, error: tableError } = await supabase
      .from('banners')
      .select('*')
      .limit(0);

    if (tableError) {
      console.error('Table access error:', tableError);
      return;
    }

    console.log('✅ Banner table is accessible');

    // Test 2: Try to insert a minimal banner
    const testBanner = {
      title: 'Schema Test Banner',
      content: 'Testing database schema',
      banner_type: 'info',
      is_active: true,
      target_audience: 'all',
      priority: 0
    };

    const { data: insertData, error: insertError } = await supabase
      .from('banners')
      .insert([testBanner])
      .select();

    if (insertError) {
      console.error('❌ Insert error:', insertError);
      return;
    }

    console.log('✅ Banner insert successful:', insertData);

    // Test 3: Try to insert with specific users
    const testBannerWithUsers = {
      title: 'User-Specific Test Banner',
      content: 'Testing specific user targeting',
      banner_type: 'info',
      is_active: true,
      target_audience: 'specific_users',
      target_user_ids: ['00000000-0000-0000-0000-000000000000'], // dummy UUID
      priority: 0
    };

    const { data: insertData2, error: insertError2 } = await supabase
      .from('banners')
      .insert([testBannerWithUsers])
      .select();

    if (insertError2) {
      console.error('❌ Insert with users error:', insertError2);
      return;
    }

    console.log('✅ Banner with users insert successful:', insertData2);

    // Clean up test data
    await supabase.from('banners').delete().in('id', [
      insertData[0].id,
      insertData2[0].id
    ]);

    console.log('✅ Test completed successfully - all schema validations passed');

  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

testBannerSchema();
