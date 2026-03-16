const express = require('express')
const router = express.Router()
const authenticate = require('../middleware/authenticate')
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/tasksController')

router.get('/', authenticate, getTasks)
router.post('/', authenticate, createTask)
router.put('/:id', authenticate, updateTask)
router.delete('/:id', authenticate, deleteTask)

module.exports = router
