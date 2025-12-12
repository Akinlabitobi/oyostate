# Vercel Environment Variables Setup

## Required Environment Variables

To fix the admin login issue on Vercel, you need to add the following environment variables to your Vercel project:

### 1. DATABASE_URL
Your Supabase PostgreSQL connection string:
```
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@[YOUR-PROJECT-REF].supabase.co:5432/postgres"
```

**How to get it:**
1. Go to your Supabase project
2. Click on "Project Settings" → "Database"
3. Copy the "Connection string" under "Connection pooling"
4. Make sure to use the "Connection pooling" URL (not direct connection)
5. Replace `[YOUR-PASSWORD]` with your actual database password

### 2. JWT_SECRET
A secure random string for signing JWT tokens:
```
JWT_SECRET="your-very-long-and-secure-random-string-here"
```

**How to generate:**
You can generate a secure JWT secret using:
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Or using PowerShell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | % {[char]$_})
```

## How to Add Environment Variables to Vercel

### Method 1: Via Vercel Dashboard (Recommended)

1. Go to https://vercel.com/dashboard
2. Select your project: **oyomanowar-portal**
3. Click on "Settings" tab
4. Click on "Environment Variables" in the left sidebar
5. Add each variable:
   - Variable Name: `DATABASE_URL`
   - Value: Your Supabase connection string
   - Environment: Select all (Production, Preview, Development)
   - Click "Save"
   
   - Variable Name: `JWT_SECRET`
   - Value: Your generated secret key
   - Environment: Select all (Production, Preview, Development)
   - Click "Save"

6. **Important:** After adding environment variables, you MUST redeploy:
   - Go to "Deployments" tab
   - Click on the three dots (•••) next to the latest deployment
   - Click "Redeploy"
   - OR push a new commit to trigger automatic deployment

### Method 2: Via Vercel CLI

```bash
# Install Vercel CLI if not already installed
npm i -g vercel

# Login to Vercel
vercel login

# Link to your project
vercel link

# Add environment variables
vercel env add DATABASE_URL
# Paste your database URL when prompted

vercel env add JWT_SECRET
# Paste your JWT secret when prompted

# Redeploy
vercel --prod
```

## Verification Checklist

After setting up environment variables:

- [ ] DATABASE_URL is added to Vercel
- [ ] JWT_SECRET is added to Vercel
- [ ] Both variables are enabled for Production environment
- [ ] Project has been redeployed after adding variables
- [ ] Try logging in at: https://your-app.vercel.app/admin/login

## Common Issues

### Issue: "Invalid credentials" even with correct password
**Solution:** Database URL might be incorrect or database is not accessible from Vercel

### Issue: "An error occurred during login"
**Solution:** Check Vercel function logs:
1. Go to your project on Vercel
2. Click "Deployments" → Select latest deployment
3. Click "Functions" tab
4. Look for errors in the `/api/auth/admin-login` function logs

### Issue: "jwt malformed" or token errors
**Solution:** JWT_SECRET is missing or different between environments

### Issue: Can't connect to database
**Solution:** 
- Make sure you're using the Connection Pooling URL from Supabase (port 5432)
- NOT the direct connection URL (port 6543)
- Connection string should start with: `postgresql://postgres.`

## Testing Environment Variables

After deployment, you can verify environment variables are loaded by checking the build logs:
1. Go to Vercel Dashboard → Your Project → Deployments
2. Click on the latest deployment
3. Check "Building" logs
4. Environment variables should show as `[REDACTED]` if properly set

## Database Connection String Format

Your DATABASE_URL should look like this:
```
postgresql://postgres.[project-ref]:[password]@aws-0-us-east-1.pooler.supabase.com:5432/postgres
```

Make sure:
- Use `pooler.supabase.com` (connection pooling)
- Port is `5432` (not 6543)
- Include `?pgbouncer=true` at the end if using transaction mode

## Next Steps

1. Add the environment variables to Vercel
2. Redeploy your application
3. Try logging in at your deployed URL
4. If still having issues, check the function logs in Vercel

## Support

If you continue to have issues:
1. Check Vercel function logs for specific error messages
2. Verify your Supabase database is accessible
3. Test the connection string locally first
4. Make sure the admin user exists in your database with correct role
