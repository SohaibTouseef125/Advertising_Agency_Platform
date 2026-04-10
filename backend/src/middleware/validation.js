const { body, param, query, validationResult } = require('express-validator');
const createHttpError = require('http-errors');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw createHttpError(400, 'Validation failed', {
      errors: errors.array().map((err) => ({
        field: err.path || err.param,
        message: err.msg,
      })),
    });
  }
  next();
};

// Campaign validation rules
const validateCampaign = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Campaign name is required')
    .isLength({ min: 3, max: 255 })
    .withMessage('Campaign name must be between 3 and 255 characters'),

  body('client_id')
    .isUUID()
    .withMessage('Valid client ID is required'),

  body('status')
    .optional()
    .isIn(['draft', 'active', 'paused', 'completed', 'archived'])
    .withMessage('Invalid status value'),

  body('budget')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Budget must be a positive number'),

  body('objective')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Objective must be less than 500 characters'),

  body('target_audience')
    .optional()
    .trim(),

  body('start_date')
    .optional()
    .isISO8601()
    .withMessage('Invalid start date format'),

  body('end_date')
    .optional()
    .isISO8601()
    .withMessage('Invalid end date format'),

  validate,
];

module.exports = {
  validate,
  validateCampaign,
};
