// Script to upload members from CSV to database
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

// Default password for all members - they can change it later
const DEFAULT_PASSWORD = 'manowar2024';

// Rank mapping from CSV to database enum
const rankMapping = {
  'PRIVATE': 'PRIVATE',
  'LANCE CORPORAL': 'LANCE_CORPORAL',
  'CORPORAL': 'CORPORAL',
  'SERGEANT': 'SERGEANT',
  'INSPECTOR': 'INSPECTOR',
  'CHIEF INSPECTOR': 'CHIEF_INSPECTOR',
  'ASSISTANT SUPERINTENDENT II': 'ASSISTANT_SUPERINTENDENT_II',
  'ASSISTANT SUPERINTENDENT 2': 'ASSISTANT_SUPERINTENDENT_II',
  'ASMO II': 'ASSISTANT_SUPERINTENDENT_II',
  'ASMO 11': 'ASSISTANT_SUPERINTENDENT_II',
  'ASM II': 'ASSISTANT_SUPERINTENDENT_II',
  'ASM 2': 'ASSISTANT_SUPERINTENDENT_II',
  'ASM2': 'ASSISTANT_SUPERINTENDENT_II',
  'ASMOW II': 'ASSISTANT_SUPERINTENDENT_II',
  'ASSISTANT SUPERINTENDENT I': 'ASSISTANT_SUPERINTENDENT_I',
  'ASSISTANT SUPERINTENDENT 1': 'ASSISTANT_SUPERINTENDENT_I',
  'ASMO I': 'ASSISTANT_SUPERINTENDENT_I',
  'ASMO 1': 'ASSISTANT_SUPERINTENDENT_I',
  'ASM I': 'ASSISTANT_SUPERINTENDENT_I',
  'ASM 1': 'ASSISTANT_SUPERINTENDENT_I',
  'ASM1': 'ASSISTANT_SUPERINTENDENT_I',
  'ASMOW 1': 'ASSISTANT_SUPERINTENDENT_I',
  'ASMOW I': 'ASSISTANT_SUPERINTENDENT_I',
  'DEPUTY SUPERINTENDENT': 'DEPUTY_SUPERINTENDENT',
  'DSM': 'DEPUTY_SUPERINTENDENT',
  'DSMO': 'DEPUTY_SUPERINTENDENT',
  'DSMOW': 'DEPUTY_SUPERINTENDENT',
  'DEPUTY SUPT': 'DEPUTY_SUPERINTENDENT',
  'DSP': 'DEPUTY_SUPERINTENDENT',
  'SUPERINTENDENT': 'SUPERINTENDENT',
  'SMO': 'SUPERINTENDENT',
  'SUPRINTENDENT': 'SUPERINTENDENT',
  'SUPRETENDENT': 'SUPERINTENDENT',
  'SMO2': 'SUPERINTENDENT',
  'CHIEF SUPERINTENDENT': 'CHIEF_SUPERINTENDENT',
  'CSM': 'CHIEF_SUPERINTENDENT',
  'CSMO': 'CHIEF_SUPERINTENDENT',
  'CHIEF SUPRITENDENT': 'CHIEF_SUPERINTENDENT',
  'CHIEF SUPRETENDENT': 'CHIEF_SUPERINTENDENT',
  'CHIEF SUP': 'CHIEF_SUPERINTENDENT',
  'ASSISTANT COMMANDER': 'ASSISTANT_COMMANDER',
  'ASST. AREA COMMANDER': 'ASSISTANT_COMMANDER',
  'AMC': 'ASSISTANT_COMMANDER',
  'AC': 'ASSISTANT_COMMANDER',
  'ASSISTANT MAN O\'WAR COMMANDER': 'ASSISTANT_COMMANDER',
  'ASSISTANT MAN O WAR COMMANDER': 'ASSISTANT_COMMANDER',
  'MOWN ASST CMDR': 'ASSISTANT_COMMANDER',
  'MOWN ASS. COMDR': 'ASSISTANT_COMMANDER',
  'DEPUTY COMMANDER': 'DEPUTY_COMMANDER',
  'D COMMANDER': 'DEPUTY_COMMANDER',
  'COMMANDER': 'COMMANDER',
  'ASSISTANT NATIONAL COMMANDER': 'ASSISTANT_NATIONAL_COMMANDER',
  'ASSISTANT STATE COMMANDER': 'ASSISTANT_COMMANDER',
  'DEPUTY STATE COMMANDER': 'DEPUTY_COMMANDER',
  'STATE ASSISTANT COMMANDER': 'ASSISTANT_COMMANDER',
  'UNIT PROVOST': 'INSPECTOR',
  'TRAINING OFFICER': 'INSPECTOR',
  'CTO': 'CHIEF_INSPECTOR',
  'CHIEF TRAINING OFFICER': 'CHIEF_INSPECTOR',
  'MAN O WAR SUPERINTENDENT': 'SUPERINTENDENT',
  'MAN O\' WAR SUPERINTENDENT': 'SUPERINTENDENT',
  'MOWN SUPERINTENDENT': 'SUPERINTENDENT',
  'MOW SUPERINTENDENT': 'SUPERINTENDENT',
  'SUPERINTENDENT OF MAN O WAR': 'SUPERINTENDENT',
  'SUPERINTENDENT OF MAN O\'WAR': 'SUPERINTENDENT',
  'MOWN INSPECTOR': 'INSPECTOR',
  'MOW INSPECTOR': 'INSPECTOR',
  'MOWN ASST. SUPT': 'ASSISTANT_SUPERINTENDENT_I',
  'MOWN ASS. SUPT. II': 'ASSISTANT_SUPERINTENDENT_II',
  'MOWN ASSISTANT INSPECTOR': 'INSPECTOR',
  'ASSISTANT INSPECTOR 2': 'INSPECTOR',
  'MOWN SERGEANT': 'SERGEANT',
  'MOW SERGEANT': 'SERGEANT',
  'O SERGEANT': 'SERGEANT',
  'MOWN PERSONNEL': 'PRIVATE',
  'MEMBER': 'PRIVATE',
  'STATESMAN': 'PRIVATE',
  'PATRIOT': 'PRIVATE',
  'NIL': 'PRIVATE',
  'NO RANK': 'PRIVATE',
  'NILL': 'PRIVATE',
  'NO': 'PRIVATE',
  '': 'PRIVATE',
};

