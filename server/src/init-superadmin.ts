import pool from './db';
import { hashPassword } from './auth';

async function initSuperAdmin() {
  try {
    console.log('Checking for existing superadmin...');
    
    const [users] = await pool.execute(
      'SELECT id FROM users WHERE role = ?',
      ['superadmin']
    );

    if ((users as any[]).length === 0) {
      console.log('Creating default superadmin...');
      const hashedPassword = await hashPassword('superadmin123');
      await pool.execute(
        'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
        ['superadmin@infou.com', hashedPassword, 'Super Admin', 'superadmin']
      );
      console.log('\n✅ Default superadmin created successfully!');
      console.log('   Email: superadmin@infou.com');
      console.log('   Password: superadmin123');
    } else {
      console.log('✅ Superadmin already exists');
    }
    process.exit(0);
  } catch (error: any) {
    console.error('Failed to create superadmin:', error.message);
    if (error.code === 'ER_NO_SUCH_TABLE') {
      console.log('\n❌ The users table does not exist.');
      console.log('Please create it first by running: bun run setup');
    }
    process.exit(1);
  }
}

initSuperAdmin();
