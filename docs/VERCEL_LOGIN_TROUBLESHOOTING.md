# Fixing Login Issues on Vercel

## Why Login is Failing

Login failures on Vercel are typically caused by:
1. ❌ Missing or incorrect `DATABASE_URL`
2. ❌ Missing or incorrect `JWT_SECRET`
3. ❌ Wrong database connection format (direct instead of pooling)
4. ❌ Database is unreachable or connection limit exceeded

## Quick Diagnosis

### Check Vercel Function Logs

1. Go to Vercel Dashboard → Your Project → Deployments
2. Click on the latest deployment
3. Click "Functions" tab
4. Look for these logs when you try to login:

**Good signs (login working):**
```
Admin login attempt started
Environment check: { hasJwtSecret: true, hasDatabaseUrl: true, databaseUrlFormat: 'pooling' }
Login attempt for email: user@example.com
Querying database for user...
Admin login successful for user@example.com (SUPER_ADMIN)
```

**Bad signs (login failing):**
```
DATABASE_URL not configured!
JWT_SECRET not properly configured!
Error: P1001: Can't reach database server
Error: P1017: Server has closed the connection
Query timed out
```

## Fix Each Issue

### Issue 1: "DATABASE_URL not configured"

**Problem:** Environment variable not set on Vercel
**Solution:**
1. Go to Supabase → Settings → Database
2. Click "Connection pooling" tab
3. Copy the URI (should contain `pooler.supabase.com`)
4. Go to Vercel → Settings → Environment Variables
5. Add or edit `DATABASE_URL` with the pooling URL
6. Format should be:
   ```
   postgresql://postgres.[project]:[password]@aws-0-us-east-1.pooler.supabase.com:5432/postgres?pgbouncer=true&connection_limit=1
   ```
7. Enable for: Production, Preview, Development
8. Redeploy

### Issue 2: "JWT_SECRET not properly configured"

**Problem:** JWT secret missing or using default value
**Solution:**
1. Generate a secure secret (run in PowerShell):
   ```powershell
   -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | % {[char]$_})
   ```
2. Go to Vercel → Settings → Environment Variables
3. Add or edit `JWT_SECRET`
4. Paste the generated value
5. Enable for: Production, Preview, Development
6. Redeploy

### Issue 3: "Can't reach database server (P1001)"

**Problem:** Using wrong connection URL format or database is down
**Solutions:**

**A. Check Connection Format**
Your DATABASE_URL MUST use connection pooling:

✅ Correct:
```
postgresql://postgres.xxx:[pass]@aws-0-us-east-1.pooler.supabase.com:5432/postgres
```

❌ Wrong:
```
postgresql://postgres.xxx:[pass]@db.xxx.supabase.co:6543/postgres
```

**B. Verify Supabase is Running**
1. Go to Supabase Dashboard
2. Check if your project is active
3. Try connecting from Supabase SQL Editor

**C. Check Password**
Make sure you replaced `[YOUR-PASSWORD]` with your actual database password

### Issue 4: "Server has closed the connection (P1017)"

**Problem:** Connection limit reached or not using pooling
**Solution:**
1. Ensure your DATABASE_URL includes:
   ```
   ?pgbouncer=true&connection_limit=1
   ```
2. Use connection pooling URL (port 5432, not 6543)
3. Consider upgrading Supabase plan if on free tier

### Issue 5: Login Returns 500 Error

**Check function logs for specific error:**

**If you see "Invalid credentials":**
- User doesn't exist in database
- Password is incorrect
- Run `node create-super-admin.js` to create admin user

**If you see "Account is inactive":**
- User status is not "ACTIVE" in database
- Update user status in Supabase:
  ```sql
  UPDATE "User" 
  SET status = 'ACTIVE' 
  WHERE email = 'your-email@example.com';
  ```

**If you see "Access denied":**
- User role is not admin-level
- Update user role in Supabase:
  ```sql
  UPDATE "User" 
  SET role = 'SUPER_ADMIN' 
  WHERE email = 'your-email@example.com';
  ```

