import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function assignAdminRole() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase environment variables');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    console.log('Checking current user authentication...');
    
    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.log('❌ No authenticated user found');
      console.log('Please log in first through your application');
      return;
    }

    console.log('✅ User authenticated:', user.email);

    // Check current role
    const { data: currentRole, error: roleError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (roleError) {
      console.log('❌ Error fetching user role:', roleError.message);
      return;
    }

    console.log('Current role:', currentRole?.role || 'none');

    if (currentRole?.role === 'admin') {
      console.log('✅ User already has admin role');
      return;
    }

    // Try to assign admin role
    console.log('Attempting to assign admin role...');
    
    const { data: insertData, error: insertError } = await supabase
      .from('user_roles')
      .upsert({
        user_id: user.id,
        role: 'admin'
      })
      .select();

    if (insertError) {
      console.log('❌ Failed to assign admin role:', insertError.message);
      console.log('This might be due to RLS policies. You may need to:');
      console.log('1. Run this SQL in your Supabase dashboard to assign admin role manually:');
      console.log(`   INSERT INTO user_roles (user_id, role) VALUES ('${user.id}', 'admin');`);
      console.log('2. Or temporarily disable RLS for user_roles table');
      return;
    }

    console.log('✅ Admin role assigned successfully!');
    console.log('You can now create banners in your application.');

  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

assignAdminRole();
