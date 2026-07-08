# Supabase Setup Guide

## Step 1: Create Supabase Account
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub, Google, or email

## Step 2: Create New Project
1. Click "New Project"
2. Fill in:
   - **Name**: oyomanowar (or any name you prefer)
   - **Database Password**: Create a strong password (SAVE THIS!)
   - **Region**: Choose closest to you (e.g., Southeast Asia)
   - **Pricing Plan**: Select "Free" (perfect for development)
3. Click "Create new project"
4. Wait 2-3 minutes for project to set up

## Step 3: Get Database Connection String
1. In your Supabase dashboard, go to **Project Settings** (gear icon)
2. Click **Database** in the left sidebar
3. Scroll down to **Connection String** section
4. Copy the **Connection pooling** URI (choose "Transaction" mode)
5. It looks like: `postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres`

## Step 4: Update .env.local
Replace `[YOUR-PASSWORD]` in the connection string with your database password, then update your `.env.local` file:

```env
DATABASE_URL="postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:5432/postgres"
```

**Note**: You need BOTH URLs for Supabase:
- `DATABASE_URL` - For queries (uses connection pooling)
- `DIRECT_URL` - For migrations (direct connection)

## Step 5: Update prisma/schema.prisma
Add the directUrl to your datasource:

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

## Step 6: Run Database Migration
Open your terminal and run:

```bash
npx prisma migrate dev --name init
```

This will:
- Create all database tables
- Set up relationships
- Generate Prisma Client

## Step 7: Verify Setup
1. In Supabase dashboard, click **Table Editor**
2. You should see all your tables:
   - User
   - UnitCommand
   - Department
   - Report
   - Attendance
   - Message
   - Activity

## Step 8: (Optional) View Database with Prisma Studio
```bash
npx prisma studio
```

Opens a GUI at http://localhost:5555 to view/edit data

## Troubleshooting

### Error: "P1001: Can't reach database server"
- Check your database password is correct
- Ensure you replaced `[YOUR-PASSWORD]` in the connection string
- Check your internet connection

### Error: "SSL connection required"
Add `?sslmode=require` to your DATABASE_URL

### Migration Failed
- Make sure you're using DIRECT_URL in schema.prisma
- Check Supabase project is fully initialized (green status)

## Supabase Features You Can Use

### 1. Table Editor
View and edit data directly in browser

### 2. SQL Editor
Run custom SQL queries

### 3. Authentication (Optional)
Supabase has built-in auth you can integrate later

### 4. Storage (Optional)
Store profile images and report attachments

### 5. Real-time (Optional)
Get live updates when data changes

## Security Notes

1. **Never commit `.env.local`** to GitHub
2. Keep your database password secure
3. In production, use environment variables in your hosting platform
4. Enable Row Level Security (RLS) in Supabase for production

## Cost
- **Free Tier**: 
  - 500MB database
  - 1GB file storage
  - 2GB bandwidth
  - Perfect for development and small projects!

## Next Steps After Setup
1. Test API endpoints: Start dev server `npm run dev`
2. Test registration: POST to `/api/auth/register`
3. Test login: POST to `/api/auth/login`
4. Use Prisma Studio to view created users
