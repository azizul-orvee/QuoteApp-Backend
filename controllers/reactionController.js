const { getReactionRepository, getQuoteRepository, getUserRepository } = require('../config/database');
const { formatResponse, formatError } = require('../utils/helpers');

class ReactionController {
  /**
   * Like or unlike a quote
   */
  static async toggleLike(req, res) {
    try {
      const { id: quoteId } = req.params;
      const userId = req.user.id;

      const quoteRepository = getQuoteRepository();
      const reactionRepository = getReactionRepository();

      // Check if quote exists
      const quote = await quoteRepository.findOne({
        where: { id: parseInt(quoteId) }
      });

      if (!quote) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Check if user is trying to like their own quote
      if (quote.author_id === userId) {
        const { response, statusCode } = formatError(
          'You cannot like your own quote',
          null,
          400
        );
        return res.status(statusCode).json(response);
      }

      // Check existing reaction
      const existingReaction = await reactionRepository.findOne({
        where: { user_id: userId, quote_id: parseInt(quoteId) }
      });

      let action;
      let newLikesCount = quote.likes_count;

      if (!existingReaction) {
        // No existing reaction - create like
        const reaction = reactionRepository.create({
          user_id: userId,
          quote_id: parseInt(quoteId),
          reaction_type: 'like'
        });
        await reactionRepository.save(reaction);
        newLikesCount += 1;
        action = 'liked';
      } else {
        if (existingReaction.reaction_type === 'like') {
          // Remove like
          await reactionRepository.delete(existingReaction.id);
          newLikesCount -= 1;
          action = 'unliked';
        } else {
          // Change from dislike to like
          await reactionRepository.update(existingReaction.id, { reaction_type: 'like' });
          newLikesCount += 1;
          action = 'liked';
        }
      }

      // Update quote likes count
      await quoteRepository.update(parseInt(quoteId), { likes_count: newLikesCount });

      // Get updated quote with author relation
      const updatedQuote = await quoteRepository.findOne({
        where: { id: parseInt(quoteId) },
        relations: ['author']
      });

      // Transform quote to include author_username
      const transformedQuote = {
        ...updatedQuote,
        author_username: updatedQuote.author?.username || updatedQuote.author_name
      };

      const response = formatResponse(
        true,
        `Quote ${action} successfully`,
        {
          quote: transformedQuote,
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

      const quoteRepository = getQuoteRepository();
      const reactionRepository = getReactionRepository();

      // Check if quote exists
      const quote = await quoteRepository.findOne({
        where: { id: parseInt(quoteId) }
      });

      if (!quote) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Check if user is trying to dislike their own quote
      if (quote.author_id === userId) {
        const { response, statusCode } = formatError(
          'You cannot dislike your own quote',
          null,
          400
        );
        return res.status(statusCode).json(response);
      }

      // Check existing reaction
      const existingReaction = await reactionRepository.findOne({
        where: { user_id: userId, quote_id: parseInt(quoteId) }
      });

      let action;
      let newDislikesCount = quote.dislikes_count;

      if (!existingReaction) {
        // No existing reaction - create dislike
        const reaction = reactionRepository.create({
          user_id: userId,
          quote_id: parseInt(quoteId),
          reaction_type: 'dislike'
        });
        await reactionRepository.save(reaction);
        newDislikesCount += 1;
        action = 'disliked';
      } else {
        if (existingReaction.reaction_type === 'dislike') {
          // Remove dislike
          await reactionRepository.delete(existingReaction.id);
          newDislikesCount -= 1;
          action = 'undisliked';
        } else {
          // Change from like to dislike
          await reactionRepository.update(existingReaction.id, { reaction_type: 'dislike' });
          newDislikesCount += 1;
          action = 'disliked';
        }
      }

      // Update quote dislikes count
      await quoteRepository.update(parseInt(quoteId), { dislikes_count: newDislikesCount });

      // Get updated quote with author relation
      const updatedQuote = await quoteRepository.findOne({
        where: { id: parseInt(quoteId) },
        relations: ['author']
      });

      // Transform quote to include author_username
      const transformedQuote = {
        ...updatedQuote,
        author_username: updatedQuote.author?.username || updatedQuote.author_name
      };

      const response = formatResponse(
        true,
        `Quote ${action} successfully`,
        {
          quote: transformedQuote,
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

      const quoteRepository = getQuoteRepository();
      const reactionRepository = getReactionRepository();

      // Check if quote exists
      const quote = await quoteRepository.findOne({
        where: { id: parseInt(quoteId) }
      });

      if (!quote) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Get user's reaction
      const reaction = await reactionRepository.findOne({
        where: { user_id: userId, quote_id: parseInt(quoteId) }
      });

      const userReaction = reaction ? reaction.reaction_type : 'none';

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

      const quoteRepository = getQuoteRepository();
      const reactionRepository = getReactionRepository();

      // Check if quote exists
      const quote = await quoteRepository.findOne({
        where: { id: parseInt(quoteId) }
      });

      if (!quote) {
        const { response, statusCode } = formatError(
          'Quote not found',
          null,
          404
        );
        return res.status(statusCode).json(response);
      }

      // Get detailed reactions with user relations
      const reactions = await reactionRepository.find({
        where: { quote_id: parseInt(quoteId) },
        relations: ['user'],
        order: { created_at: 'DESC' }
      });

      // Transform reactions to include username
      const transformedReactions = reactions.map(reaction => ({
        id: reaction.id,
        user_id: reaction.user_id,
        reaction_type: reaction.reaction_type,
        created_at: reaction.created_at,
        username: reaction.user?.username || 'Unknown User'
      }));

      const response = formatResponse(
        true,
        'Quote reactions retrieved successfully',
        {
          quoteId,
          likesCount: quote.likes_count,
          dislikesCount: quote.dislikes_count,
          reactions: transformedReactions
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
