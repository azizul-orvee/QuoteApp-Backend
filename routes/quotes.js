const express = require('express');
const router = express.Router();
const QuoteController = require('../controllers/quoteController');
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

module.exports = router;
