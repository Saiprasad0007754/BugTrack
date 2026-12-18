const dns = require('node:dns')
const mongoose = require('mongoose')

function redactSensitiveValues(value) {
  let message = String(value ?? '')
  const mongoUri = process.env.MONGO_URI

  if (mongoUri) {
    message = message.split(mongoUri).join('[REDACTED_MONGO_URI]')

    const credentials = mongoUri.match(/^mongodb(?:\+srv)?:\/\/([^/?#@]+)@/i)
    if (credentials) {
      for (const credential of credentials[1].split(':')) {
        if (credential) {
          message = message.split(credential).join('[REDACTED]')
          try {
            const decodedCredential = decodeURIComponent(credential)
            if (decodedCredential !== credential) {
              message = message.split(decodedCredential).join('[REDACTED]')
            }
          } catch {
            // Keep the raw credential redacted if it contains invalid encoding.
          }
        }
      }
    }
  }

  return message.replace(
    /mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi,
    '[REDACTED_MONGO_URI]',
  )
}

function getTroubleshootingAdvice(error) {
  const code = String(error.code ?? '')
  const details = `${error.name ?? ''} ${code} ${error.message ?? ''}`.toLowerCase()

  if (details.includes('mongoparseerror') || details.includes('invalid scheme')) {
    return 'Check that MONGO_URI uses mongodb:// or mongodb+srv:// and is not a placeholder. URL-encode special characters in credentials.'
  }

  if (
    code === '18' ||
    details.includes('authentication failed') ||
    details.includes('auth failed')
  ) {
    return 'Verify the database username, password, and authentication database in your private environment configuration. URL-encode special characters in credentials.'
  }

  if (code === 'ENOTFOUND' || details.includes('getaddrinfo')) {
    return 'Check the MongoDB hostname and DNS/network access.'
  }

  if (code === 'ECONNREFUSED') {
    return 'Check that the local MongoDB service is running and the host and port are correct.'
  }

  if (
    details.includes('selection timeout') ||
    details.includes('serverselection') ||
    code === 'ETIMEDOUT'
  ) {
    return 'Check network access, Atlas IP access-list rules, cluster availability, and the hostname in your private environment configuration.'
  }

  return 'Check the MongoDB URI format, database availability, and network or Atlas IP access-list settings. Keep credentials private.'
}

function logMongoConnectionError(error) {
  const errorName = redactSensitiveValues(error.name || 'Error')
  const errorMessage = redactSensitiveValues(error.message || 'No error message provided.')
  const errorCode = error.code
  const safeCode =
    typeof errorCode === 'string' || typeof errorCode === 'number'
      ? redactSensitiveValues(errorCode)
      : null

  console.error('MongoDB connection failed.')
  console.error(`Error name: ${errorName}`)
  console.error(`Error message: ${errorMessage}`)
  console.error(`Error code: ${safeCode ?? 'not provided'}`)
  console.error(`Troubleshooting: ${getTroubleshootingAdvice(error)}`)
}

async function connectDB() {
  const mongoUri = process.env.MONGO_URI

  if (!mongoUri) {
    throw new Error('MONGO_URI must be set in the backend environment.')
  }

  dns.setServers(['8.8.8.8', '8.8.4.4'])
  await mongoose.connect(mongoUri)
  console.log('MongoDB connected successfully.')
}

module.exports = { connectDB, logMongoConnectionError, redactSensitiveValues }
