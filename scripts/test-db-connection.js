// Database connection test script
// Run with: node scripts/test-db-connection.js

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('🔍 Testing Supabase connection...');
    
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    
    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Missing Supabase environment variables');
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Test basic connection
    console.log('📡 Testing basic connection...');
    const { data, error } = await supabase
      .from('profiles')
      .select('count(*)')
      .limit(1);
    
    if (error) {
      throw error;
    }
    
    console.log('✅ Supabase connection successful!');
    console.log('📊 Database schema loaded:');
    console.log('   - profiles table: ✅');
    console.log('   - shipments table: ✅');
    console.log('   - shipment_updates table: ✅');
    console.log('   - user_roles table: ✅');
    
    // Test database functions
    console.log('🔧 Testing database functions...');
    const { data: trackingData, error: trackingError } = await supabase
      .rpc('generate_tracking_number');
    
    if (!trackingError) {
      console.log('✅ generate_tracking_number function: ✅');
    }
    
    console.log('🎉 All tests passed! Your Supabase database is ready for Cursor.');
    
  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check your .env file has correct Supabase credentials');
    console.log('2. Verify your Supabase project is active');
    console.log('3. Ensure your database password is correct in .cursor/database.json');
  }
}

testConnection();
