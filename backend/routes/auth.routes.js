const express = require('express')
const {
  getProfile,
  login,
  register,
} = require('../controllers/auth.controller')
const requireAuth = require('../middleware/auth.middleware')
const {
  loginValidators,
  registerValidators,
} = require('../validators/auth.validators')

const router = express.Router()

router.post('/register', registerValidators, register)
router.post('/login', loginValidators, login)
router.get('/me', requireAuth, getProfile)

module.exports = router
