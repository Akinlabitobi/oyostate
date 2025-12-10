const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createSuperAdmin() {
  console.log('🔐 Creating Super Admin...\n');

  const email = 'superadmin@mow.com';
  const password = 'admin123'; // Change this!
  const fullName = 'Super Administrator';

  try {
    // Check if admin already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email }
    });

    if (existingAdmin) {
      console.log('❌ Super Admin already exists with email:', email);
      console.log('Please use different email or delete existing admin first.\n');
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create super admin
    const superAdmin = await prisma.user.create({
      data: {
        email,
        fullName,
        password: hashedPassword,
        membershipId: `ADMIN-${Date.now()}`,
        role: 'SUPER_ADMIN',
        rank: 'PRIVATE',
        gender: 'MALE',
        phone: '',
        areaCommand: 'HEAD_OFFICE'
      }
    });

    console.log('✅ Super Admin created successfully!\n');
    console.log('Login credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Email:    ', email);
    console.log('Password: ', password);
    console.log('Role:     ', superAdmin.role);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n⚠️  IMPORTANT: Change this password after first login!\n');
    console.log('🌐 Login at: http://localhost:3000/admin/login\n');

  } catch (error) {
    console.error('❌ Error creating Super Admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createSuperAdmin();
