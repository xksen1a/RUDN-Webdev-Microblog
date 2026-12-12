import fs from 'fs';
import path from 'path';
import pg from 'pg';
import { fileURLToPath } from 'url';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function reset() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const seedPath = path.join(__dirname, 'seed.sql');

  const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
  const seedSql = fs.readFileSync(seedPath, 'utf-8');

  console.log('Попытка сброса и создания таблиц...');
  try {
    await pool.query(schemaSql);
    console.log('Схема успешно применена.');
  } catch (error: any) {
    console.log('Предупреждение при применении схемы:', error.message || error);
  }

  console.log('Попытка заполнения начальными данными...');
  try {
    await pool.query(seedSql);
    console.log('Данные успешно вставлены.');
  } catch (error: any) {
    console.log('Предупреждение при вставке данных:', error.message || error);
  }

  console.log('Работа скрипта завершена.');
  await pool.end();
}

reset();
