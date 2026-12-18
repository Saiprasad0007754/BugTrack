const jwt = require('jsonwebtoken')

function getJwtSecret() {
  const secret = process.env.JWT_SECRET

  if (!secret) {
    const error = new Error('JWT_SECRET is not configured.')
    error.statusCode = 500
    throw error
  }

  return secret
}

function createAuthToken(userId) {
  return jwt.sign({ sub: userId.toString() }, getJwtSecret(), {
    expiresIn: '1d',
  })
}

function verifyAuthToken(token) {
  return jwt.verify(token, getJwtSecret())
}

module.exports = { createAuthToken, verifyAuthToken }
