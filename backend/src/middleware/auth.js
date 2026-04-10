const jwt = require('jsonwebtoken');
const createHttpError = require('http-errors');

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createHttpError(401, 'No token provided, authorization denied');
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(createHttpError(401, 'Invalid token'));
    }
    if (error.name === 'TokenExpiredError') {
      return next(createHttpError(401, 'Token expired'));
    }
    next(error);
  }
};

module.exports = { authMiddleware };