function parseRank(rankStr) {
  if (!rankStr) return 'PRIVATE';
  const normalizedRank = rankStr.trim().toUpperCase();
  return rankMapping[normalizedRank] || 'PRIVATE';
}

function parseCSVLine(line) {
  // Handle CSV with quoted fields
  const values = [];
  let current = '';
  let inQuotes = false;

  for (let j = 0; j < line.length; j++) {
    const char = line[j];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      values.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  values.push(current.trim());
  return values;
}

function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const headers = parseCSVLine(lines[0]);

  const members = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;

    const values = parseCSVLine(line);

    const member = {};
    headers.forEach((header, index) => {
      member[header] = values[index] || '';
    });

    members.push(member);
  }

  return members;
}

function generateMembershipId(index) {
  const year = new Date().getFullYear();
  const paddedIndex = String(index).padStart(5, '0');
  return `MOW/OY/${year}/${paddedIndex}`;
}

function cleanPhoneNumber(phone) {
  if (!phone) return null;
  // Remove non-numeric characters
  let cleaned = String(phone).replace(/[^0-9]/g, '');
  // If it's a Nigerian number, ensure it starts with 0
  if (cleaned.length === 10 && !cleaned.startsWith('0')) {
    cleaned = '0' + cleaned;
  }
  // If it starts with 234, convert to local format
  if (cleaned.startsWith('234')) {
    cleaned = '0' + cleaned.substring(3);
  }
  return cleaned || null;
}