## Step-by-Step Fix Checklist

### Step 1: Verify Environment Variables

In Vercel Settings → Environment Variables, check:
- [ ] `DATABASE_URL` exists and is not empty
- [ ] `JWT_SECRET` exists and is not empty
- [ ] Both are enabled for Production
- [ ] Both are enabled for Preview
- [ ] Both are enabled for Development

### Step 2: Verify DATABASE_URL Format

Your DATABASE_URL should:
- [ ] Contain `pooler.supabase.com`
- [ ] Use port `5432`
- [ ] End with `?pgbouncer=true&connection_limit=1`
- [ ] Have your actual password (not `[YOUR-PASSWORD]`)

### Step 3: Test Locally First

Before deploying, test locally:
```bash
# Add to .env.local:
DATABASE_URL="your-pooling-url"
JWT_SECRET="your-secret"

# Test connection
npx prisma db push

# Run dev server
npm run dev

# Try logging in at http://localhost:3000/admin/login
```

If it works locally but not on Vercel, it's an environment variable issue.

### Step 4: Redeploy After Changes

After updating any environment variable:
1. Go to Vercel Deployments
2. Click ••• on latest deployment
3. Click "Redeploy"
4. Wait for completion
5. Try logging in again

### Step 5: Check Function Logs

After redeploying:
1. Try to login
2. Go to Vercel Functions logs
3. Look for `/api/auth/admin-login` or `/api/auth/login`
4. Check the error messages

## Common Error Messages Explained

### "Server configuration error"
- DATABASE_URL or JWT_SECRET not set in Vercel
- Fix: Add the missing environment variable

### "Database connection failed. Please try again."
- Can't connect to database
- Fix: Check DATABASE_URL format and Supabase status

### "Invalid credentials"
- Email or password is wrong
- User doesn't exist
- Fix: Verify user exists in database

### "Account is inactive"
- User status is not ACTIVE
- Fix: Update status in database

### "Access denied. Admin privileges required"
- User role is not admin-level
- Fix: Update role to ADMIN or SUPER_ADMIN

## Debugging Tips

### 1. Enable Detailed Logs

The code now includes comprehensive logging. Check Vercel function logs for:
- Environment check results
- Database query attempts
- Error codes (P1001, P1017, etc.)
- Success/failure messages

### 2. Test Database Connection

Run this in Supabase SQL Editor:
```sql
SELECT * FROM "User" WHERE email = 'your-email@example.com';
```

This verifies:
- Database is accessible
- User exists
- User's role and status

### 3. Verify Password Hash

If you created a user manually, make sure the password is bcrypt hashed:
```javascript
// In Node.js
const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('your-password', 10);
console.log(hash);
```

### 4. Check Vercel Build Logs

Sometimes build fails silently:
1. Go to Deployments → Click deployment
2. Check "Building" tab for errors
3. Look for Prisma generation errors

## Still Not Working?

### Get Detailed Error Info

Try logging in and immediately check:
1. Browser Console (F12 → Console tab)
2. Network tab (check the response)
3. Vercel Function logs

### Compare Environments

Test in this order:
1. ✅ Works locally? → Environment variable issue
2. ❌ Fails locally? → Code or database issue

### Contact Support Info

If you need help, collect:
- [ ] Vercel function logs (sanitize sensitive data)
- [ ] Browser console errors
- [ ] Network request/response
- [ ] Database connection string format (without password)
- [ ] Whether it works locally

## Prevention Checklist

Before deploying to production:
- [ ] Test all logins locally
- [ ] Verify DATABASE_URL uses connection pooling
- [ ] JWT_SECRET is long and random (64+ characters)
- [ ] Admin user exists with ACTIVE status
- [ ] All environment variables are set in Vercel
- [ ] Redeployed after setting variables

---

**Related Guides:**
- `VERCEL_ENV_SETUP.md` - Environment setup
- `VERCEL_DATA_LOADING_FIX.md` - Database connection fixes
- `VERCEL_QUICK_FIX.md` - Quick reference
