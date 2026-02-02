import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
import dotenv from 'dotenv';
dotenv.config();

async function applyBannerMigration() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase environment variables');
    console.log('Make sure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are set in .env');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    console.log('Testing database connection...');
    
    // First, let's check if the banners table exists and what columns it has
    const { data: tableInfo, error: tableError } = await supabase
      .from('banners')
      .select('*')
      .limit(0);

    if (tableError) {
      console.error('❌ Table access error:', tableError);
      console.log('This might mean the banners table does not exist yet.');
      return;
    }

    console.log('✅ Banner table is accessible');

    // Try to insert a test banner with target_user_ids to see if the column exists
    const testBanner = {
      title: 'Test Banner for Column Check',
      content: 'Testing if target_user_ids column exists',
      banner_type: 'info',
      is_active: true,
      target_audience: 'specific_users',
      target_user_ids: ['00000000-0000-0000-0000-000000000000'], // dummy UUID
      priority: 0
    };

    const { data: insertData, error: insertError } = await supabase
      .from('banners')
      .insert([testBanner])
      .select();

    if (insertError) {
      console.error('❌ Insert error (this indicates the column is missing):', insertError);
      
      if (insertError.message.includes('target_user_ids')) {
        console.log('\n🔧 The target_user_ids column is missing from the banners table.');
        console.log('You need to apply the migration manually through the Supabase dashboard:');
        console.log('\n1. Go to your Supabase dashboard');
        console.log('2. Navigate to SQL Editor');
        console.log('3. Run the following SQL:');
        console.log('\n' + '='.repeat(60));
        
        // Read and display the migration file
        const migrationPath = join(__dirname, '..', 'supabase', 'migrations', '20250120120000_create_banners_table.sql');
        const migrationSQL = readFileSync(migrationPath, 'utf8');
        console.log(migrationSQL);
        console.log('\n' + '='.repeat(60));
      }
      return;
    }

    console.log('✅ Banner insert successful - target_user_ids column exists');
    console.log('Inserted banner:', insertData);

    // Clean up the test banner
    if (insertData && insertData[0]) {
      await supabase
        .from('banners')
        .delete()
        .eq('id', insertData[0].id);
      console.log('🧹 Cleaned up test banner');
    }

  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

applyBannerMigration();
