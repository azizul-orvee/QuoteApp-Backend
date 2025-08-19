const express = require('express');
const router = express.Router();
const QuoteController = require('../controllers/quoteController');
const ReactionController = require('../controllers/reactionController');
const auth = require('../middleware/auth');
const { validate, validateQuery } = require('../middleware/validation');

// Public routes
router.get('/', validateQuery('pagination'), QuoteController.getAllQuotes);
router.get('/search', validateQuery('search'), QuoteController.searchQuotes);
router.get('/:id', QuoteController.getQuoteById);
router.get('/user/:userId', validateQuery('pagination'), QuoteController.getQuotesByUser);

// Protected routes
router.post('/', auth, validate('quote'), QuoteController.createQuote);
router.put('/:id', auth, validate('quote'), QuoteController.updateQuote);
router.delete('/:id', auth, QuoteController.deleteQuote);

// Reaction routes (all require authentication)
router.post('/:id/like', auth, ReactionController.toggleLike);
router.post('/:id/dislike', auth, ReactionController.toggleDislike);
router.get('/:id/user-reaction', auth, ReactionController.getUserReaction);
router.get('/:id/reactions', ReactionController.getQuoteReactions);

module.exports = router;
