const { createClient } = require('@supabase/supabase-js');

// Replace with your actual Supabase URL and anon key
const supabaseUrl = 'https://qlgicgmvvngkqticzffq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFsZ2ljZ212dmdrcXRpY3pmZnEiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTczNzU2NjM2MCwiZXhwIjoyMDUzMTQyMzYwfQ.8QJhLzQhJh8J9h8J9h8J9h8J9h8J9h8J9h8J9h8J9h8';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTables() {
  try {
    console.log('Checking existing tables...');
    
    // Try to query the information schema to see what tables exist
    const { data, error } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .eq('table_type', 'BASE TABLE');
    
    if (error) {
      console.error('Error checking tables:', error);
      return;
    }
    
    console.log('Existing tables:', data?.map(t => t.table_name) || []);
    
    // Try to query warehouses specifically
    console.log('Testing warehouses table...');
    const { data: warehouses, error: warehouseError } = await supabase
      .from('warehouses')
      .select('*')
      .limit(1);
    
    if (warehouseError) {
      console.error('Warehouses table error:', warehouseError);
    } else {
      console.log('Warehouses table exists, records:', warehouses?.length || 0);
    }
    
  } catch (err) {
    console.error('Connection error:', err);
  }
}

checkTables();
