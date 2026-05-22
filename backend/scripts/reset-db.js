const fs = require('fs');
const path = require('path');
const { getPool } = require('../src/db/pool');

async function resetDb() {
  const pool = getPool();

  console.log('Dropping all tables...');
  await pool.query(`
    DROP TABLE IF EXISTS project_members CASCADE;
    DROP TABLE IF EXISTS tasks CASCADE;
    DROP TABLE IF EXISTS projects CASCADE;
    DROP TABLE IF EXISTS users CASCADE;
  `);
  console.log('All tables dropped.');

  const schemaPath = path.join(__dirname, '..', '..', 'database', 'schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');

  console.log('Recreating tables from schema...');
  await pool.query(schema);
  console.log('Database schema applied.');

  await pool.end();
  console.log('Database reset complete. Ready for a fresh start.');
}

resetDb().catch((error) => {
  console.error('Database reset failed.');
  console.error(error);
  process.exit(1);
});
