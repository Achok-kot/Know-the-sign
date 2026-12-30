const router = require('express').Router()
const pool   = require('../db')

// GET /api/chw/stats  — aggregated stats for the CHW dashboard
router.get('/stats', async (req, res) => {
  try {
    const [totals, signs, counties] = await Promise.all([
      pool.query(`
        SELECT level, COUNT(*)::int AS count
        FROM checks GROUP BY level
      `),
      pool.query(`
        SELECT unnest(signs) AS sign, COUNT(*)::int AS count
        FROM checks GROUP BY sign ORDER BY count DESC LIMIT 10
      `),
      pool.query(`
        SELECT county, COUNT(*)::int AS count
        FROM checks WHERE county <> ''
        GROUP BY county ORDER BY count DESC
      `),
    ])

    res.json({
      totals:   totals.rows,
      signs:    signs.rows,
      counties: counties.rows,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

module.exports = router
