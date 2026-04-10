const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { validateCampaign } = require('../middleware/validation');
const { query: dbQuery } = require('../config/database');
const createHttpError = require('http-errors');

// All routes are protected
router.use(authMiddleware);

// @route   GET /api/campaigns
// @desc    Get all campaigns with filtering, sorting, and pagination
// @access  Private
router.get('/', async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = 'created_at',
      order = 'DESC',
      status,
      client_id,
      search,
    } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);
    const validSortFields = ['created_at', 'name', 'budget', 'spend', 'roas', 'ctr', 'status'];
    const sortField = validSortFields.includes(sort) ? sort : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    // Build where clause
    let whereConditions = ['c.deleted_at IS NULL'];
    let params = [];
    let paramCount = 1;

    if (status) {
      whereConditions.push(`c.status = $${paramCount}`);
      params.push(status);
      paramCount++;
    }

    if (client_id) {
      whereConditions.push(`c.client_id = $${paramCount}`);
      params.push(client_id);
      paramCount++;
    }

    if (search) {
      whereConditions.push(`(c.name ILIKE $${paramCount} OR cl.name ILIKE $${paramCount})`);
      params.push(`%${search}%`);
      paramCount++;
    }

    const whereClause = whereConditions.join(' AND ');

    // Get campaigns
    const campaignsQuery = `
      SELECT 
        c.*,
        cl.name AS client_name,
        cl.industry AS client_industry
      FROM campaigns c
      LEFT JOIN clients cl ON c.client_id = cl.id
      WHERE ${whereClause}
      ORDER BY c.${sortField} ${sortOrder}
      LIMIT $${paramCount} OFFSET $${paramCount + 1}
    `;

    params.push(parseInt(limit), offset);

    const campaignsResult = await dbQuery(campaignsQuery, params);

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM campaigns c
      LEFT JOIN clients cl ON c.client_id = cl.id
      WHERE ${whereClause}
    `;

    const countResult = await dbQuery(countQuery, params.slice(0, -2));
    const total = parseInt(countResult.rows[0].total);

    res.status(200).json({
      success: true,
      data: {
        campaigns: campaignsResult.rows,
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

// @route   GET /api/campaigns/:id
// @desc    Get single campaign by ID
// @access  Private
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await dbQuery(
      `SELECT 
        c.*,
        cl.name AS client_name,
        cl.industry AS client_industry,
        cl.website AS client_website
       FROM campaigns c
       LEFT JOIN clients cl ON c.client_id = cl.id
       WHERE c.id = $1 AND c.deleted_at IS NULL`,
      [id]
    );

    if (result.rows.length === 0) {
      throw createHttpError(404, 'Campaign not found');
    }

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/campaigns
// @desc    Create new campaign
// @access  Private
router.post('/', validateCampaign, async (req, res, next) => {
  try {
    const {
      name,
      client_id,
      status = 'draft',
      objective,
      target_audience,
      budget = 0,
      spend = 0,
      impressions = 0,
      clicks = 0,
      conversions = 0,
      start_date,
      end_date,
      channels,
    } = req.body;

    const result = await dbQuery(
      `INSERT INTO campaigns 
        (name, client_id, status, objective, target_audience, budget, spend, 
         impressions, clicks, conversions, start_date, end_date, channels)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       RETURNING *`,
      [
        name,
        client_id,
        status,
        objective,
        target_audience,
        budget,
        spend,
        impressions,
        clicks,
        conversions,
        start_date,
        end_date,
        channels ? JSON.stringify(channels) : null,
      ]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/campaigns/:id
// @desc    Update campaign
// @access  Private
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if campaign exists
    const existing = await dbQuery(
      'SELECT * FROM campaigns WHERE id = $1 AND deleted_at IS NULL',
      [id]
    );

    if (existing.rows.length === 0) {
      throw createHttpError(404, 'Campaign not found');
    }

    const {
      name,
      status,
      objective,
      target_audience,
      budget,
      spend,
      impressions,
      clicks,
      conversions,
      start_date,
      end_date,
      channels,
    } = req.body;

    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (name !== undefined) {
      updates.push(`name = $${paramCount}`);
      values.push(name);
      paramCount++;
    }
    if (status !== undefined) {
      updates.push(`status = $${paramCount}`);
      values.push(status);
      paramCount++;
    }
    if (objective !== undefined) {
      updates.push(`objective = $${paramCount}`);
      values.push(objective);
      paramCount++;
    }
    if (target_audience !== undefined) {
      updates.push(`target_audience = $${paramCount}`);
      values.push(target_audience);
      paramCount++;
    }
    if (budget !== undefined) {
      updates.push(`budget = $${paramCount}`);
      values.push(budget);
      paramCount++;
    }
    if (spend !== undefined) {
      updates.push(`spend = $${paramCount}`);
      values.push(spend);
      paramCount++;
    }
    if (impressions !== undefined) {
      updates.push(`impressions = $${paramCount}`);
      values.push(impressions);
      paramCount++;
    }
    if (clicks !== undefined) {
      updates.push(`clicks = $${paramCount}`);
      values.push(clicks);
      paramCount++;
    }
    if (conversions !== undefined) {
      updates.push(`conversions = $${paramCount}`);
      values.push(conversions);
      paramCount++;
    }
    if (start_date !== undefined) {
      updates.push(`start_date = $${paramCount}`);
      values.push(start_date);
      paramCount++;
    }
    if (end_date !== undefined) {
      updates.push(`end_date = $${paramCount}`);
      values.push(end_date);
      paramCount++;
    }
    if (channels !== undefined) {
      updates.push(`channels = $${paramCount}`);
      values.push(JSON.stringify(channels));
      paramCount++;
    }

    if (updates.length === 0) {
      throw createHttpError(400, 'No fields to update');
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const result = await dbQuery(
      `UPDATE campaigns SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/campaigns/:id
// @desc    Soft delete campaign
// @access  Private
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await dbQuery(
      `UPDATE campaigns 
       SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING id, name`,
      [id]
    );

    if (result.rows.length === 0) {
      throw createHttpError(404, 'Campaign not found');
    }

    res.status(200).json({
      success: true,
      message: 'Campaign deleted successfully',
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
