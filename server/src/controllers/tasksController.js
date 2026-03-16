const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function getTasks(req, res, next) {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' }
    })
    res.json(tasks)
  } catch (err) {
    next(err)
  }
}

async function createTask(req, res, next) {
  try {
    const { description, priority } = req.body

    if (!description || description.trim() === '') {
      return res.status(400).json({ error: 'Description is required' })
    }

    const task = await prisma.task.create({
      data: {
        description: description.trim(),
        priority: priority || 'MEDIUM',
        userId: req.user.id
      }
    })

    res.status(201).json(task)
  } catch (err) {
    next(err)
  }
}

async function updateTask(req, res, next) {
  try {
    const taskId = parseInt(req.params.id)

    const existing = await prisma.task.findUnique({ where: { id: taskId } })
    if (!existing) return res.status(404).json({ error: 'Task not found' })
    if (existing.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' })

    const { description, priority, completed } = req.body
    const data = {}
    if (description !== undefined) data.description = description.trim()
    if (priority !== undefined) data.priority = priority
    if (completed !== undefined) data.completed = completed

    const updated = await prisma.task.update({ where: { id: taskId }, data })
    res.json(updated)
  } catch (err) {
    next(err)
  }
}

async function deleteTask(req, res, next) {
  try {
    const taskId = parseInt(req.params.id)

    const existing = await prisma.task.findUnique({ where: { id: taskId } })
    if (!existing) return res.status(404).json({ error: 'Task not found' })
    if (existing.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' })

    await prisma.task.delete({ where: { id: taskId } })
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}

module.exports = { getTasks, createTask, updateTask, deleteTask }
