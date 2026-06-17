const { validationResult } = require('express-validator');
const { v4: uuidv4 } = require('uuid');
const { getAll, getById, create, update, remove } = require('../data/tasks');

function handleValidation(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(422).json({ errors: errors.array() });
    return false;
  }
  return true;
}

function listTasks(req, res) {
  const tasks = getAll(req.query.status);
  res.status(200).json(tasks);
}

function getTask(req, res) {
  const task = getById(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(200).json(task);
}

function createTask(req, res) {
  if (!handleValidation(req, res)) return;

  const now = new Date().toISOString();
  const task = {
    id: uuidv4(),
    title: req.body.title,
    description: req.body.description || '',
    status: req.body.status || 'todo',
    createdAt: now,
    updatedAt: now,
  };

  create(task);
  res.status(201).json(task);
}

function updateTask(req, res) {
  if (!handleValidation(req, res)) return;

  const existing = getById(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, description, status } = req.body;
  const updates = { updatedAt: new Date().toISOString() };

  if (title !== undefined) updates.title = title;
  if (description !== undefined) updates.description = description;
  if (status !== undefined) updates.status = status;

  const task = update(req.params.id, updates);
  res.status(200).json(task);
}

function deleteTask(req, res) {
  const deleted = remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(204).send();
}

module.exports = {
  listTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
