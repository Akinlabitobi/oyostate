# Admin Authentication & Management System Guide

## Overview
This guide documents the complete admin authentication and management system implemented for the MOW (Men of the Word) platform.

## Features Implemented

### 1. Loading Indicators ✅
- **Location**: All admin action buttons across the admin dashboard
- **What it does**: Shows spinning loaders when actions are in progress to prevent duplicate clicks
- **Buttons affected**:
  - Send Message
  - Edit Member
  - Upgrade Rank
  - Delete Member
  - Report Actions
  - Finance Actions
  - Disciplinary Actions
  - Financial Report Actions

### 2. Editable Area Commands ✅
- **Location**: `/area-commands` page
- **Features**:
  - Admin-only edit button for each area command
  - Modal with form to update:
    - Command name
    - Commander details
    - Commander role
    - Command image
    - Associated units
  - Real-time updates without page refresh

### 3. Commander Attendance Tracking ✅
- **Location**: Profile page (for Area Commanders and Unit Leaders)
- **Features**:
  - Mark attendance for area/unit meetings
  - Track meeting details (type, location, date)
  - Select present members via checkboxes
  - View attendance history
  - Delete attendance records
- **Database**: `CommanderAttendance` table

### 4. Commander Finance Tracking ✅
- **Location**: Profile page (for Area Commanders and Unit Leaders)
- **Features**:
  - Record weekly/monthly contributions
  - Track contribution type, amount, purpose
  - Add descriptions and notes
  - View contribution history
  - Delete finance records
- **Database**: `CommanderFinance` table

### 5. Admin Authentication System ✅
- **Login Page**: `/admin/login`
- **Features**:
  - Separate admin login portal
  - JWT token-based authentication (8-hour expiration)
  - Secure password verification with bcrypt
  - Role validation (ADMIN or SUPER_ADMIN only)
  - Session persistence via localStorage
- **Security**:
  - Admin dashboard redirects to login if unauthenticated
  - Token verification on all admin API endpoints
  - Automatic logout clears all session data

