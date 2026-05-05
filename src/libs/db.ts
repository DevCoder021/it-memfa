import mysql from 'mysql2/promise';

// Création du pool de connexions
const pool = mysql.createPool({
  host: process.env.DATABASE_HOST || 'localhost',
  user: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || '',
  database: process.env.DATABASE_NAME || 'it_memfa_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function getSystemHealth() {
  // TODO: Remplacer par la vraie requête SQL
  // const [rows] = await pool.query('SELECT * FROM system_health ORDER BY created_at DESC LIMIT 1');
  // return rows[0];
  
  // Mock actuel
  return {
    uptime: "99.9%",
    cpu: "34%",
    ram: "61%",
    storage: "48%",
    alerts: 0
  };
}

export async function getRecentLogs() {
  // TODO: Remplacer par SELECT * FROM logs ORDER BY id DESC LIMIT 5
  return [
    { action: "Backup terminé", time: "2 min", status: "ok" },
    { action: "Admin ajouté", time: "15 min", status: "info" },
  ];
}