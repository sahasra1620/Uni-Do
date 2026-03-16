require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/auth', require('./src/routes/auth'))
app.use('/tasks', require('./src/routes/tasks'))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  const status = err.status || 500
  res.status(status).json({ error: err.message || 'Internal Server Error' })
})

app.listen(PORT, () => {
  console.log(`Uni-Do server running on port ${PORT}`)
})

module.exports = app
