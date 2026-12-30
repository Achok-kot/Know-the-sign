const { Pool } = require('pg')
require('dotenv').config()

const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
  : new Pool({
      host:     process.env.DB_HOST     || 'localhost',
      port:     parseInt(process.env.DB_PORT || '5432'),
      database: process.env.DB_NAME     || 'kts',
      user:     process.env.DB_USER     || 'kts',
      password: process.env.DB_PASSWORD || 'kts',
    })

pool.query(`
  CREATE TABLE IF NOT EXISTS checks (
    id         SERIAL PRIMARY KEY,
    level      VARCHAR(1),
    signs      TEXT[],
    county     VARCHAR(100),
    lang       VARCHAR(10),
    created_at TIMESTAMPTZ DEFAULT NOW()
  )
`).catch(err => console.error('Migration failed:', err.message))

module.exports = pool
