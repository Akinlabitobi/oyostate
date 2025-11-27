# Deployment Guide - Man O' War Nigeria Oyo State Command

## Quick Deploy Options

### Option 1: Deploy to Vercel (Recommended - FREE)

Vercel is the company behind Next.js and provides the best integration.

#### Steps:

1. **Prepare Your Code**
   - Ensure all changes are saved
   - Your code is ready in: `C:\Users\DELL\Documents\AB'\oyomanowar`

2. **Create GitHub Repository**
   - Go to https://github.com/new
   - Create a new repository (e.g., "oyomanowar-portal")
   - Don't initialize with README (we already have one)

3. **Push Code to GitHub**
   ```powershell
   cd 'C:\Users\DELL\Documents\AB''\oyomanowar'
   git init
   git add .
   git commit -m "Initial commit - Man O' War Portal"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/oyomanowar-portal.git
   git push -u origin main
   ```

4. **Deploy to Vercel**
   - Go to https://vercel.com/signup
   - Sign up with GitHub
   - Click "Add New Project"
   - Import your repository
   - Configure:
     - Framework Preset: Next.js (auto-detected)
     - Root Directory: ./
     - Build Command: `prisma generate && next build`
     - Output Directory: .next
   
5. **Add Environment Variables**
   In Vercel dashboard, add these:
   ```
   DATABASE_URL=postgresql://postgres.eemhxtnxjitrppsxrsms:IbadanOyoMan1234%40@aws-1-eu-west-3.pooler.supabase.com:5432/postgres
   JWT_SECRET=oyomanowar_secure_secret_key_2025
   ```

6. **Deploy!**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site will be live at: `https://your-project.vercel.app`

---

### Option 2: Deploy to Render (FREE)

1. Go to https://render.com/
2. Sign up and create a new "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Environment: Node
   - Build Command: `npm install && npx prisma generate && npm run build`
   - Start Command: `npm start`
5. Add environment variables (same as above)
6. Deploy!

---

### Option 3: Deploy to Railway (FREE Tier)

1. Go to https://railway.app/
2. Sign up with GitHub
3. Create new project
4. Deploy from GitHub repo
5. Add environment variables
6. Railway will auto-deploy

---

### Option 4: Local Network Testing (FASTEST)

Test on your local network before deploying:

1. **Build the production version**:
   ```powershell
   cd 'C:\Users\DELL\Documents\AB''\oyomanowar'
   npm run build
   npm start
   ```

2. **Find your local IP**:
   ```powershell
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

3. **Access from other devices**:
   - On your phone/tablet connected to same WiFi
   - Open browser: `http://192.168.1.100:3000`

4. **Allow firewall**:
   If blocked, run as Administrator:
   ```powershell
   New-NetFirewallRule -DisplayName "Node.js Server" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
   ```

---

## Environment Variables Required

For any deployment platform, you need:

```env
DATABASE_URL="postgresql://postgres.eemhxtnxjitrppsxrsms:IbadanOyoMan1234%40@aws-1-eu-west-3.pooler.supabase.com:5432/postgres"
JWT_SECRET="oyomanowar_secure_secret_key_2025"
```

---

## Testing Checklist After Deployment

- [ ] Homepage loads correctly
- [ ] Registration works
- [ ] Login works
- [ ] Profile page shows user data
- [ ] Admin dashboard accessible for commanders
- [ ] Member management (view/edit/delete/upgrade) works
- [ ] Report submission works
- [ ] Report approval/rejection works
- [ ] Message sending works
- [ ] Logout works
- [ ] All images load correctly

---

## Troubleshooting

**Build fails on Vercel:**
- Check that `vercel.json` exists
- Verify environment variables are set
- Check build logs for specific errors

**Database connection fails:**
- Verify DATABASE_URL is correct
- Check Supabase connection pooler is enabled
- Ensure database is accessible from deployment platform

**Images not loading:**
- Check that images are in the `public` folder or `image` folder
- Verify Next.js Image component paths are correct

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Supabase Docs: https://supabase.com/docs
