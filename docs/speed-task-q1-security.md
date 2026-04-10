# Speed Task Q1: Debug Express API - Security & SQL Injection Fixes

## Original VULNERABLE Code (DON'T USE):
```javascript
// ❌ VULNERABLE TO SQL INJECTION
app.get('/campaigns/:id', async (req, res) => {
  const { id } = req.params;
  const result = await pool.query(
    `SELECT * FROM campaigns WHERE id = '${id}'`  // ❌ SQL Injection risk!
  );
  res.json(result.rows[0]);
});

// ❌ NO INPUT VALIDATION
app.post('/campaigns', async (req, res) => {
  const { name, budget } = req.body;
  await pool.query(
    `INSERT INTO campaigns (name, budget) VALUES ('${name}', ${budget})`  // ❌ SQL Injection!
  );
  res.status(201).send('Created');
});

// ❌ NO AUTHENTICATION
app.delete('/campaigns/:id', async (req, res) => {
  await pool.query(`DELETE FROM campaigns WHERE id = $1`, [req.params.id]);
  res.send('Deleted');
});

// ❌ NO RATE LIMITING
// ❌ NO ERROR HANDLING
// ❌ EXPOSES STACK TRACES
```

## Fixed SECURE Code (IMPLEMENTED):
```javascript
// ✅ PARAMETERIZED QUERIES (prevents SQL injection)
const result = await dbQuery(
  'SELECT * FROM campaigns WHERE id = $1',
  [id]  // ✅ Properly sanitized
);

// ✅ INPUT VALIDATION with express-validator
const validateCampaign = [
  body('name').trim().notEmpty().isLength({ min: 3, max: 255 }),
  body('budget').optional().isFloat({ min: 0 }),
  validate,
];

// ✅ JWT AUTHENTICATION
router.use(authMiddleware);

// ✅ RATE LIMITING (100 req/min/IP)
const limiter = rateLimit({
  windowMs: 60000,
  max: 100,
});

// ✅ SOFT DELETE (instead of hard delete)
await dbQuery(
  `UPDATE campaigns SET deleted_at = CURRENT_TIMESTAMP WHERE id = $1`,
  [id]
);

// ✅ ERROR HANDLING
const errorHandler = (err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    success: false,
    error: { message: err.message }
  });
};
```

## Security Improvements:
1. ✅ **SQL Injection Prevention**: All queries use parameterized statements
2. ✅ **Input Validation**: express-validator sanitizes all inputs
3. ✅ **JWT Authentication**: Protected routes require valid tokens
4. ✅ **Rate Limiting**: Prevents brute-force attacks (100 req/min)
5. ✅ **Soft Deletes**: Data preservation and audit trail
6. ✅ **Helmet.js**: Security headers (XSS, clickjacking, etc.)
7. ✅ **CORS Configuration**: Controlled cross-origin requests
8. ✅ **Error Handling**: No stack traces exposed in production
