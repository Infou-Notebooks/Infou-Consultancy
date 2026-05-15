import pool from './db';

async function seedSchemes() {
  try {
    console.log('Seeding schemes...');

    // Get superadmin ID for created_by
    const [users] = await pool.execute(
      'SELECT id FROM users WHERE role = ? LIMIT 1',
      ['superadmin']
    );

    const superadminId = (users as any[]).length > 0 ? (users as any[])[0].id : 1;

    const schemes = [
      {
        name: 'MSME Registration',
        description: 'Register your business under the Micro, Small and Medium Enterprises Development Act. Benefits include priority sector lending, lower interest rates, government tender preferences, and protection against delayed payments.',
        type: 'MSME',
      },
      {
        name: 'GST Registration',
        description: 'Get your Goods and Services Tax registration for seamless interstate trade and input tax credit benefits. Mandatory for businesses with turnover above threshold limits.',
        type: 'GST',
      },
      {
        name: 'FSSAI Food License',
        description: 'Obtain Food Safety and Standards Authority of India license for food business operations. Required for manufacturers, storage, transporters, retailers, and food service establishments.',
        type: 'FSSAI',
      },
      {
        name: 'ISO 9001:2015 Certification',
        description: 'Quality Management System certification for improved business processes and customer satisfaction. Internationally recognized standard for quality management.',
        type: 'ISO',
      },
      {
        name: 'Trademark Registration',
        description: 'Protect your brand name, logo, or tagline with trademark registration. Valid for 10 years with renewal options. Provides legal protection against infringement.',
        type: 'Trademark',
      },
      {
        name: 'ISO 14001:2015 Certification',
        description: 'Environmental Management System certification demonstrating commitment to environmental protection and sustainability. Helps meet regulatory requirements.',
        type: 'ISO',
      },
      {
        name: 'Import Export Code (IEC)',
        description: 'Obtain Importer Exporter Code from DGFT for international trade operations. Mandatory for importing or exporting goods and services from India.',
        type: 'Other',
      },
      {
        name: 'Udyam Registration',
        description: 'New online MSME registration replacing Udyog Aadhaar. Single window registration for micro, small, and medium enterprises with lifetime validity.',
        type: 'MSME', 
      },
      {
        name: 'Startup India Registration',
        description: 'Register under Startup India initiative for tax benefits, easier compliance, and access to funding. Available for entities up to 10 years old with turnover under 100 crores.',
        type: 'Other',
      },
      {
        name: 'Shop and Establishment License',
        description: 'State-level registration for commercial establishments. Required for shops, hotels, restaurants, and other businesses. Covers working hours, leave policies, and employee welfare.',
        type: 'Other',
      },
      {
        name: 'Professional Tax Registration',
        description: 'Register for professional tax deduction applicable to salaried employees and professionals. Mandatory in most states for businesses with employees.',
        type: 'Other',
      },
      {
        name: 'ISO 45001:2018 Certification',
        description: 'Occupational Health and Safety Management System certification. Demonstrates commitment to workplace safety and helps reduce workplace incidents.',
        type: 'ISO',
      },
    ];

    for (const scheme of schemes) {
      // Check if scheme already exists
      const [existing] = await pool.execute(
        'SELECT id FROM schemes WHERE name = ?',
        [scheme.name]
      );

      if ((existing as any[]).length === 0) {
        await pool.execute(
          'INSERT INTO schemes (name, description, type, created_by) VALUES (?, ?, ?, ?)',
          [scheme.name, scheme.description, scheme.type, superadminId]
        );
        console.log(`✅ Created: ${scheme.name}`);
      } else {
        console.log(`⏭️  Skipped (exists): ${scheme.name}`);
      }
    }

    console.log('\n✅ Schemes seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed schemes:', error);
    process.exit(1);
  }
}

seedSchemes();
