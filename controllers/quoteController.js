const { getQuoteRepository, getUserRepository } = require('../config/database');
const { 
  formatResponse, 
  formatError, 
  generatePagination, 
  buildSearchQuery, 
  buildOrderBy, 
  calculateOffset,
  validateNumber 
} = require('../utils/helpers');

class QuoteController {
  /**
   * Get all quotes with pagination and filtering
   */
  static async getAllQuotes(req, res) {
    try {
      const { page, limit, sortBy, order } = req.query;
      
      // Validate and set pagination parameters
      const currentPage = validateNumber(page, 1, 1);
      const itemsPerPage = validateNumber(limit, 10, 1, 100);
      const offset = calculateOffset(currentPage, itemsPerPage);
      
      // Build ORDER BY clause
      const orderBy = buildOrderBy(sortBy, order);
      const quoteRepository = getQuoteRepository();

      // Get total count
      const totalQuotes = await quoteRepository.count();

      // Build order options for TypeORM
      let orderOptions = {};
      if (orderBy === 'created_at DESC') {
        orderOptions = { created_at: 'DESC' };
      } else if (orderBy === 'created_at ASC') {
        orderOptions = { created_at: 'ASC' };
      } else if (orderBy === 'likes_count DESC') {
        orderOptions = { likes_count: 'DESC' };
      } else if (orderBy === 'likes_count ASC') {
        orderOptions = { likes_count: 'ASC' };
      } else if (orderBy === 'updated_at DESC') {
        orderOptions = { updated_at: 'DESC' };
      } else if (orderBy === 'updated_at ASC') {
        orderOptions = { updated_at: 'ASC' };
      } else {
        orderOptions = { created_at: 'DESC' };
      }

      // Get quotes with pagination using TypeORM
      const quotes = await quoteRepository.find({
        relations: ['author'],
        order: orderOptions,
        skip: offset,
        take: itemsPerPage
      });

      // Transform quotes to include author_username
      const transformedQuotes = quotes.map(quote => ({
        ...quote,
        author_username: quote.author?.username || quote.author_name
      }));

      // Generate pagination metadata
      const pagination = generatePagination(currentPage, itemsPerPage, totalQuotes);

      const response = formatResponse(
        true,
        'Quotes retrieved successfully',
        transformedQuotes,
        pagination
      );

      res.json(response);
    } catch (error) {
      console.error('Get all quotes error:', error);
      const { response, statusCode } = formatError(
        'Failed to retrieve quotes',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Get quote by ID
   */
  static async getQuoteById(req, res) {
    try {
      const { id } = req.params;
      const quoteRepository = getQuoteRepository();

      const quote = await quoteRepository.findOne({
        where: { id: parseInt(id) },
        relations: ['author']
      });

      if (!quote) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Transform quote to include author_username
      const transformedQuote = {
        ...quote,
        author_username: quote.author?.username || quote.author_name
      };

      const response = formatResponse(
        true,
        'Quote retrieved successfully',
        transformedQuote
      );

      res.json(response);
    } catch (error) {
      console.error('Get quote by ID error:', error);
      const { response, statusCode } = formatError(
        'Failed to retrieve quote',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Create new quote
   */
  static async createQuote(req, res) {
    try {
      const { content } = req.body;
      const authorId = req.user.id;
      const authorName = req.user.username;

      const quoteRepository = getQuoteRepository();

      // Create quote using TypeORM
      const quote = quoteRepository.create({
        content,
        author_id: authorId,
        author_name: authorName
      });

      const savedQuote = await quoteRepository.save(quote);

      // Get created quote with author relation
      const createdQuote = await quoteRepository.findOne({
        where: { id: savedQuote.id },
        relations: ['author']
      });

      // Transform quote to include author_username
      const transformedQuote = {
        ...createdQuote,
        author_username: createdQuote.author?.username || createdQuote.author_name
      };

      const response = formatResponse(
        true,
        'Quote created successfully',
        transformedQuote
      );

      res.status(201).json(response);
    } catch (error) {
      console.error('Create quote error:', error);
      const { response, statusCode } = formatError(
        'Failed to create quote',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Update quote
   */
  static async updateQuote(req, res) {
    try {
      const { id } = req.params;
      const { content } = req.body;
      const userId = req.user.id;
      const quoteRepository = getQuoteRepository();

      // Check if quote exists and user owns it
      const quote = await quoteRepository.findOne({
        where: { id: parseInt(id) }
      });

      if (!quote) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      if (quote.author_id !== userId) {
        const { response, statusCode } = formatError(
          'You can only update your own quotes',
          null,
          403
        );
        return res.status(statusCode).json(response);
      }

      // Update quote
      await quoteRepository.update(id, { content });

      // Get updated quote
      const updatedQuote = await quoteRepository.findOne({
        where: { id: parseInt(id) },
        relations: ['author']
      });

      // Transform quote to include author_username
      const transformedQuote = {
        ...updatedQuote,
        author_username: updatedQuote.author?.username || updatedQuote.author_name
      };

      const response = formatResponse(
        true,
        'Quote updated successfully',
        transformedQuote
      );

      res.json(response);
    } catch (error) {
      console.error('Update quote error:', error);
      const { response, statusCode } = formatError(
        'Failed to update quote',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Delete quote
   */
  static async deleteQuote(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const quoteRepository = getQuoteRepository();

      // Check if quote exists and user owns it
      const quote = await quoteRepository.findOne({
        where: { id: parseInt(id) }
      });

      if (!quote) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      if (quote.author_id !== userId) {
        const { response, statusCode } = formatError(
          'You can only delete your own quotes',
          null,
          403
        );
        return res.status(statusCode).json(response);
      }

      // Delete quote (reactions will be deleted automatically due to CASCADE)
      await quoteRepository.delete(id);

      const response = formatResponse(
        true,
        'Quote deleted successfully'
      );

      res.json(response);
    } catch (error) {
      console.error('Delete quote error:', error);
      const { response, statusCode } = formatError(
        'Failed to delete quote',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Get quotes by user
   */
  static async getQuotesByUser(req, res) {
    try {
      const { userId } = req.params;
      const { page, limit, sortBy, order } = req.query;
      
      // Validate and set pagination parameters
      const currentPage = validateNumber(page, 1, 1);
      const itemsPerPage = validateNumber(limit, 10, 1, 100);
      const offset = calculateOffset(currentPage, itemsPerPage);
      
      // Build ORDER BY clause
      const orderBy = buildOrderBy(sortBy, order);
      const quoteRepository = getQuoteRepository();
      const userRepository = getUserRepository();

      // Check if user exists
      const user = await userRepository.findOne({
        where: { id: parseInt(userId) },
        select: ['id', 'username']
      });

      if (!user) {
        const { response, statusCode } = formatError(
          'User not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Get total count of user's quotes
      const totalQuotes = await quoteRepository.count({
        where: { author_id: parseInt(userId) }
      });

      // Build order options for TypeORM
      let orderOptions = {};
      if (orderBy === 'created_at DESC') {
        orderOptions = { created_at: 'DESC' };
      } else if (orderBy === 'created_at ASC') {
        orderOptions = { created_at: 'ASC' };
      } else if (orderBy === 'likes_count DESC') {
        orderOptions = { likes_count: 'DESC' };
      } else if (orderBy === 'likes_count ASC') {
        orderOptions = { likes_count: 'ASC' };
      } else if (orderBy === 'updated_at DESC') {
        orderOptions = { updated_at: 'DESC' };
      } else if (orderBy === 'updated_at ASC') {
        orderOptions = { updated_at: 'ASC' };
      } else {
        orderOptions = { created_at: 'DESC' };
      }

      // Get quotes with pagination using TypeORM
      const quotes = await quoteRepository.find({
        where: { author_id: parseInt(userId) },
        relations: ['author'],
        order: orderOptions,
        skip: offset,
        take: itemsPerPage
      });

      // Transform quotes to include author_username
      const transformedQuotes = quotes.map(quote => ({
        ...quote,
        author_username: quote.author?.username || quote.author_name
      }));

      // Generate pagination metadata
      const pagination = generatePagination(currentPage, itemsPerPage, totalQuotes);

      const response = formatResponse(
        true,
        `Quotes by ${user.username} retrieved successfully`,
        transformedQuotes,
        pagination
      );

      res.json(response);
    } catch (error) {
      console.error('Get quotes by user error:', error);
      const { response, statusCode } = formatError(
        'Failed to retrieve user quotes',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Search quotes
   */
  static async searchQuotes(req, res) {
    try {
      const { q, page, limit } = req.query;
      
      // Validate and set pagination parameters
      const currentPage = validateNumber(page, 1, 1);
      const itemsPerPage = validateNumber(limit, 10, 1, 100);
      const offset = calculateOffset(currentPage, itemsPerPage);

      const quoteRepository = getQuoteRepository();

      // Build search query using TypeORM
      const searchTerm = `%${q}%`;
      
      // Get total count of search results
      const totalQuotes = await quoteRepository.count({
        where: [
          { content: { $like: searchTerm } },
          { author_name: { $like: searchTerm } }
        ]
      });

      // Get search results with pagination using TypeORM
      const quotes = await quoteRepository.find({
        where: [
          { content: { $like: searchTerm } },
          { author_name: { $like: searchTerm } }
        ],
        relations: ['author'],
        order: { created_at: 'DESC' },
        skip: offset,
        take: itemsPerPage
      });

      // Transform quotes to include author_username
      const transformedQuotes = quotes.map(quote => ({
        ...quote,
        author_username: quote.author?.username || quote.author_name
      }));

      // Generate pagination metadata
      const pagination = generatePagination(currentPage, itemsPerPage, totalQuotes);

      const response = formatResponse(
        true,
        `Search results for "${q}"`,
        transformedQuotes,
        pagination
      );

      res.json(response);
    } catch (error) {
      console.error('Search quotes error:', error);
      const { response, statusCode } = formatError(
        'Failed to search quotes',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }
}

module.exports = QuoteController;
