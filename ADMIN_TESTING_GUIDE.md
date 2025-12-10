# Quick Start: Testing Admin System

## Prerequisites
- Database is running and migrated
- Application is running (`npm run dev`)

## Step 1: Create First Super Admin

Since this is a new system, you'll need to create your first SUPER_ADMIN user manually in the database.

### Option A: Using Prisma Studio
```bash
npx prisma studio
```
1. Open User table
2. Click "Add record"
3. Fill in:
   - email: `superadmin@mow.com`
   - password: (use bcrypt hash - see below)
   - fullName: `Super Administrator`
   - membershipId: `ADMIN-001`
   - role: `SUPER_ADMIN`
   - rank: `PRIVATE`
   - gender: `MALE`
4. Save

### Option B: Create Hashed Password

Run this Node script to generate a bcrypt password hash:

```javascript
// save as generate-password.js
const bcrypt = require('bcryptjs');

async function hashPassword() {
  const password = 'admin123'; // Change this to your desired password
  const hash = await bcrypt.hash(password, 10);
  console.log('Password Hash:', hash);
}

hashPassword();
```

Run it:
```bash
node generate-password.js
```

Copy the hash and use it in Prisma Studio for the password field.

### Option C: SQL Insert (PostgreSQL)

```sql
INSERT INTO "User" (
  id,
  email,
  password,
  "fullName",
  "membershipId",
  role,
  rank,
  gender,
  "joinDate"
) VALUES (
  gen_random_uuid()::text,
  'superadmin@mow.com',
  '$2a$10$YourHashedPasswordHere', -- Replace with actual bcrypt hash
  'Super Administrator',
  'ADMIN-001',
  'SUPER_ADMIN',
  'PRIVATE',
  'MALE',
  NOW()
);
```

## Step 2: Test Login

1. Go to `http://localhost:3000/admin/login`
2. Enter credentials:
   - Email: `superadmin@mow.com`
   - Password: (the password you used above)
3. Click "Login"
4. You should be redirected to `/admin` dashboard

## Step 3: Add More Admins

1. In the admin dashboard, click "Admins" tab (you should see it as SUPER_ADMIN)
2. Click "Add Admin" button
3. Fill in the form:
   - Full Name: `Test Admin`
   - Email: `admin@mow.com`
   - Role: `ADMIN`
   - Temporary Password: `admin123`
4. Click "Add Admin"
5. New admin is created

## Step 4: Test Admin Features

### Test Admin Login
1. Logout (click Logout in header)
2. Login with new admin credentials
3. Notice: "Admins" tab is NOT visible (ADMIN role can't manage admins)

### Test Area Commands Editing
1. Go to Area Commands page
2. Click "Edit" on any command
3. Update details
4. Save changes

### Test Commander Features (as Area Commander/Unit Leader)

First, create a test user with AREA_COMMANDER or UNIT_LEADER role:

1. Go to admin dashboard
2. Navigate to Members tab
3. Add or edit a member
4. Set role to AREA_COMMANDER or UNIT_LEADER
5. Logout from admin
6. Login as that member (if they have credentials)
7. Go to profile page
8. You should see "Mark Attendance" and "Record Finance" buttons

#### Mark Attendance
1. Click "Mark Attendance"
2. Fill in:
   - Meeting Type: Area Meeting
   - Location: Church Hall
   - Date: Today
3. Select present members
4. Save
5. View in attendance history

#### Record Finance
1. Click "Record Finance"
2. Fill in:
   - Type: Weekly
   - Amount: 5000
   - Purpose: Weekly Contribution
3. Save
4. View in finance history

## Step 5: Test Admin Management (SUPER_ADMIN only)

### Change Admin Role
1. Login as SUPER_ADMIN
2. Go to Admins tab
3. Find an admin
4. Change role dropdown from ADMIN to SUPER_ADMIN
5. Logout and login as that admin
6. They should now see Admins tab

### Delete Admin
1. As SUPER_ADMIN, go to Admins tab
2. Click delete button on an admin (not yourself)
3. Confirm deletion
4. Admin is removed

### Try Self-Deletion (Should Fail)
1. Try to delete your own admin account
2. Button should be disabled/hidden
3. This is a safety feature

## Common Issues

### Issue: "Unauthorized" error when accessing admin endpoints
**Solution**: 
- Check if you're logged in
- Verify localStorage has `adminToken`
- Check if token is valid (not expired)
- Try logging out and back in

### Issue: Can't see Admins tab
**Solution**:
- Verify user role is SUPER_ADMIN (not just ADMIN)
- Check localStorage `adminUser` data
- Refresh page

### Issue: "Failed to add admin" error
**Solution**:
- Check all required fields are filled
- Password must be at least 6 characters
- Email must not already exist
- Check browser console for details

### Issue: Database connection error
**Solution**:
- Verify `.env` file has correct DATABASE_URL
- Check database is running
- Run `npx prisma db push` to ensure schema is synced

### Issue: "Prisma Client initialization error"
**Solution**:
- Run `npx prisma generate`
- Restart development server
- Check `node_modules/@prisma/client` exists

## Verification Checklist

- [ ] Can login as SUPER_ADMIN
- [ ] Can see admin dashboard
- [ ] Can see Admins tab (SUPER_ADMIN only)
- [ ] Can add new admin
- [ ] Can change admin role
- [ ] Can delete admin (not self)
- [ ] Cannot delete own account
- [ ] Regular ADMIN cannot see Admins tab
- [ ] Can edit area commands
- [ ] Commander can mark attendance
- [ ] Commander can record finance
- [ ] Logout works properly
- [ ] Unauthenticated access redirects to login

## Environment Variables

Make sure your `.env` file has:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your-secret-key-change-this-in-production"
```

**Important**: Change `JWT_SECRET` to a secure random string in production!

## Security Notes

1. **Never commit** `.env` file to git
2. **Always use HTTPS** in production
3. **Change default passwords** immediately
4. **Use strong JWT secret** (random 32+ characters)
5. **Enable CORS protection** for API routes
6. **Add rate limiting** for login endpoint
7. **Implement password reset** for production
8. **Enable 2FA** for admin accounts in production

## Development vs Production

### Development
- Use `npm run dev` for hot reload
- JWT secret can be simple
- Localhost URLs work fine

### Production
- Use `npm run build` then `npm start`
- Strong JWT secret required
- HTTPS required
- Set secure cookie options
- Add rate limiting
- Enable monitoring and logging

## Next Steps

After testing, consider implementing:
1. Email notifications for admin actions
2. Activity audit log
3. Password reset functionality
4. Two-factor authentication
5. Session timeout warnings
6. IP-based access restrictions
7. Automated backups

## Support

If you encounter issues:
1. Check browser console (F12)
2. Check terminal for server errors
3. Verify database is accessible
4. Review API responses in Network tab
5. Check Prisma Studio for data integrity

Happy testing! 🚀
