# Fixing Data Not Loading on Vercel

## Common Issues and Solutions

### Issue 1: Database Connection String Format

**Problem:** Using wrong Supabase connection URL
**Solution:** Use the **Connection Pooling** URL, NOT the direct connection URL

✅ **Correct format (Connection Pooling):**
```
postgresql://postgres.[project-ref]:[password]@aws-0-us-east-1.pooler.supabase.com:5432/postgres
```

❌ **Wrong format (Direct Connection):**
```
postgresql://postgres.[project-ref]:[password]@db.[project-ref].supabase.co:6543/postgres
```

**Key differences:**
- Use `pooler.supabase.com` (not `db.*.supabase.co`)
- Port `5432` (not `6543`)
- This is critical for Vercel serverless functions!

### Issue 2: Missing Connection Pooling Parameter

Add this to the end of your DATABASE_URL in Vercel:
```
?pgbouncer=true&connection_limit=1
```

**Full example:**
```
postgresql://postgres.xxx:[password]@aws-0-us-east-1.pooler.supabase.com:5432/postgres?pgbouncer=true&connection_limit=1
```

### Issue 3: Timeout Issues

**Problem:** Queries take too long on Vercel
**Solutions implemented:**
- ✅ Increased function timeout to 30 seconds in `vercel.json`
- ✅ Added query logging for debugging
- ✅ Optimized Prisma Client configuration

### Issue 4: Cold Start Problems

**Problem:** First request after deployment is slow
**Solution:** 
- This is normal on Vercel's Hobby plan
- Subsequent requests will be faster
- Consider upgrading to Pro for better performance

## Quick Fix Steps

### Step 1: Update DATABASE_URL on Vercel

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Find `DATABASE_URL` and click Edit
3. Update the value to use **Connection Pooling** format:
   ```
   postgresql://postgres.[project-ref]:[password]@aws-0-us-east-1.pooler.supabase.com:5432/postgres?pgbouncer=true&connection_limit=1
   ```
4. Make sure it's enabled for: Production, Preview, Development
5. Click Save

### Step 2: Get the Correct URL from Supabase

1. Go to https://supabase.com/dashboard
2. Select your project
3. Click Settings (gear icon) → Database
4. Scroll to "Connection string"
5. Select **"Connection pooling"** tab (NOT "Session mode")
6. Click "URI" to see the full connection string
7. Copy this URL
8. Replace `[YOUR-PASSWORD]` with your actual database password
9. Add `?pgbouncer=true&connection_limit=1` at the end

### Step 3: Redeploy

After updating DATABASE_URL:
1. Go to Deployments tab on Vercel
2. Click ••• on latest deployment
3. Click "Redeploy"
4. Wait for deployment to complete

### Step 4: Check Function Logs

To see what's happening:
1. Vercel Dashboard → Your Project → Deployments
2. Click on latest deployment
3. Click "Functions" tab
4. Look for errors in:
   - `/api/users`
   - `/api/reports`
   - `/api/finance`
   - `/api/donations`
   - etc.

## Verify Your Setup

### Test Database Connection

Run this locally to verify your connection string works:
```bash
npx prisma db push
```

If this succeeds, the connection string is correct.

### Check Environment Variables

Make sure these are set in Vercel:
- ✅ `DATABASE_URL` (with connection pooling)
- ✅ `JWT_SECRET` (random 64-char string)
- ✅ Both enabled for Production

### Monitor Performance

After deploying, watch the function logs:
- Query times should be under 5 seconds
- Look for "Users fetched successfully: X users in Yms"
- If you see timeouts, the connection string might be wrong

## Common Error Messages

### "P1001: Can't reach database server"
**Fix:** Database URL is wrong or database is down
- Check Supabase is running
- Verify connection pooling URL
- Check password is correct

### "Query timed out"
**Fix:** Using wrong connection type
- Switch from direct connection to connection pooling
- Add `?pgbouncer=true&connection_limit=1`

### "Too many connections"
**Fix:** Not using connection pooling
- Use pooler URL
- Add connection_limit=1 parameter

### "JWT malformed" or "Invalid token"
**Fix:** JWT_SECRET not set or wrong
- Verify JWT_SECRET is set in Vercel
- Regenerate and update if needed

## Performance Tips

1. **Use Connection Pooling** - Essential for Vercel
2. **Limit Query Results** - Add pagination if you have many records
3. **Monitor Function Duration** - Check Vercel logs regularly
4. **Upgrade Plan if Needed** - Pro plan has better limits

## Still Not Working?

### Enable Debug Logging

The code now includes debug logs. Check Vercel function logs for:
```
Fetching users - Start
Database query starting with filters: {...}
Users fetched successfully: 50 users in 1234ms
```

### Test Locally First

Make sure everything works locally:
```bash
npm run dev
```

If it works locally but not on Vercel, it's likely a connection pooling issue.

### Contact Support

If still having issues, check:
1. Vercel function logs for specific errors
2. Supabase dashboard for connection issues
3. Make sure your database is on a paid Supabase plan (if using many connections)

## Summary Checklist

Before deploying:
- [ ] Use Supabase Connection Pooling URL
- [ ] Port is 5432 (not 6543)
- [ ] Added `?pgbouncer=true&connection_limit=1`
- [ ] DATABASE_URL set in Vercel
- [ ] JWT_SECRET set in Vercel
- [ ] Redeployed after setting env variables
- [ ] Checked function logs for errors

---

For more help, see:
- `VERCEL_ENV_SETUP.md` - Environment variables setup
- `VERCEL_QUICK_FIX.md` - Quick admin login fix
