const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting data migration...\n');

  // ===============================
  // LEADERSHIP DATA
  // ===============================
  console.log('📋 Migrating Leadership Data...');
  
  const leadershipData = [
    {
      key: 'state-commander',
      title: 'STATE COMMANDER',
      value: 'Commander Yeeken||The State Commander is the highest-ranking officer of the Oyo State Command, providing strategic leadership and direction for all operations. He oversees all departments, ensures effective coordination between units, and represents the organization in state-level engagements and initiatives.',
      imageUrl: '/image/yeeken.jpg',
      order: 1
    },
    {
      key: 'dsc-admin-logistics',
      title: 'DMC Akinola Akinkunmi Joseph',
      value: 'DSC ADMIN AND LOGISTICS||Overseeing administrative operations and logistics management for Oyo State Command, ensuring efficient coordination and resource allocation across all units.',
      imageUrl: '/image/akinkunmi.jpg',
      order: 2
    },
    {
      key: 'dsc-training-operations',
      title: 'DMC',
      value: 'DSC TRAINING AND OPERATIONS||Leading training programs and operational activities, developing the skills and capabilities of our members through structured programs and field exercises.',
      imageUrl: '/image/operation.jpg',
      order: 3
    },
    {
      key: 'dsc-finance-account',
      title: 'DMC Maleek Mujidat O.',
      value: 'DSC FINANCE AND ACCOUNT||Managing financial operations, budgeting, and accounting for the state command, ensuring fiscal responsibility and transparency.',
      imageUrl: '/image/finance.jpeg',
      order: 4
    },
    {
      key: 'amc-public-relations',
      title: 'AMC Adebiyi Ademiluyi JP FCSS',
      value: 'PUBLIC RELATIONS, MEDIA, AND COMMUNICATIONS||Managing public relations, media engagement, and communications strategy for Oyo State Command, enhancing our public image and outreach.',
      imageUrl: '/image/ijoba.jpeg',
      order: 5
    },
    {
      key: 'amc-intelligence',
      title: 'AMC MOSEBOLATAN BABATUNDE IDOWU',
      value: 'INTELLIGENCE AND INFORMATION GATHERING OFFICER||Leading intelligence operations and information gathering activities, ensuring security and strategic awareness across the command.',
      imageUrl: '/image/information.jpeg',
      order: 6
    }
  ];

  for (const leader of leadershipData) {
    await prisma.content.upsert({
      where: { section_key: { section: 'leadership', key: leader.key } },
      update: {
        title: leader.title,
        value: leader.value,
        imageUrl: leader.imageUrl,
        order: leader.order,
        type: 'profile',
        isActive: true
      },
      create: {
        section: 'leadership',
        key: leader.key,
        type: 'profile',
        title: leader.title,
        value: leader.value,
        imageUrl: leader.imageUrl,
        order: leader.order,
        isActive: true
      }
    });
    console.log(`✅ ${leader.title}`);
  }

  // ===============================
  // PAST COMMANDERS DATA
  // ===============================
  console.log('\n📋 Migrating Past Commanders Data...');
  
  const pastCommandersData = [
    {
      key: 'shola-bankola',
      title: 'Commander Shola Bankola',
      value: '1986 - 1990||Commander Shola Bankola served as State Commander from 1986 to 1990.',
      imageUrl: '/image/sholabankole.jpg',
      order: 1
    },
    {
      key: 'temitope-ebenezer',
      title: 'Commander Temitope Adebowale Ebenezer',
      value: '1994 - 1996||Commander Temitope Adebowale Ebenezer served as State Commander from 1994 to 1996.',
      imageUrl: '/image/ebinezeer.jpg',
      order: 2
    },
    {
      key: 'adedamola-peters',
      title: 'Commander Adedamola Peters',
      value: '1996 - 2000||Commander Adedamola Peters served as State Commander from 1996 to 2000.',
      imageUrl: '/image/ademolapeters.jpg',
      order: 3
    },
    {
      key: 'abdul-semiu-ssani',
      title: 'Assistant National Commander Abdul-Semiu Oluwafemi Ssani',
      value: '2000 - 2004||Assistant National Commander Abdul-Semiu Oluwafemi Ssani served as State Commander from 2000 to 2004.',
      imageUrl: '/image/alhajissni.jpg',
      order: 4
    },
    {
      key: 'adeoye-ayoade',
      title: 'Assistant National Commander Adeoye Ayoade K.',
      value: '2009 - 2018||Assistant National Commander Adeoye Ayoade K. served as State Commander from 2009 to 2018.',
      imageUrl: '/image/Adeoye.jpeg',
      order: 5
    },
    {
      key: 'akingbade-abidemi',
      title: 'Commander Akingbade Abidemi',
      value: '2018 - 2022||Commander Akingbade Abidemi served as State Commander from 2018 to 2022.',
      imageUrl: '/image/bidemi.jpg',
      order: 6
    }
  ];

  for (const commander of pastCommandersData) {
    await prisma.content.upsert({
      where: { section_key: { section: 'past-commanders', key: commander.key } },
      update: {
        title: commander.title,
        value: commander.value,
        imageUrl: commander.imageUrl,
        order: commander.order,
        type: 'profile',
        isActive: true
      },
      create: {
        section: 'past-commanders',
        key: commander.key,
        type: 'profile',
        title: commander.title,
        value: commander.value,
        imageUrl: commander.imageUrl,
        order: commander.order,
        isActive: true
      }
    });
    console.log(`✅ ${commander.title}`);
  }

  // ===============================
  // AREA COMMANDS DATA
  // ===============================
  console.log('\n📋 Migrating Area Commands Data...');
  
  const areaCommandsData = [
    {
      key: 'afijio',
      title: 'AFIJIO AREA COMMAND',
      commander: 'DSM S.O AKINYEMI',
      imageUrl: '/image/Afijio.jpeg',
      units: ['AKINMORIN', 'AWE', 'FIDITI', 'ILORA', 'SPED'],
      order: 1
    },
    {
      key: 'akinyele',
      title: 'AKINYELE AREA COMMAND',
      commander: 'DSM SULAIMON SODIQ O.',
      imageUrl: '/image/Akinyele.jpg',
      units: ['Orogun', 'Ajibode', 'Sasa', 'Ojoo', 'Akingbile', 'Moniya', 'Otun'],
      order: 2
    },
    {
      key: 'atiba',
      title: 'ATIBA AREA COMMAND',
      commander: 'DSM AYINLA OLANREWAJU T.',
      imageUrl: '/image/Atiba.jpg',
      units: ['OFIKI', 'AJAWA', 'OFA META', 'AGO-ARE', 'BAKATARI'],
      order: 3
    },
    {
      key: 'atisbo',
      title: 'ATISBO AREA COMMAND',
      commander: 'DSM MUSTAPHA NURUDEEN. A',
      imageUrl: '/image/Atisbo.jpg',
      units: ['TEDE', 'AGO-AMODU', 'IRAWO-ILE'],
      order: 4
    },
    {
      key: 'egbeda',
      title: 'EGBEDA AREA COMMAND',
      commander: 'DSM ANIMASHAUN ABDULMUJEEB D.',
      imageUrl: '/image/Egbeda.jpg',
      units: ['OSEGERE', 'OLODO/IYANA-CHURCH', 'KUOLA', 'OLOGUNERU', 'ERUNMU', 'AWOTAN'],
      order: 5
    },
    {
      key: 'ibadan-north',
      title: 'IBADAN NORTH AREA COMMAND',
      commander: 'DSM KOREDE TAJUDEEN A.',
      imageUrl: '/image/North.jpg',
      units: ['OJABA', 'OKE-OLUOKUN', 'BODIJA', 'YEMETU'],
      order: 6
    },
    {
      key: 'ibadan-north-west',
      title: 'IBADAN NORTH WEST AREA COMMAND',
      commander: 'DSM ADEBOWALE ALANI L.',
      imageUrl: '/image/Northwest.jpg',
      units: ['AGUGU', 'OKE-ADO', 'SANGO', 'BEERE', 'BERE', 'IBUDO'],
      order: 7
    },
    {
      key: 'ibadan-south-east',
      title: 'IBADAN SOUTH EAST AREA COMMAND',
      commander: 'DSM AKEREMALE TAJUDEEN',
      imageUrl: '/image/Southeast.jpg',
      units: ['ODINJO', 'IWO ROAD', 'MAPO', 'AGBOWO', 'AKOBO', 'ARAROMI', 'APETE'],
      order: 8
    },
    {
      key: 'ibadan-north-east',
      title: 'IBADAN NORTH EAST AREA COMMAND',
      commander: 'DSM AZEEZ ADEYINKA K.',
      imageUrl: '/image/Northeast.jpg',
      units: ['IREFIN', 'INALENDE/BODE', 'ONIREKE', 'AGODI'],
      order: 9
    },
    {
      key: 'ibadan-south-west',
      title: 'IBADAN SOUTH WEST AREA COMMAND',
      commander: 'DISM TAIWO MUHAMMAD B.',
      imageUrl: '/image/Southwest.jpg',
      units: ['ASHI', 'RING ROAD', 'IDI-ARERE', 'GEGE'],
      order: 10
    },
    {
      key: 'ido',
      title: 'IDO AREA COMMAND',
      commander: 'DSM ONIGBINDE MUDASHIR S.',
      imageUrl: '/image/Ido.jpg',
      units: ['APERIN', 'OLOGUNERU', 'AKUFO', 'BAKATARI'],
      order: 11
    },
    {
      key: 'irepo',
      title: 'IREPO AREA COMMAND',
      commander: 'DSM SALAMI ISAAC A.',
      imageUrl: '/image/Irepo.jpg',
      units: ['KISI', 'OKE-OLA'],
      order: 12
    },
    {
      key: 'iseyin',
      title: 'ISEYIN AREA COMMAND',
      commander: 'DSM SHOBANDE ADENIYI A.',
      imageUrl: '/image/Iseyin.jpg',
      units: ['TOWNSHIP', 'ITASA', 'KOSO', 'ISSEKE'],
      order: 13
    },
    {
      key: 'kajola',
      title: 'KAJOLA AREA COMMAND',
      commander: 'DSM ABDULAZEEZ OLADELE E.',
      imageUrl: '/image/Kajola.jpg',
      units: ['OKE-AHO', 'ILAJI-ILE', 'AYE-TI-OTO'],
      order: 14
    },
    {
      key: 'lagelu',
      title: 'LAGELU AREA COMMAND',
      commander: 'DSM BALOGUN BASHIRU A.',
      imageUrl: '/image/Lagelu.jpg',
      units: ['IYANA-OFFA', 'SAGBE', 'LALUPON', 'GBENA', 'KUTAYI', 'OYEDEJI', 'GBEDEGBEDE', 'OJO-EMO'],
      order: 15
    },
    {
      key: 'ogbomoso-north',
      title: 'OGBOMOSO NORTH AREA COMMAND',
      commander: 'DSM ABDULRASAQ YUSUF A.',
      imageUrl: '/image/North.jpg',
      units: ['JAGUN', 'OSUPA', 'AHOYAYA', 'OKE-ELERIN', 'SABO', 'CARETAKER'],
      order: 16
    },
    {
      key: 'ogbomoso-south',
      title: 'OGBOMOSO SOUTH AREA COMMAND',
      commander: 'DSM AYANLEKE ADEKUNLE T.',
      imageUrl: '/image/South.jpg',
      units: ['ABEDE', 'MASIFA', 'OTAMOKUN', 'IBAPON'],
      order: 17
    },
    {
      key: 'ogo-oluwa',
      title: 'OGO-OLUWA AREA COMMAND',
      commander: 'DSM OLUSESAN SAMSON A.',
      imageUrl: '/image/Ogooluwa.jpg',
      units: ['OJO-AROWOLO', 'AJAGBA', 'IKOYI IJERU'],
      order: 18
    },
    {
      key: 'oluyole',
      title: 'OLUYOLE AREA COMMAND',
      commander: 'DISM RAHMON TAJUDEEN R.',
      imageUrl: '/image/Oluyole.jpg',
      units: ['OJO-EMO', 'IDI-OKE', 'OLUWO-OKERE', 'ALAPE', 'OJEDEJI'],
      order: 19
    },
    {
      key: 'ona-ara',
      title: 'ONA ARA AREA COMMAND',
      commander: 'DSM JIMOH TAJUDEEN A.',
      imageUrl: '/image/Onaara.jpg',
      units: ['ONI & SONS', 'AKANRAN', 'AMULOKO'],
      order: 20
    },
    {
      key: 'oyo-east',
      title: 'OYO EAST AREA COMMAND',
      commander: 'DSM KAREEM WAHEED A.',
      imageUrl: '/image/East.jpg',
      units: ['KOSOBO', 'ILAJU', 'JABATA', 'OWODE', 'AGUNPOPO'],
      order: 21
    },
    {
      key: 'oyo-west',
      title: 'OYO WEST AREA COMMAND',
      commander: 'DSM BAKARE ABDUL-BAASIT. O',
      imageUrl: '/image/West.jpg',
      units: ['OJONGBODU', 'AJAAWA', 'AJILETE', 'ALANU'],
      order: 22
    },
    {
      key: 'saki-east',
      title: 'SAKI EAST AREA COMMAND',
      commander: 'DSM SALAMI NURENI A.',
      imageUrl: '/image/East.jpg',
      units: ['OGBOORO', 'AGO-AMODU'],
      order: 23
    },
    {
      key: 'saki-west',
      title: 'SAKI WEST AREA COMMAND',
      commander: 'DSM AYOOLA SIKIRU O.',
      imageUrl: '/image/West.jpg',
      units: ['TOWNSHIP'],
      order: 24
    },
    {
      key: 'surulere-oyo',
      title: 'SURULERE (OYO STATE) AREA COMMAND',
      commander: 'DSM HAMEED MUHTADEE',
      imageUrl: '/image/Surulere.jpg',
      units: ['IDO', 'ELEKOKAN', 'GBONGAN', 'AROWOMOLE'],
      order: 25
    },
    {
      key: 'aviation',
      title: 'AVIATION AREA COMMAND',
      commander: 'DSM ODERINDE ADEYINKA. J',
      imageUrl: '/image/Aviation.jpg',
      units: ['AIRPORT', 'CAC', 'AMULUDUN'],
      order: 26
    }
  ];

  for (const area of areaCommandsData) {
    const jsonValue = JSON.stringify({
      commander: area.commander,
      units: area.units
    });

    await prisma.content.upsert({
      where: { section_key: { section: 'area-commands', key: area.key } },
      update: {
        title: area.title,
        value: jsonValue,
        imageUrl: area.imageUrl,
        order: area.order,
        type: 'json',
        isActive: true
      },
      create: {
        section: 'area-commands',
        key: area.key,
        type: 'json',
        title: area.title,
        value: jsonValue,
        imageUrl: area.imageUrl,
        order: area.order,
        isActive: true
      }
    });
    console.log(`✅ ${area.title} - ${area.commander} (${area.units.length} units)`);
  }

  console.log('\n✅ Migration completed successfully!');
  console.log('\nSummary:');
  console.log(`- ${leadershipData.length} Leadership profiles`);
  console.log(`- ${pastCommandersData.length} Past Commanders`);
  console.log(`- ${areaCommandsData.length} Area Commands`);
}

main()
  .catch((e) => {
    console.error('❌ Migration failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
