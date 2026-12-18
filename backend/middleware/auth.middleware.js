const mongoose = require('mongoose')
const User = require('../models/User')
const { verifyAuthToken } = require('../utils/auth-token')

function createAuthError(message, statusCode = 401) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

async function requireAuth(req, res, next) {
  const authorization = req.get('authorization') || ''
  const bearerMatch = authorization.match(/^Bearer\s+(\S+)$/i)

  if (!bearerMatch) {
    return next(createAuthError('Authentication token is required.'))
  }

  try {
    const payload = verifyAuthToken(bearerMatch[1])

    if (
      !payload ||
      typeof payload === 'string' ||
      typeof payload.sub !== 'string' ||
      !mongoose.isValidObjectId(payload.sub)
    ) {
      throw createAuthError('Invalid authentication token.')
    }

    const user = await User.findById(payload.sub).select('_id name email role')

    if (!user) {
      throw createAuthError('The user for this token no longer exists.')
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    }

    return next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(createAuthError('Authentication token has expired.'))
    }

    if (error.name === 'JsonWebTokenError') {
      return next(createAuthError('Invalid authentication token.'))
    }

    return next(error)
  }
}

module.exports = requireAuth
