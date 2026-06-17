const express = require('express');
const { validateCreate, validateUpdate } = require('../validators/taskSchema');
const {
  listTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

router.get('/', listTasks);
router.post('/', validateCreate, createTask);
router.get('/:id', getTask);
router.patch('/:id', validateUpdate, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