async function uploadMembers() {
  const csvPath = path.join(__dirname, '..', 'data', 'oyo list.csv');
  
  console.log('Reading CSV file...');
  const members = parseCSV(csvPath);
  console.log(`Found ${members.length} members in CSV`);
  
  // Hash the default password
  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10);
  
  let successCount = 0;
  let errorCount = 0;
  let skipCount = 0;
  const errors = [];
  const processedEmails = new Set();

  // National ID / state form numbers are unique in the DB, but the CSV has
  // many junk placeholders ("Nil", "Yes", "Oyo", "001"...) repeated across
  // members. Track which values are already claimed so a collision just
  // drops the field instead of failing the whole row.
  const existingNids = await prisma.user.findMany({
    where: { nationalIdCardNumber: { not: null } },
    select: { nationalIdCardNumber: true },
  });
  const usedNids = new Set(existingNids.map(u => u.nationalIdCardNumber));

  const existingSfns = await prisma.user.findMany({
    where: { stateFormNumber: { not: null } },
    select: { stateFormNumber: true },
  });
  const usedSfns = new Set(existingSfns.map(u => u.stateFormNumber));

  for (let i = 0; i < members.length; i++) {
    const member = members[i];
    
    const email = member['EMAIL']?.trim().toLowerCase();
    const surname = member['SURNAME']?.trim();
    const firstName = member['FIRST NAME']?.trim();
    const lastName = member['LAST NAME']?.trim();
    
    // Skip if no email or already processed
    if (!email || email === '' || processedEmails.has(email)) {
      skipCount++;
      continue;
    }
    
    // Validate email format
    if (!email.includes('@') || !email.includes('.')) {
      console.log(`Skipping invalid email: ${email}`);
      skipCount++;
      continue;
    }
    
    processedEmails.add(email);
    
    const fullName = [firstName, lastName, surname].filter(Boolean).join(' ') || 'Unknown';
    
    try {
      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email }
      });
      
      if (existingUser) {
        console.log(`User already exists: ${email}`);
        skipCount++;
        continue;
      }
      
      let nid = member['NATIONAL IDCARD NUMBER']?.trim() || null;
      if (nid && usedNids.has(nid)) nid = null;
      else if (nid) usedNids.add(nid);

      let sfn = member['STATE FORM NUMBER']?.trim() || null;
      if (sfn && usedSfns.has(sfn)) sfn = null;
      else if (sfn) usedSfns.add(sfn);

      const membershipId = nid || sfn || generateMembershipId(i + 1);

      // Create user
      await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          fullName,
          surname: surname || null,
          firstName: firstName || null,
          lastName: lastName || null,
          phone: cleanPhoneNumber(member['WHATSAPP NUMBER']),
          whatsappNumber: cleanPhoneNumber(member['WHATSAPP NUMBER']),
          membershipId: `${membershipId}-${i}`, // Ensure uniqueness
          nationalIdCardNumber: nid,
          stateFormNumber: sfn,
          homeAddress: member['HOME ADDRESS']?.trim() || null,
          address: member['HOME ADDRESS']?.trim() || null,
          areaCommand: member['AREA COMMAND']?.trim() || null,
          rank: parseRank(member['RANK']),
          yearOfRankConfirmation: member['YEAR OF RANK CONFIRMATION']?.trim() || null,
          yearOfIntake: member['YEAR OF INTAKE']?.trim() || null,
          educationQualification: member['HIGHEST EDUCATION QUALIFICATION']?.trim() || null,
          occupation: member['OCCUPATION']?.trim() || null,
          role: 'MEMBER',
          status: 'ACTIVE',
        }
      });
      
      successCount++;
      console.log(`Created user ${successCount}: ${fullName} (${email})`);
      
    } catch (error) {
      errorCount++;
      errors.push({ email, error: error.message });
      console.error(`Error creating user ${email}: ${error.message}`);
    }
  }
  
  console.log('\n=== Upload Summary ===');
  console.log(`Total in CSV: ${members.length}`);
  console.log(`Successfully created: ${successCount}`);
  console.log(`Skipped (duplicates/invalid): ${skipCount}`);
  console.log(`Errors: ${errorCount}`);
  console.log(`\nDefault password for all members: ${DEFAULT_PASSWORD}`);
  console.log('Members can log in and change their details on the profile page.');
  
  if (errors.length > 0) {
    console.log('\nErrors:');
    errors.forEach(e => console.log(`  - ${e.email}: ${e.error}`));
  }
}

uploadMembers()
  .then(() => {
    console.log('\nUpload completed!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  })
  .finally(() => {
    prisma.$disconnect();
  });
