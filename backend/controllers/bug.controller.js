const { matchedData } = require('express-validator')
const Bug = require('../models/Bug')

function createError(message, statusCode) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function ensureOwner(bug, userId) {
  if (bug.createdBy.toString() !== userId) {
    throw createError('You are not allowed to access this bug.', 403)
  }
}

async function createBug(req, res) {
  const { title, description, category, severity, status } = req.body
  const bug = await Bug.create({
    title,
    description,
    category,
    severity,
    ...(status ? { status } : {}),
    createdBy: req.user.id,
  })

  return res.status(201).json({
    status: 'success',
    bug,
  })
}

async function listBugs(req, res) {
  const { search, status, severity, category } = matchedData(req, {
    locations: ['query'],
  })
  const filter = { createdBy: req.user.id }

  if (status) filter.status = status
  if (severity) filter.severity = severity
  if (category) filter.category = category
  if (search) {
    const searchPattern = new RegExp(escapeRegExp(search), 'i')
    filter.$or = [
      { title: searchPattern },
      { description: searchPattern },
    ]
  }

  const bugs = await Bug.find(filter).sort({ createdAt: -1, _id: -1 })

  return res.status(200).json({
    status: 'success',
    results: bugs.length,
    bugs,
  })
}

async function getBug(req, res) {
  const bug = await Bug.findById(req.params.id)

  if (!bug) {
    throw createError('Bug not found.', 404)
  }

  ensureOwner(bug, req.user.id)

  return res.status(200).json({
    status: 'success',
    bug,
  })
}

async function updateBug(req, res) {
  const bug = await Bug.findById(req.params.id)

  if (!bug) {
    throw createError('Bug not found.', 404)
  }

  ensureOwner(bug, req.user.id)

  for (const field of ['title', 'description', 'category', 'severity', 'status']) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
      bug[field] = req.body[field]
    }
  }

  await bug.save()

  return res.status(200).json({
    status: 'success',
    bug,
  })
}

async function deleteBug(req, res) {
  const bug = await Bug.findById(req.params.id)

  if (!bug) {
    throw createError('Bug not found.', 404)
  }

  ensureOwner(bug, req.user.id)
  await bug.deleteOne()

  return res.status(200).json({
    status: 'success',
    message: 'Bug deleted successfully.',
  })
}

module.exports = { createBug, deleteBug, getBug, listBugs, updateBug }
