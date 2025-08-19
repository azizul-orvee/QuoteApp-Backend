const { pool } = require('../config/db');
const { formatResponse, formatError } = require('../utils/helpers');

class ReactionController {
  /**
   * Like or unlike a quote
   */
  static async toggleLike(req, res) {
    try {
      const { id: quoteId } = req.params;
      const userId = req.user.id;

      // Check if quote exists
      const [quotes] = await pool.execute(
        'SELECT id, author_id, likes_count FROM quotes WHERE id = ?',
        [quoteId]
      );

      if (quotes.length === 0) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Check if user is trying to like their own quote
      if (quotes[0].author_id === userId) {
        const { response, statusCode } = formatError(
          'You cannot like your own quote',
          null,
          400
        );
        return res.status(statusCode).json(response);
      }

      // Check existing reaction
      const [reactions] = await pool.execute(
        'SELECT id, reaction_type FROM reactions WHERE user_id = ? AND quote_id = ?',
        [userId, quoteId]
      );

      let action;
      let newLikesCount = quotes[0].likes_count;

      if (reactions.length === 0) {
        // No existing reaction - create like
        await pool.execute(
          'INSERT INTO reactions (user_id, quote_id, reaction_type) VALUES (?, ?, ?)',
          [userId, quoteId, 'like']
        );
        newLikesCount += 1;
        action = 'liked';
      } else {
        const existingReaction = reactions[0];
        
        if (existingReaction.reaction_type === 'like') {
          // Remove like
          await pool.execute(
            'DELETE FROM reactions WHERE user_id = ? AND quote_id = ?',
            [userId, quoteId]
          );
          newLikesCount -= 1;
          action = 'unliked';
        } else {
          // Change from dislike to like
          await pool.execute(
            'UPDATE reactions SET reaction_type = ? WHERE user_id = ? AND quote_id = ?',
            ['like', userId, quoteId]
          );
          newLikesCount += 1;
          action = 'liked';
        }
      }

      // Update quote likes count
      await pool.execute(
        'UPDATE quotes SET likes_count = ? WHERE id = ?',
        [newLikesCount, quoteId]
      );

      // Get updated quote
      const [updatedQuotes] = await pool.execute(
        `SELECT 
          q.id, 
          q.content, 
          q.author_id, 
          q.author_name, 
          q.likes_count, 
          q.dislikes_count, 
          q.created_at, 
          q.updated_at,
          u.username as author_username
        FROM quotes q
        LEFT JOIN users u ON q.author_id = u.id
        WHERE q.id = ?`,
        [quoteId]
      );

      const response = formatResponse(
        true,
        `Quote ${action} successfully`,
        {
          quote: updatedQuotes[0],
          action,
          userReaction: action === 'liked' ? 'like' : 'none'
        }
      );

      res.json(response);
    } catch (error) {
      console.error('Toggle like error:', error);
      const { response, statusCode } = formatError(
        'Failed to toggle like',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Dislike or undislike a quote
   */
  static async toggleDislike(req, res) {
    try {
      const { id: quoteId } = req.params;
      const userId = req.user.id;

      // Check if quote exists
      const [quotes] = await pool.execute(
        'SELECT id, author_id, dislikes_count FROM quotes WHERE id = ?',
        [quoteId]
      );

      if (quotes.length === 0) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Check if user is trying to dislike their own quote
      if (quotes[0].author_id === userId) {
        const { response, statusCode } = formatError(
          'You cannot dislike your own quote',
          null,
          400
        );
        return res.status(statusCode).json(response);
      }

      // Check existing reaction
      const [reactions] = await pool.execute(
        'SELECT id, reaction_type FROM reactions WHERE user_id = ? AND quote_id = ?',
        [userId, quoteId]
      );

      let action;
      let newDislikesCount = quotes[0].dislikes_count;

      if (reactions.length === 0) {
        // No existing reaction - create dislike
        await pool.execute(
          'INSERT INTO reactions (user_id, quote_id, reaction_type) VALUES (?, ?, ?)',
          [userId, quoteId, 'dislike']
        );
        newDislikesCount += 1;
        action = 'disliked';
      } else {
        const existingReaction = reactions[0];
        
        if (existingReaction.reaction_type === 'dislike') {
          // Remove dislike
          await pool.execute(
            'DELETE FROM reactions WHERE user_id = ? AND quote_id = ?',
            [userId, quoteId]
          );
          newDislikesCount -= 1;
          action = 'undisliked';
        } else {
          // Change from like to dislike
          await pool.execute(
            'UPDATE reactions SET reaction_type = ? WHERE user_id = ? AND quote_id = ?',
            ['dislike', userId, quoteId]
          );
          newDislikesCount += 1;
          action = 'disliked';
        }
      }

      // Update quote dislikes count
      await pool.execute(
        'UPDATE quotes SET dislikes_count = ? WHERE id = ?',
        [newDislikesCount, quoteId]
      );

      // Get updated quote
      const [updatedQuotes] = await pool.execute(
        `SELECT 
          q.id, 
          q.content, 
          q.author_id, 
          q.author_name, 
          q.likes_count, 
          q.dislikes_count, 
          q.created_at, 
          q.updated_at,
          u.username as author_username
        FROM quotes q
        LEFT JOIN users u ON q.author_id = u.id
        WHERE q.id = ?`,
        [quoteId]
      );

      const response = formatResponse(
        true,
        `Quote ${action} successfully`,
        {
          quote: updatedQuotes[0],
          action,
          userReaction: action === 'disliked' ? 'dislike' : 'none'
        }
      );

      res.json(response);
    } catch (error) {
      console.error('Toggle dislike error:', error);
      const { response, statusCode } = formatError(
        'Failed to toggle dislike',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Get user's reaction to a specific quote
   */
  static async getUserReaction(req, res) {
    try {
      const { id: quoteId } = req.params;
      const userId = req.user.id;

      // Check if quote exists
      const [quotes] = await pool.execute(
        'SELECT id FROM quotes WHERE id = ?',
        [quoteId]
      );

      if (quotes.length === 0) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Get user's reaction
      const [reactions] = await pool.execute(
        'SELECT reaction_type FROM reactions WHERE user_id = ? AND quote_id = ?',
        [userId, quoteId]
      );

      const userReaction = reactions.length > 0 ? reactions[0].reaction_type : 'none';

      const response = formatResponse(
        true,
        'User reaction retrieved successfully',
        { userReaction }
      );

      res.json(response);
    } catch (error) {
      console.error('Get user reaction error:', error);
      const { response, statusCode } = formatError(
        'Failed to get user reaction',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }

  /**
   * Get all reactions for a specific quote
   */
  static async getQuoteReactions(req, res) {
    try {
      const { id: quoteId } = req.params;

      // Check if quote exists
      const [quotes] = await pool.execute(
        'SELECT id, likes_count, dislikes_count FROM quotes WHERE id = ?',
        [quoteId]
      );

      if (quotes.length === 0) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Get detailed reactions
      const [reactions] = await pool.execute(
        `SELECT 
          r.id,
          r.user_id,
          r.reaction_type,
          r.created_at,
          u.username
        FROM reactions r
        LEFT JOIN users u ON r.user_id = u.id
        WHERE r.quote_id = ?
        ORDER BY r.created_at DESC`,
        [quoteId]
      );

      const response = formatResponse(
        true,
        'Quote reactions retrieved successfully',
        {
          quoteId,
          likesCount: quotes[0].likes_count,
          dislikesCount: quotes[0].dislikes_count,
          reactions
        }
      );

      res.json(response);
    } catch (error) {
      console.error('Get quote reactions error:', error);
      const { response, statusCode } = formatError(
        'Failed to get quote reactions',
        null,
        500
      );
      res.status(statusCode).json(response);
    }
  }
}

module.exports = ReactionController;
