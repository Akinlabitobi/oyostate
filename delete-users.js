const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function deleteAllData() {
  try {
    // Delete in order to respect foreign key constraints
    console.log('Deleting all data...');
    
    await prisma.message.deleteMany({});
    console.log('✓ Deleted messages');
    
    await prisma.report.deleteMany({});
    console.log('✓ Deleted reports');
    
    await prisma.attendance.deleteMany({});
    console.log('✓ Deleted attendance records');
    
    await prisma.activity.deleteMany({});
    console.log('✓ Deleted activities');
    
    const userResult = await prisma.user.deleteMany({});
    console.log(`✓ Deleted ${userResult.count} users`);
    
    await prisma.unitCommand.deleteMany({});
    console.log('✓ Deleted unit commands');
    
    await prisma.department.deleteMany({});
    console.log('✓ Deleted departments');
    
    console.log('\n✅ All data deleted successfully!');
    console.log('Now run: npx prisma db push');
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

deleteAllData();
