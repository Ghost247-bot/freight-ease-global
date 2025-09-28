# Supabase Database Connection Setup for Cursor

## Current Configuration

Your Supabase project is already configured with:
- **Project ID**: `qlgicgmvvngkqticzffq`
- **URL**: `https://qlgicgmvvngkqticzffq.supabase.co`
- **Database Schema**: Comprehensive freight/logistics system with tables for:
  - `profiles` - User profiles
  - `shipments` - Shipment tracking
  - `shipment_updates` - Status updates
  - `user_roles` - Role-based access control

## Database Connection Steps

### 1. Get Your Database Password

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `qlgicgmvvngkqticzffq`
3. Go to **Settings** → **Database**
4. Copy the **Database Password** (not the API key)

### 2. Update Database Configuration

Replace `YOUR_SUPABASE_DB_PASSWORD` in `.cursor/database.json` with your actual database password.

### 3. Connection Details

- **Host**: `db.qlgicgmvvngkqticzffq.supabase.co`
- **Port**: `5432`
- **Database**: `postgres`
- **Username**: `postgres`
- **SSL**: Required (enabled)

### 4. Available Tables

Your database includes these main tables:
- `profiles` - User account information
- `shipments` - Freight shipment records
- `shipment_updates` - Tracking status updates
- `user_roles` - Admin/user role assignments

### 5. Functions Available

- `generate_tracking_number()` - Creates unique tracking numbers
- `get_current_user_role()` - Returns user's role
- `get_shipment_by_tracking(tracking_num)` - Retrieves shipment by tracking number
- `has_role(_role, _user_id)` - Checks if user has specific role

## Next Steps

1. Update the password in `.cursor/database.json`
2. Test the connection in Cursor
3. Use Cursor's database features to explore your schema
4. Run queries directly from Cursor's database panel
