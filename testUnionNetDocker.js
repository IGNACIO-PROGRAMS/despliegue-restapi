import { createPool } from 'mysql2/promise';

const pool = createPool({
  host: 'mysql',
  user: 'root',
  password: 'root',
  port: 3306,
  database: 'companydb'
});

(async () => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    console.log(rows);
  } catch (error) {
    console.error('Error de conexión:', error.message);
  }
})();
