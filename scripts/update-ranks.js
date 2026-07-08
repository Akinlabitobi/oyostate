// Script to update existing user ranks from old system to new Man O' War hierarchy
const { Client } = require('pg');

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function updateRanks() {
  try {
    await client.connect();
    console.log('Connected to database');
    
    // First, get all users with their current ranks
    const result = await client.query('SELECT id, email, rank FROM "User"');
    console.log(`Found ${result.rows.length} users`);
    
    // Temporarily set rank column to text type to avoid enum constraint
    console.log('\nStep 1: Converting rank column to text...');
    await client.query('ALTER TABLE "User" ALTER COLUMN rank TYPE text');
    
    // Update ranks based on mapping
    const rankMapping = {
      'CADET': 'PRIVATE',
      'RECRUIT': 'PRIVATE',
      'MEMBER': 'CORPORAL',
      'OFFICER': 'INSPECTOR',
      'COMMANDER': 'COMMANDER',
      'SENIOR_COMMANDER': 'CHIEF_SUPERINTENDENT'
    };
    
    console.log('\nStep 2: Updating user ranks...');
    for (const user of result.rows) {
      const newRank = rankMapping[user.rank] || 'PRIVATE';
      console.log(`  ${user.email}: ${user.rank} → ${newRank}`);
      await client.query('UPDATE "User" SET rank = $1 WHERE id = $2', [newRank, user.id]);
    }
    
    console.log('\n✓ All users updated successfully!');
    console.log('\nNow run: npx prisma db push');
    console.log('This will create the new enum and set the column back to enum type.');
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await client.end();
  }
}

updateRanks();
