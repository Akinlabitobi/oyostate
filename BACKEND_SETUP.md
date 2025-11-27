# Backend Setup Instructions

## Prerequisites
- Node.js installed
- PostgreSQL database installed and running

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup

#### Option A: Local PostgreSQL
1. Install PostgreSQL on your Windows machine
2. Create a new database:
```sql
CREATE DATABASE oyomanowar;
```

3. Update `.env.local` with your database credentials:
```
DATABASE_URL="postgresql://username:password@localhost:5432/oyomanowar"
```

#### Option B: Use a Cloud Database (Recommended for beginners)
- **Supabase** (Free tier available): https://supabase.com
- **Railway** (Free tier available): https://railway.app
- **Neon** (Free tier available): https://neon.tech

### 3. Run Database Migrations
```bash
npx prisma migrate dev --name init
```

### 4. Generate Prisma Client
```bash
npx prisma generate
```

### 5. (Optional) Seed Database with Sample Data
Create a seed file to populate initial data.

### 6. Start Development Server
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users (with filters)
- `GET /api/users/[id]` - Get user by ID
- `PUT /api/users/[id]` - Update user
- `DELETE /api/users/[id]` - Delete user

### Reports
- `POST /api/reports` - Submit report
- `GET /api/reports` - Get all reports (with filters)
- `PUT /api/reports/[id]` - Update report status

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance` - Get attendance records

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages` - Get messages for user

## Database Schema Features

### User Management
- Complete user profiles with roles and ranks
- Unit command assignments
- Department assignments
- Profile images
- Emergency contacts

### Role-Based Access
- ADMIN
- STATE_COMMANDER
- AREA_COMMANDER
- UNIT_LEADER
- DEPARTMENT_HEAD
- MEMBER

### Attendance Tracking
- Date-based attendance
- Status: Present, Absent, Late, Excused
- Unit-level tracking
- Time logging
- Remarks support

### Report System
- Multiple report types (Monthly, Training, Community, Event, Incident)
- Approval workflow (Pending, Approved, Rejected)
- File attachments support
- Review tracking

### Messaging System
- General announcements
- Targeted messages (specific members or all)
- Priority levels
- Read status tracking

## Prisma Studio (Database GUI)
View and edit your database directly:
```bash
npx prisma studio
```

## Security Notes
1. Change all secrets in `.env.local` for production
2. Never commit `.env.local` to version control
3. Use strong JWT secrets
4. Implement rate limiting for production
5. Add proper authentication middleware

## Next Steps
1. Install PostgreSQL or set up cloud database
2. Run `npm install`
3. Configure `.env.local`
4. Run migrations: `npx prisma migrate dev`
5. Test API endpoints with Postman or Thunder Client
