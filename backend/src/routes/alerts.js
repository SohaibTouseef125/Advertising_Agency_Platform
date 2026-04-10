const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { query: dbQuery } = require('../config/database');
const createHttpError = require('http-errors');

// All routes are protected
router.use(authMiddleware);

// @route   GET /api/alerts
// @desc    Get alerts for user with filtering
// @access  Private
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, is_read, severity } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereConditions = ['a.user_id = $1'];
    let params = [req.user.id];
    let paramCount = 2;

    if (is_read !== undefined) {
      whereConditions.push(`a.is_read = $${paramCount}`);
      params.push(is_read === 'true');
      paramCount++;
    }

    if (severity) {
      whereConditions.push(`a.severity = $${paramCount}`);
      params.push(severity);
      paramCount++;
    }

    const whereClause = whereConditions.join(' AND ');

    const result = await dbQuery(
      `SELECT 
        a.*,
        c.name AS campaign_name
       FROM alerts a
       LEFT JOIN campaigns c ON a.campaign_id = c.id
       WHERE ${whereClause}
       ORDER BY a.created_at DESC
       LIMIT $${paramCount} OFFSET $${paramCount + 1}`,
      [...params, parseInt(limit), offset]
    );

    const countResult = await dbQuery(
      `SELECT COUNT(*) as total FROM alerts a WHERE ${whereClause}`,
      params
    );

    const total = parseInt(countResult.rows[0].total);

    res.status(200).json({
      success: true,
      data: {
        alerts: result.rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/alerts/:id/read
// @desc    Mark alert as read
// @access  Private
router.put('/:id/read', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await dbQuery(
      `UPDATE alerts 
       SET is_read = TRUE 
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      throw createHttpError(404, 'Alert not found');
    }

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/alerts/read-all
// @desc    Mark all alerts as read
// @access  Private
router.put('/read-all', async (req, res, next) => {
  try {
    const result = await dbQuery(
      `UPDATE alerts 
       SET is_read = TRUE 
       WHERE user_id = $1 AND is_read = FALSE`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      message: `Marked ${result.rowCount} alerts as read`,
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/alerts/unread-count
// @desc    Get unread alert count
// @access  Private
router.get('/unread-count', async (req, res, next) => {
  try {
    const result = await dbQuery(
      'SELECT COUNT(*) as count FROM alerts WHERE user_id = $1 AND is_read = FALSE',
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      data: {
        unreadCount: parseInt(result.rows[0].count),
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