### 6. Admin Management System ✅
- **Location**: Admin Dashboard - Admins tab (SUPER_ADMIN only)
- **Features**:
  - View all admin users
  - Add new admins with roles
  - Change admin roles (ADMIN ↔ SUPER_ADMIN)
  - Delete admin accounts
  - Role-based UI (only SUPER_ADMIN sees this tab)
  - Self-protection (can't delete or demote yourself)

## User Roles

### Role Hierarchy
```
SUPER_ADMIN (highest privilege)
  ↓
ADMIN
  ↓
STATE_COMMANDER
  ↓
AREA_COMMANDER
  ↓
UNIT_LEADER
  ↓
DEPARTMENT_HEAD
  ↓
MEMBER (default)
```

### Role Permissions

#### SUPER_ADMIN
- Full access to all features
- Admin management (add, edit, delete admins)
- All ADMIN permissions

#### ADMIN
- Member management
- Report management
- Finance management
- Message management
- Disciplinary actions
- Event management
- Cannot manage other admins

#### AREA_COMMANDER / UNIT_LEADER
- Mark attendance for their command
- Record finance contributions
- View their command's data

#### MEMBER
- Basic profile access
- View public information

## Database Schema Changes

### New Models

#### CommanderAttendance
```prisma
model CommanderAttendance {
  id            String   @id @default(cuid())
  userId        String
  user          User     @relation(fields: [userId], references: [id])
  areaCommand   String?
  unitCommand   String?
  meetingDate   DateTime
  meetingType   MeetingType
  location      String
  notes         String?
  presentMembers String[]
  totalPresent  Int      @default(0)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@index([userId])
  @@index([meetingDate])
  @@index([meetingType])
}
```

#### CommanderFinance
```prisma
model CommanderFinance {
  id                String   @id @default(cuid())
  userId            String
  user              User     @relation(fields: [userId], references: [id])
  areaCommand       String?
  unitCommand       String?
  contributionDate  DateTime
  contributionType  String
  amount            Float
  purpose           String?
  description       String?
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@index([userId])
  @@index([contributionDate])
}
```

### Updated Enums

#### Role Enum
```prisma
enum Role {
  SUPER_ADMIN  // New - highest privilege
  ADMIN
  STATE_COMMANDER
  AREA_COMMANDER
  UNIT_LEADER
  DEPARTMENT_HEAD
  MEMBER
}
```

## API Endpoints

### Admin Authentication
- **POST** `/api/auth/admin-login`
  - Body: `{ email, password }`
  - Returns: JWT token + admin user data
  - Validates role is ADMIN or SUPER_ADMIN

### Admin Management (SUPER_ADMIN only)
- **GET** `/api/admin/users`
  - Headers: `x-admin-token: <JWT>`
  - Returns: Array of all admin users

- **POST** `/api/admin/users`
  - Headers: `x-admin-token: <JWT>`
  - Body: `{ email, fullName, role, tempPassword }`
  - Returns: Created admin user
  - Validates password length (min 6 chars)

- **PATCH** `/api/admin/users`
  - Headers: `x-admin-token: <JWT>`
  - Body: `{ adminId, newRole }`
  - Returns: Updated admin user
  - Prevents self-demotion

- **DELETE** `/api/admin/users?id=<adminId>`
  - Headers: `x-admin-token: <JWT>`
  - Returns: Success message
  - Prevents self-deletion

### Commander Attendance
- **GET** `/api/commander-attendance?userId=<id>`
  - Returns: Attendance records for user

- **POST** `/api/commander-attendance`
  - Body: `{ userId, meetingDate, meetingType, location, presentMembers, ... }`
  - Returns: Created attendance record

- **DELETE** `/api/commander-attendance?id=<recordId>`
  - Returns: Success message

### Commander Finance
- **GET** `/api/commander-finance?userId=<id>`
  - Returns: Finance records for user

- **POST** `/api/commander-finance`
  - Body: `{ userId, contributionDate, contributionType, amount, purpose, ... }`
  - Returns: Created finance record

- **DELETE** `/api/commander-finance?id=<recordId>`
  - Returns: Success message

## Authentication Flow

### Login Process
1. User visits `/admin/login`
2. Enters email and password
3. System validates credentials against database
4. Verifies user has ADMIN or SUPER_ADMIN role
5. Generates JWT token (8-hour expiration)
6. Stores token and user data in localStorage
7. Redirects to `/admin` dashboard

### Dashboard Access
1. User visits `/admin`
2. useEffect checks localStorage for `adminToken` and `adminUser`
3. If missing → redirect to `/admin/login`
4. If present → parse user data, set authentication state
5. Show loading screen during verification
6. Load dashboard with role-based features

### Logout Process
1. User clicks Logout button
2. Clear `adminToken` and `adminUser` from localStorage
3. Redirect to `/admin/login`

## Security Features

### Password Security
- Passwords hashed with bcrypt (salt rounds: 10)
- Minimum password length: 6 characters
- Temporary passwords for new admins (should be changed on first login)

### Token Security
- JWT tokens signed with secret key
- 8-hour expiration time
- Stored in localStorage (client-side)
- Sent with every API request via `x-admin-token` header

### Authorization
- All admin API endpoints verify token before processing
- Role-based access control (SUPER_ADMIN vs ADMIN)
- Self-protection mechanisms (can't delete/demote yourself)
- Prevents unauthorized role changes

### Input Validation
- Email format validation
- Password length validation
- Role validation (only ADMIN or SUPER_ADMIN allowed)
- User existence checks before operations

## Usage Guide

### For SUPER_ADMIN

#### Adding a New Admin
1. Login to admin dashboard
2. Navigate to "Admins" tab
3. Click "Add Admin" button
4. Fill in the form:
   - Full Name
   - Email Address
   - Role (ADMIN or SUPER_ADMIN)
   - Temporary Password (min 6 chars)
5. Click "Add Admin"
6. New admin can now login with provided credentials

#### Changing Admin Role
1. Go to Admins tab
2. Find the admin in the table
3. Click the role dropdown
4. Select new role (ADMIN or SUPER_ADMIN)
5. Change is saved automatically

#### Deleting an Admin
1. Go to Admins tab
2. Find the admin in the table
3. Click the red "Delete" button
4. Confirm the action
5. Admin is removed from system

### For Area Commanders/Unit Leaders

#### Marking Attendance
1. Login and go to your profile
2. Click "Mark Attendance" button
3. Fill in meeting details:
   - Meeting Type (Area Meeting, Unit Meeting, etc.)
   - Location
   - Date
   - Notes (optional)
4. Select present members from checkboxes
5. Click "Save Attendance"
6. View history in "Attendance Records" section

#### Recording Finance Contribution
1. Go to your profile
2. Click "Record Finance" button
3. Fill in contribution details:
   - Contribution Type (Weekly/Monthly)
   - Amount
   - Purpose
   - Description (optional)
   - Date
4. Click "Save Contribution"
5. View history in "Finance Contributions" section

### For Regular Admins

#### Editing Area Commands
1. Login to admin dashboard
2. Go to Area Commands page (`/area-commands`)
3. Find the command to edit
4. Click "Edit" button
5. Update command details in modal
6. Click "Save Changes"

## Files Modified/Created

### Created Files
- `app/admin/login/page.tsx` - Admin login page
- `app/api/auth/admin-login/route.ts` - Admin authentication endpoint
- `app/api/admin/users/route.ts` - Admin management endpoint
- `app/api/commander-attendance/route.ts` - Attendance tracking endpoint
- `app/api/commander-finance/route.ts` - Finance tracking endpoint
- `ADMIN_SYSTEM_GUIDE.md` - This documentation file

### Modified Files
- `app/admin/page.tsx` - Added authentication, admin management UI
- `app/area-commands/page.tsx` - Added edit functionality
- `app/profile/page.tsx` - Added commander attendance/finance features
- `prisma/schema.prisma` - Added SUPER_ADMIN role, CommanderAttendance, CommanderFinance models

## Testing Checklist

- [ ] Admin login with valid credentials
- [ ] Admin login with invalid credentials (should fail)
- [ ] Regular member cannot login to admin (should fail)
- [ ] Unauthenticated access to /admin redirects to login
- [ ] SUPER_ADMIN sees Admins tab
- [ ] ADMIN does not see Admins tab
- [ ] Add new admin (SUPER_ADMIN only)
- [ ] Change admin role (SUPER_ADMIN only)
- [ ] Delete admin (SUPER_ADMIN only, except self)
- [ ] Cannot delete own admin account
- [ ] Cannot change own role
- [ ] Logout clears session and redirects
- [ ] Area command editing (admin only)
- [ ] Commander marks attendance
- [ ] Commander records finance
- [ ] View attendance/finance history
- [ ] Delete attendance/finance records

## Next Steps (Optional Enhancements)

1. **Password Reset System**
   - Forgot password functionality
   - Email verification
   - Secure password reset tokens

2. **Activity Logging**
   - Track all admin actions
   - Audit trail for security
   - Who did what and when

3. **Two-Factor Authentication**
   - SMS or email OTP
   - Authenticator app support
   - Enhanced security for admin accounts

4. **Admin Notifications**
   - Email notifications for new admin accounts
   - Alerts for role changes
   - Security notifications

5. **Session Management**
   - Active sessions view
   - Force logout from all devices
   - Session timeout warnings

6. **Bulk Operations**
   - Add multiple admins at once
   - Bulk role changes
   - CSV import/export

## Support

For issues or questions:
1. Check this guide first
2. Review the code comments
3. Test in development environment
4. Check browser console for errors
5. Verify database connection and migrations

## Changelog

### Version 1.0.0 (Current)
- ✅ Loading indicators on all action buttons
- ✅ Editable area commands page
- ✅ Commander attendance tracking
- ✅ Commander finance tracking
- ✅ Admin authentication system
- ✅ Admin management (SUPER_ADMIN only)
- ✅ Role-based access control
- ✅ JWT token authentication
- ✅ Database schema updates
- ✅ API endpoints for all features
