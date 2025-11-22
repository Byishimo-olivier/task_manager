const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

// @route   GET /api/tasks
// @desc    Get all tasks for logged-in user
// @access  Private
router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );

    res.json({
      success: true,
      count: result.rows.length,
      tasks: result.rows,
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error while fetching tasks' 
    });
  }
});

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private
router.post(
  '/',
  [
    authMiddleware,
    body('title').trim().notEmpty().withMessage('Task title is required'),
  ],
  async (req, res) => {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ 
          success: false, 
          errors: errors.array() 
        });
      }

      const { title } = req.body;

      const result = await db.query(
        'INSERT INTO tasks (user_id, title) VALUES ($1, $2) RETURNING *',
        [req.userId, title]
      );

      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        task: result.rows[0],
      });
    } catch (error) {
      console.error('Create task error:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Server error while creating task' 
      });
    }
  }
);

// @route   PUT /api/tasks/:id
// @desc    Update a task
// @access  Private
router.put(
  '/:id',
  [
    authMiddleware,
    body('title').optional().trim().notEmpty().withMessage('Task title cannot be empty'),
  ],
  async (req, res) => {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ 
          success: false, 
          errors: errors.array() 
        });
      }

      const { id } = req.params;
      const { title, completed, timeSpent } = req.body;

      // Check if task exists and belongs to user
      const taskCheck = await db.query(
        'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
        [id, req.userId]
      );

      if (taskCheck.rows.length === 0) {
        return res.status(404).json({ 
          success: false, 
          message: 'Task not found' 
        });
      }

      // Build update query dynamically
      let updateFields = [];
      let values = [];
      let paramCount = 1;

      if (title !== undefined) {
        updateFields.push(`title = $${paramCount}`);
        values.push(title);
        paramCount++;
      }

      if (completed !== undefined) {
        updateFields.push(`completed = $${paramCount}`);
        values.push(completed);
        paramCount++;

        if (completed) {
          updateFields.push(`completed_at = CURRENT_TIMESTAMP`);
          if (timeSpent !== undefined) {
            updateFields.push(`time_spent = $${paramCount}`);
            values.push(timeSpent);
            paramCount++;
          }
        } else {
          updateFields.push(`completed_at = NULL, time_spent = NULL`);
        }
      }

      updateFields.push(`updated_at = CURRENT_TIMESTAMP`);
      values.push(id, req.userId);

      const query = `
        UPDATE tasks 
        SET ${updateFields.join(', ')} 
        WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
        RETURNING *
      `;

      const result = await db.query(query, values);

      res.json({
        success: true,
        message: 'Task updated successfully',
        task: result.rows[0],
      });
    } catch (error) {
      console.error('Update task error:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Server error while updating task' 
      });
    }
  }
);

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
// @access  Private
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if task exists and belongs to user
    const result = await db.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error while deleting task' 
    });
  }
});

module.exports = router;
