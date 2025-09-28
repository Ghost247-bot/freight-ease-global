# Manual Database Migration Instructions

## Problem
The `target_user_ids` column is missing from the `banners` table, causing the error:
"Could not find the 'target_user_ids' column of 'banners' in the schema cache"

## Solution
You need to apply the banner table migration manually through the Supabase dashboard.

## Steps to Fix

### 1. Go to Supabase Dashboard
- Open your Supabase project dashboard
- Navigate to the SQL Editor

### 2. Run the Migration SQL
Copy and paste the following SQL into the SQL Editor and run it:

```sql
-- Create banners table for admin-managed user dashboard banners
CREATE TABLE IF NOT EXISTS banners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  banner_type VARCHAR(50) DEFAULT 'info' CHECK (banner_type IN ('info', 'warning', 'success', 'error', 'promotion')),
  is_active BOOLEAN DEFAULT true,
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE,
  target_audience VARCHAR(50) DEFAULT 'all' CHECK (target_audience IN ('all', 'new_users', 'returning_users', 'premium_users', 'specific_users')),
  target_user_ids UUID[] DEFAULT NULL,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_banners_active ON banners(is_active) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_banners_dates ON banners(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_banners_priority ON banners(priority DESC);

-- Enable RLS
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Admins can do everything
CREATE POLICY "Admins can manage banners" ON banners
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM user_roles ur 
      WHERE ur.user_id = auth.uid() 
      AND ur.role = 'admin'
    )
  );

-- Users can only read active banners
CREATE POLICY "Users can view active banners" ON banners
  FOR SELECT USING (
    is_active = true 
    AND (start_date IS NULL OR start_date <= NOW())
    AND (end_date IS NULL OR end_date >= NOW())
  );

-- Create function to update updated_at
CREATE OR REPLACE FUNCTION update_banners_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
CREATE TRIGGER update_banners_updated_at
  BEFORE UPDATE ON banners
  FOR EACH ROW
  EXECUTE FUNCTION update_banners_updated_at();
```

### 3. Alternative: Add Column Only
If the banners table already exists but is missing the `target_user_ids` column, run this instead:

```sql
-- Add the missing column
ALTER TABLE banners ADD COLUMN IF NOT EXISTS target_user_ids UUID[] DEFAULT NULL;

-- Update the check constraint for target_audience if needed
ALTER TABLE banners DROP CONSTRAINT IF EXISTS banners_target_audience_check;
ALTER TABLE banners ADD CONSTRAINT banners_target_audience_check 
  CHECK (target_audience IN ('all', 'new_users', 'returning_users', 'premium_users', 'specific_users'));
```

### 4. Verify the Fix
After running the migration, test the banner creation functionality in your application.

## Notes
- Make sure you have admin privileges in your Supabase project
- The migration includes Row Level Security (RLS) policies
- The `target_user_ids` column is an array of UUIDs for targeting specific users
