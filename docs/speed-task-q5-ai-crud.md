# Speed Task Q5: AI-Generated CRUD Routes

## Prompt Used:
"Generate a complete RESTful CRUD API for a 'clients' resource in Express.js with PostgreSQL, including JWT authentication, input validation, and error handling."

## Generated Code:

```javascript
// routes/clients.js
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { body } = require('express-validator');
const { query: dbQuery } = require('../config/database');
const createHttpError = require('http-errors');

router.use(authMiddleware);

// GET /api/clients - List all clients with pagination
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let query = 'SELECT * FROM clients WHERE deleted_at IS NULL';
    const params = [];

    if (search) {
      query += ' AND (name ILIKE $1 OR industry ILIKE $1)';
      params.push(`%${search}%`);
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(parseInt(limit), offset);

    const result = await dbQuery(query, params);
    
    res.json({
      success: true,
      data: result.rows,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/clients - Create new client
router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('industry').trim().notEmpty().withMessage('Industry is required'),
  body('website').optional().isURL().withMessage('Invalid URL'),
  validate
], async (req, res, next) => {
  try {
    const { name, industry, website, competitors } = req.body;
    
    const result = await dbQuery(
      'INSERT INTO clients (name, industry, website, competitors) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, industry, website, competitors || []]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// GET /api/clients/:id - Get single client
router.get('/:id', async (req, res, next) => {
  try {
    const result = await dbQuery(
      'SELECT * FROM clients WHERE id = $1 AND deleted_at IS NULL',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      throw createHttpError(404, 'Client not found');
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// PUT /api/clients/:id - Update client
router.put('/:id', async (req, res, next) => {
  try {
    const { name, industry, website, competitors } = req.body;
    
    const result = await dbQuery(
      `UPDATE clients 
       SET name = COALESCE($1, name), 
           industry = COALESCE($2, industry),
           website = COALESCE($3, website),
           competitors = COALESCE($4, competitors),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5 AND deleted_at IS NULL
       RETURNING *`,
      [name, industry, website, competitors, req.params.id]
    );

    if (result.rows.length === 0) {
      throw createHttpError(404, 'Client not found');
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/clients/:id - Soft delete client
router.delete('/:id', async (req, res, next) => {
  try {
    const result = await dbQuery(
      `UPDATE clients 
       SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING id, name`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      throw createHttpError(404, 'Client not found');
    }

    res.json({ success: true, message: 'Client deleted', data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
```

## Key Features:
✅ Full CRUD operations
✅ JWT authentication
✅ Input validation
✅ Pagination support
✅ Search functionality
✅ Soft deletes
✅ Error handling
✅ Parameterized queries (SQL injection safe)
