require('dotenv').config()

const cors = require('cors')
const express = require('express')
const {
  connectDB,
  logMongoConnectionError,
  redactSensitiveValues,
} = require('./config/db')
const authRoutes = require('./routes/auth.routes')
const bugRoutes = require('./routes/bug.routes')
const healthRoutes = require('./routes/health.routes')

const app = express()
const port = Number(process.env.PORT || 5000)
function redactDiagnostic(value) {
  let diagnostic = redactSensitiveValues(value)
  const jwtSecret = process.env.JWT_SECRET

  if (jwtSecret) {
    diagnostic = diagnostic.split(jwtSecret).join('[REDACTED_JWT_SECRET]')
  }

  return diagnostic
}

const allowedOrigins = new Set([
  'http://localhost:5173',
  ...(process.env.CLIENT_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
])

app.use(cors({
  origin(origin, callback) {
    callback(null, !origin || allowedOrigins.has(origin))
  },
}))
app.use(express.json())
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/bugs', bugRoutes)

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
})

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error)
  }

  const statusCode = error.statusCode || error.status || 500

  if (statusCode >= 500) {
    console.error(`Request failed: ${redactDiagnostic(error.name || 'Error')}`)
    console.error(`Error message: ${redactDiagnostic(error.message || 'No message provided.')}`)
    if (error.stack) {
      console.error(`Error stack:\n${redactDiagnostic(error.stack)}`)
    }
  }

  const response = {
    status: 'error',
    message:
      statusCode >= 500
        ? 'Internal server error'
        : error.type === 'entity.parse.failed'
          ? 'Invalid JSON request body.'
          : error.message,
  }

  if (statusCode < 500 && Array.isArray(error.details)) {
    response.errors = error.details
  }

  return res.status(statusCode).json(response)
})

async function startServer() {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.')
  }

  await connectDB()

  return new Promise((resolve, reject) => {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`BugTrack API listening on port ${port}`)
      resolve(server)
    })

    server.once('error', reject)
  })
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('BugTrack API startup failed.')
    logMongoConnectionError(error)
    process.exitCode = 1
  })
}

module.exports = { app, startServer }
