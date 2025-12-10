# Vercel Login Issues - Troubleshooting Guide

## Most Common Issues and Solutions

### 1. ✅ Missing Environment Variables (MOST COMMON)

**Problem:** Login fails because database connection or JWT secret is not configured.

**Solution:**
1. Go to your Vercel project: https://vercel.com/dashboard
2. Select your project: `oyomanowar-portal`
3. Go to **Settings** → **Environment Variables**
4. Add the following variables for **Production**, **Preview**, and **Development**:

```
DATABASE_URL=postgresql://postgres.eemhxtnxjitrppsxrsms:IbadanOyoMan1234%40@aws-1-eu-west-3.pooler.supabase.com:5432/postgres

JWT_SECRET=<generate a secure random string>
```

**To generate a secure JWT_SECRET:**
```bash
# Use this command
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

5. After adding variables, click **Save**
6. **Redeploy** your application (Settings → Deployments → ⋯ → Redeploy)

---

### 2. ✅ Prisma Client Not Generated

**Problem:** Prisma Client is not properly generated during build.

**Solution (Already Fixed):**
- ✅ `package.json` has `"postinstall": "prisma generate"`
- ✅ `vercel.json` has build command with prisma generate
- Just redeploy after adding environment variables

---

### 3. ✅ Database Connection Issues

**Problem:** Vercel cannot connect to Supabase database.

**Checklist:**
- [ ] Verify DATABASE_URL is correct in Vercel dashboard
- [ ] Check Supabase project is not paused (free tier pauses after inactivity)
- [ ] Verify connection pooling is enabled in DATABASE_URL
- [ ] Check Supabase allows connections from Vercel IPs

**Test Connection:**
In your Vercel deployment logs, look for:
```
"Attempting database query..."
```

If this fails immediately, it's a connection issue.

---

### 4. ✅ CORS or API Route Issues

**Problem:** Frontend cannot reach API routes.

**Solution:**
Make sure you're using the correct API endpoint:
- ✅ `/api/auth/login` (for regular users)
- ✅ `/api/auth/admin-login` (for admin users)

NOT:
- ❌ `http://localhost:3000/api/auth/login`
- ❌ Absolute URLs

---

### 5. ✅ Password Hashing Mismatch

**Problem:** Passwords in database don't match login attempts.

**Verify:**
All user passwords in database should be bcrypt hashed.

**To create a test user with proper password:**
```javascript
const bcrypt = require('bcryptjs');
const hashedPassword = await bcrypt.hash('testpassword123', 10);
// Insert user with this hashedPassword
```

---

## Debugging Steps

### Step 1: Check Vercel Logs
1. Go to Vercel dashboard
2. Click on your deployment
3. Click **Functions** tab
4. Click on failing function (e.g., `/api/auth/login`)
5. Check logs for errors

### Step 2: Test API Directly
Use this test HTML file (already in `/public/api-test.html`):
```
https://your-app.vercel.app/api-test.html
```

### Step 3: Check Database
Login to Supabase:
1. Go to https://supabase.com
2. Open your project
3. Go to **SQL Editor**
4. Run: `SELECT * FROM "User" LIMIT 5;`
5. Verify users exist and have hashed passwords

---

## Quick Verification Checklist

- [ ] Environment variables set in Vercel (DATABASE_URL, JWT_SECRET)
- [ ] Supabase project is active (not paused)
- [ ] DATABASE_URL includes connection pooling (`?pgbouncer=true`)
- [ ] Redeployed after adding environment variables
- [ ] Test user exists in database with correct password
- [ ] Checked Vercel function logs for specific errors

---

## Test Login Credentials

After deploying, you can test with:
- **Email:** (use an admin user email from your database)
- **Password:** (the password you set when creating the user)

If you need to create a test admin:
1. Use the script: `node create-super-admin.js`
2. Or insert directly in Supabase SQL Editor

---

## Still Not Working?

Check Vercel logs for these specific errors:

1. **"Prisma Client not found"** → Redeploy with proper build command
2. **"Cannot connect to database"** → Check DATABASE_URL and Supabase status
3. **"Invalid credentials"** → User doesn't exist or password is wrong
4. **"Account is inactive"** → User status is not 'ACTIVE' in database
5. **No error, just 500** → Check Vercel function logs for details

---

## Updated Files (Already Applied)

The following improvements have been made:
- ✅ Enhanced error logging in login routes
- ✅ Updated vercel.json configuration
- ✅ Added development error details
- ✅ Database query logging

**Next Step:** Commit and push these changes, then redeploy on Vercel.
