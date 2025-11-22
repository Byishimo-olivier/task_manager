const { Client } = require('pg');
require('dotenv').config();

const setupDatabase = async () => {
  // Connect to PostgreSQL without specifying a database
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: 'postgres', // Connect to default postgres database
  });

  try {
    await client.connect();
    console.log('📡 Connected to PostgreSQL server');

    // Check if database exists
    const result = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [process.env.DB_NAME || 'task_manager']
    );

    if (result.rows.length === 0) {
      // Create database
      await client.query(`CREATE DATABASE ${process.env.DB_NAME || 'task_manager'}`);
      console.log(`✅ Database '${process.env.DB_NAME || 'task_manager'}' created successfully`);
    } else {
      console.log(`ℹ️  Database '${process.env.DB_NAME || 'task_manager'}' already exists`);
    }

    await client.end();
    console.log('🎉 Database setup complete! Now run: npm run migrate');
  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    console.error('\nPlease ensure:');
    console.error('1. PostgreSQL is installed and running');
    console.error('2. Your .env file has correct DB credentials');
    console.error('3. The PostgreSQL user has permission to create databases');
    process.exit(1);
  }
};

setupDatabase();
