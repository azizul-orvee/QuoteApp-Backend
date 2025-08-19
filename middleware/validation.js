const Joi = require('joi');

// Validation schemas
const schemas = {
  // User registration
  register: Joi.object({
    username: Joi.string().alphanum().min(3).max(50).required()
      .messages({
        'string.alphanum': 'Username must contain only alphanumeric characters',
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username must be at most 50 characters long',
        'any.required': 'Username is required'
      }),
    email: Joi.string().email().required()
      .messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
      }),
    password: Joi.string().min(6).required()
      .messages({
        'string.min': 'Password must be at least 6 characters long',
        'any.required': 'Password is required'
      })
  }),

  // User login
  login: Joi.object({
    email: Joi.string().email().required()
      .messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
      }),
    password: Joi.string().required()
      .messages({
        'any.required': 'Password is required'
      })
  }),

  // Quote creation/update
  quote: Joi.object({
    content: Joi.string().min(1).max(1000).required()
      .messages({
        'string.min': 'Quote content cannot be empty',
        'string.max': 'Quote content must be at most 1000 characters long',
        'any.required': 'Quote content is required'
      })
  }),

  // Profile update
  profile: Joi.object({
    username: Joi.string().alphanum().min(3).max(50).optional()
      .messages({
        'string.alphanum': 'Username must contain only alphanumeric characters',
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username must be at most 50 characters long'
      }),
    email: Joi.string().email().optional()
      .messages({
        'string.email': 'Please provide a valid email address'
      })
  }),

  // Pagination
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    sortBy: Joi.string().valid('created_at', 'likes_count', 'updated_at').default('created_at'),
    order: Joi.string().valid('asc', 'desc').default('desc')
  }),

  // Search
  search: Joi.object({
    q: Joi.string().min(1).max(100).required()
      .messages({
        'string.min': 'Search query cannot be empty',
        'string.max': 'Search query must be at most 100 characters long',
        'any.required': 'Search query is required'
      }),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
  })
};

// Validation middleware factory
const validate = (schemaName) => {
  return (req, res, next) => {
    const schema = schemas[schemaName];
    if (!schema) {
      return res.status(500).json({ message: 'Validation schema not found' });
    }

    const { error, value } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errorMessages = error.details.map(detail => detail.message);
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errorMessages 
      });
    }

    // Replace req.body with validated data
    req.body = value;
    next();
  };
};

// Query validation middleware
const validateQuery = (schemaName) => {
  return (req, res, next) => {
    const schema = schemas[schemaName];
    if (!schema) {
      return res.status(500).json({ message: 'Validation schema not found' });
    }

    const { error, value } = schema.validate(req.query, { abortEarly: false });
    
    if (error) {
      const errorMessages = error.details.map(detail => detail.message);
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errorMessages 
      });
    }

    // Replace req.query with validated data
    req.query = value;
    next();
  };
};

module.exports = { validate, validateQuery, schemas };
