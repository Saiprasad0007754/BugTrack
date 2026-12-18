const { body, param, query } = require('express-validator')
const validateRequest = require('../middleware/validate-request')

const categories = ['UI', 'Backend', 'Database', 'Authentication']
const severities = ['Low', 'Medium', 'High', 'Critical']
const statuses = ['Open', 'In Progress', 'Resolved', 'Closed']

const validBugId = () =>
  param('id').isMongoId().withMessage('Bug id must be a valid MongoDB id.')

const createBugValidators = [
  body('title')
    .exists()
    .withMessage('Title is required.')
    .bail()
    .isString()
    .withMessage('Title must be a string.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title is required.'),
  body('description')
    .exists()
    .withMessage('Description is required.')
    .bail()
    .isString()
    .withMessage('Description must be a string.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Description is required.'),
  body('category')
    .exists()
    .withMessage('Category is required.')
    .bail()
    .isIn(categories)
    .withMessage('Category must be UI, Backend, Database, or Authentication.'),
  body('severity')
    .exists()
    .withMessage('Severity is required.')
    .bail()
    .isIn(severities)
    .withMessage('Severity must be Low, Medium, High, or Critical.'),
  body('status')
    .optional()
    .isIn(statuses)
    .withMessage('Status must be Open, In Progress, Resolved, or Closed.'),
  validateRequest,
]

const listBugValidators = [
  query('search')
    .optional()
    .isString()
    .withMessage('Search must be a string.')
    .bail()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Search must be 200 characters or fewer.'),
  query('status')
    .optional()
    .isIn(statuses)
    .withMessage('Status must be Open, In Progress, Resolved, or Closed.'),
  query('severity')
    .optional()
    .isIn(severities)
    .withMessage('Severity must be Low, Medium, High, or Critical.'),
  query('category')
    .optional()
    .isIn(categories)
    .withMessage('Category must be UI, Backend, Database, or Authentication.'),
  validateRequest,
]

const bugIdValidators = [
  validBugId(),
  validateRequest,
]

const updateBugValidators = [
  validBugId(),
  body('title')
    .optional()
    .isString()
    .withMessage('Title must be a string.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty.'),
  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a string.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Description cannot be empty.'),
  body('category')
    .optional()
    .isIn(categories)
    .withMessage('Category must be UI, Backend, Database, or Authentication.'),
  body('severity')
    .optional()
    .isIn(severities)
    .withMessage('Severity must be Low, Medium, High, or Critical.'),
  body('status')
    .optional()
    .isIn(statuses)
    .withMessage('Status must be Open, In Progress, Resolved, or Closed.'),
  body().custom((_body, { req }) => {
    const editableFields = ['title', 'description', 'category', 'severity', 'status']
    if (!editableFields.some((field) => Object.prototype.hasOwnProperty.call(req.body || {}, field))) {
      throw new Error('Provide at least one editable field to update.')
    }
    return true
  }),
  validateRequest,
]

module.exports = {
  bugIdValidators,
  createBugValidators,
  listBugValidators,
  updateBugValidators,
}
