// Utility helper functions

/**
 * Generate pagination metadata
 * @param {number} page - Current page
 * @param {number} limit - Items per page
 * @param {number} total - Total items
 * @returns {Object} Pagination metadata
 */
const generatePagination = (page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    currentPage: page,
    itemsPerPage: limit,
    totalItems: total,
    totalPages,
    hasNextPage,
    hasPrevPage,
    nextPage: hasNextPage ? page + 1 : null,
    prevPage: hasPrevPage ? page - 1 : null
  };
};

/**
 * Format API response with consistent structure
 * @param {boolean} success - Success status
 * @param {string} message - Response message
 * @param {*} data - Response data
 * @param {Object} pagination - Pagination metadata (optional)
 * @returns {Object} Formatted response
 */
const formatResponse = (success, message, data = null, pagination = null) => {
  const response = {
    success,
    message,
    timestamp: new Date().toISOString()
  };

  if (data !== null) {
    response.data = data;
  }

  if (pagination) {
    response.pagination = pagination;
  }

  return response;
};

/**
 * Format error response
 * @param {string} message - Error message
 * @param {Array} errors - Validation errors (optional)
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Formatted error response
 */
const formatError = (message, errors = null, statusCode = 400) => {
  const response = {
    success: false,
    message,
    timestamp: new Date().toISOString()
  };

  if (errors) {
    response.errors = errors;
  }

  return { response, statusCode };
};

/**
 * Sanitize SQL query parameters to prevent injection
 * @param {string} str - String to sanitize
 * @returns {string} Sanitized string
 */
const sanitizeSQL = (str) => {
  if (typeof str !== 'string') return str;
  return str.replace(/[;'"\\]/g, '');
};

/**
 * Build WHERE clause for search queries
 * @param {string} searchTerm - Search term
 * @param {Array} fields - Fields to search in
 * @returns {Object} WHERE clause and parameters
 */
const buildSearchQuery = (searchTerm, fields = ['content', 'author_name']) => {
  const sanitizedTerm = sanitizeSQL(searchTerm);
  const whereConditions = fields.map(field => `${field} LIKE ?`).join(' OR ');
  const parameters = fields.map(() => `%${sanitizedTerm}%`);
  
  return {
    whereClause: whereConditions,
    parameters
  };
};

/**
 * Build ORDER BY clause for sorting
 * @param {string} sortBy - Field to sort by
 * @param {string} order - Sort order (asc/desc)
 * @param {Array} allowedFields - Allowed fields for sorting
 * @returns {string} ORDER BY clause
 */
const buildOrderBy = (sortBy, order, allowedFields = ['created_at', 'likes_count', 'updated_at']) => {
  const field = allowedFields.includes(sortBy) ? sortBy : 'created_at';
  const sortOrder = order === 'asc' ? 'ASC' : 'DESC';
  return `${field} ${sortOrder}`;
};

/**
 * Calculate offset for pagination
 * @param {number} page - Current page
 * @param {number} limit - Items per page
 * @returns {number} Offset value
 */
const calculateOffset = (page, limit) => {
  return (page - 1) * limit;
};

/**
 * Validate and parse numeric parameters
 * @param {*} value - Value to validate
 * @param {number} defaultValue - Default value if invalid
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @returns {number} Validated number
 */
const validateNumber = (value, defaultValue, min = 1, max = Infinity) => {
  const num = parseInt(value);
  if (isNaN(num) || num < min || num > max) {
    return defaultValue;
  }
  return num;
};

module.exports = {
  generatePagination,
  formatResponse,
  formatError,
  sanitizeSQL,
  buildSearchQuery,
  buildOrderBy,
  calculateOffset,
  validateNumber
};
