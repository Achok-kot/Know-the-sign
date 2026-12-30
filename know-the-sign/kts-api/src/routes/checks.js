const router = require('express').Router()
const pool   = require('../db')

// POST /api/checks  — save a new check result
router.post('/', async (req, res) => {
  const { level, signs = [], county = '', lang = 'en' } = req.body
  if (!['g', 'y', 'r'].includes(level)) {
    return res.status(400).json({ error: 'Invalid level' })
  }
  try {
    const { rows } = await pool.query(
      'INSERT INTO checks (level, signs, county, lang) VALUES ($1, $2, $3, $4) RETURNING *',
      [level, signs, county, lang]
    )
    res.status(201).json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

// GET /api/checks  — list last 50 checks (anonymous)
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, level, signs, county, lang, created_at FROM checks ORDER BY created_at DESC LIMIT 50'
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

module.exports = router
