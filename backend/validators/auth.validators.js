const { body } = require('express-validator')
const validateRequest = require('../middleware/validate-request')

const validPassword = (field) =>
  body(field)
    .exists()
    .withMessage('Password is required.')
    .bail()
    .isString()
    .withMessage('Password must be a string.')
    .bail()
    .notEmpty()
    .withMessage('Password is required.')
    .bail()
    .custom((password) => Buffer.byteLength(password, 'utf8') <= 72)
    .withMessage('Password must not exceed 72 UTF-8 bytes.')

const registerValidators = [
  body('name')
    .exists()
    .withMessage('Name is required.')
    .bail()
    .isString()
    .withMessage('Name must be a string.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Name is required.'),
  body('email')
    .exists()
    .withMessage('Email is required.')
    .bail()
    .isString()
    .withMessage('Email must be a string.')
    .bail()
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('A valid email address is required.'),
  validPassword('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long.'),
  validateRequest,
]

const loginValidators = [
  body('email')
    .exists()
    .withMessage('Email is required.')
    .bail()
    .isString()
    .withMessage('Email must be a string.')
    .bail()
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('A valid email address is required.'),
  validPassword('password'),
  validateRequest,
]

module.exports = { registerValidators, loginValidators }
