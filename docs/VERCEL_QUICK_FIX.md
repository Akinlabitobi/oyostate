# Quick Fix: Admin Login on Vercel

## Problem
Cannot login to admin panel after deploying to Vercel.

## Root Cause
Missing environment variables on Vercel (DATABASE_URL and JWT_SECRET).

## Quick Solution (5 minutes)

### Step 1: Get Your Environment Variables

**DATABASE_URL** (from Supabase):
1. Go to https://supabase.com/dashboard
2. Select your project
3. Settings → Database → Connection string
4. Copy the "Connection pooling" URL (uses port 5432)
5. Replace `[YOUR-PASSWORD]` with your actual password

**JWT_SECRET** (generate new):
Run this in PowerShell:
```powershell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | % {[char]$_})
```

### Step 2: Add to Vercel

1. Go to https://vercel.com/dashboard
2. Open your **oyomanowar-portal** project
3. Click **Settings** → **Environment Variables**
4. Add both variables:
   - Name: `DATABASE_URL`
     Value: `[paste your Supabase connection string]`
     
   - Name: `JWT_SECRET`
     Value: `[paste generated secret]`

5. For both, select: **Production**, **Preview**, and **Development**

### Step 3: Redeploy

After adding variables, you MUST redeploy:
1. Go to **Deployments** tab
2. Click the **•••** menu on latest deployment
3. Click **Redeploy**
4. Wait for deployment to complete

### Step 4: Test Login

1. Go to your deployed URL: `https://your-app.vercel.app/admin/login`
2. Use your super admin credentials
3. Login should now work!

## Verify It Worked

Check the deployment logs:
1. Vercel Dashboard → Your Project → Deployments
2. Click latest deployment → Functions tab
3. Look for `/api/auth/admin-login` logs
4. You should see "Admin login attempt started" with environment check logs

## Still Not Working?

Check these:
- [ ] DATABASE_URL uses `pooler.supabase.com` (not direct connection)
- [ ] DATABASE_URL port is `5432` (not 6543)
- [ ] JWT_SECRET is at least 32 characters long
- [ ] You clicked "Redeploy" after adding variables
- [ ] The admin user exists in your database with role SUPER_ADMIN or ADMIN
- [ ] User status is ACTIVE in database

## Create Super Admin (if needed)

If you don't have a super admin yet:
```bash
node create-super-admin.js
```

Enter details when prompted, then use those credentials to login.

---

For detailed instructions, see: `VERCEL_ENV_SETUP.md`
