const { Pool } = require('pg');
console.log('Conectando ao banco com URL:', process.env.DATABASE_URL); // debug

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // necessário para Neon
  },
});

pool.on('error', (err) => {
  console.error('Erro inesperado no pool do banco:', err);
});

module.exports = pool;