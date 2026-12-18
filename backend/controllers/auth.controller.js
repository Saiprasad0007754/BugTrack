const bcrypt = require('bcryptjs')
const User = require('../models/User')
const { createAuthToken } = require('../utils/auth-token')

function createError(message, statusCode) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

function serializeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  }
}

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body
    const existingUser = await User.findOne({ email }).select('_id')

    if (existingUser) {
      throw createError('An account with this email already exists.', 409)
    }

    const user = new User({ name, email, password })
    const token = createAuthToken(user._id)
    await user.save()

    return res.status(201).json({
      status: 'success',
      token,
      user: serializeUser(user),
    })
  } catch (error) {
    if (error.code === 11000) {
      error.statusCode = 409
      error.message = 'An account with this email already exists.'
    }

    return next(error)
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email }).select('+password')

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw createError('Invalid email or password.', 401)
    }

    return res.status(200).json({
      status: 'success',
      token: createAuthToken(user._id),
      user: serializeUser(user),
    })
  } catch (error) {
    return next(error)
  }
}

function getProfile(req, res) {
  return res.status(200).json({
    status: 'success',
    user: req.user,
  })
}

module.exports = { register, login, getProfile }
