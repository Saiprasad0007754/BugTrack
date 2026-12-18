const { validationResult } = require('express-validator')

function validateRequest(req, res, next) {
  const errors = validationResult(req)

  if (errors.isEmpty()) {
    return next()
  }

  const error = new Error('Validation failed.')
  error.statusCode = 400
  error.details = errors.array().map(({ path, msg }) => ({
    field: path,
    message: msg,
  }))

  return next(error)
}

module.exports = validateRequest
