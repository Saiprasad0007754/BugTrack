const express = require('express')
const mongoose = require('mongoose')

const router = express.Router()

const connectionStates = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

router.get('/', (req, res) => {
  const database = connectionStates[mongoose.connection.readyState] || 'unknown'

  res.status(200).json({
    status: 'success',
    message: 'BugTrack API is running',
    database,
  })
})

module.exports = router
