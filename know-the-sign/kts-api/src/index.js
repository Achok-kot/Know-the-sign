require('dotenv').config()
const express = require('express')
const cors    = require('cors')

const checksRouter = require('./routes/checks')
const chwRouter    = require('./routes/chw')

const app  = express()
const PORT = process.env.PORT || 4000

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
app.use(express.json())

app.get('/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api/checks', checksRouter)
app.use('/api/chw',    chwRouter)

app.listen(PORT, () => console.log(`kts-api listening on port ${PORT}`))
