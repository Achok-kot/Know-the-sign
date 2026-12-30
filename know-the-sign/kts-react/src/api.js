const BASE = import.meta.env.VITE_API_URL || '/api'

export async function saveCheck({ level, signs, county, lang }) {
  const res = await fetch(`${BASE}/checks`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ level, signs, county, lang }),
  })
  if (!res.ok) throw new Error('Failed to save check')
  return res.json()
}

export async function fetchHistory() {
  const res = await fetch(`${BASE}/checks`)
  if (!res.ok) throw new Error('Failed to fetch history')
  return res.json()
}

export async function fetchCHWStats() {
  const res = await fetch(`${BASE}/chw/stats`)
  if (!res.ok) throw new Error('Failed to fetch stats')
  return res.json()
}
