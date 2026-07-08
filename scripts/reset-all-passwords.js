const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const DEFAULT_PASSWORD = '12345678';

async function resetAllPasswords() {
  console.log('Resetting all user passwords to the default...\n');

  try {
    const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10);

    const result = await prisma.user.updateMany({
      data: { password: hashedPassword },
    });

    console.log(`Updated ${result.count} user(s) to the default password "${DEFAULT_PASSWORD}".`);
    console.log('Every user should change their password after logging in.');
  } catch (error) {
    console.error('Error resetting passwords:', error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

resetAllPasswords();
