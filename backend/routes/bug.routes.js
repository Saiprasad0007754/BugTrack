const express = require('express')
const {
  createBug,
  deleteBug,
  getBug,
  listBugs,
  updateBug,
} = require('../controllers/bug.controller')
const requireAuth = require('../middleware/auth.middleware')
const {
  bugIdValidators,
  createBugValidators,
  listBugValidators,
  updateBugValidators,
} = require('../validators/bug.validators')

const router = express.Router()

router.use(requireAuth)
router.post('/', createBugValidators, createBug)
router.get('/', listBugValidators, listBugs)
router.get('/:id', bugIdValidators, getBug)
router.put('/:id', updateBugValidators, updateBug)
router.delete('/:id', bugIdValidators, deleteBug)

module.exports = router
