const express = require('express');
const router = express.Router();
const ReactionController = require('../controllers/reactionController');
const auth = require('../middleware/auth');

// All reaction routes require authentication
router.use(auth);

// Toggle reactions
router.post('/quotes/:id/like', ReactionController.toggleLike);
router.post('/quotes/:id/dislike', ReactionController.toggleDislike);

// Get reaction information
router.get('/quotes/:id/user-reaction', ReactionController.getUserReaction);
router.get('/quotes/:id/reactions', ReactionController.getQuoteReactions);

module.exports = router;
