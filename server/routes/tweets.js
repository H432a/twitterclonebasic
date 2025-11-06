const express = require('express');
const { body, validationResult } = require('express-validator');
const Tweet = require('../models/Tweet');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/tweets
// @desc    Create a new tweet
// @access  Private
router.post('/', [
  auth,
  body('content').trim().isLength({ min: 1, max: 280 }).withMessage('Tweet must be between 1 and 280 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { content, replyTo } = req.body;

    const tweet = new Tweet({
      content,
      author: req.user._id,
      replyTo: replyTo || null
    });

    await tweet.save();
    await tweet.populate('author', 'username name avatar');

    res.status(201).json(tweet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/tweets
// @desc    Get all tweets (timeline)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const tweets = await Tweet.find({ replyTo: null })
      .populate('author', 'username name avatar')
      .populate('likes', 'username')
      .populate('retweets', 'username')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(tweets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/tweets/:id
// @desc    Get a single tweet
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id)
      .populate('author', 'username name avatar')
      .populate('likes', 'username')
      .populate('retweets', 'username')
      .populate({
        path: 'replies',
        populate: { path: 'author', select: 'username name avatar' }
      });

    if (!tweet) {
      return res.status(404).json({ message: 'Tweet not found' });
    }

    res.json(tweet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/tweets/:id/like
// @desc    Like/unlike a tweet
// @access  Private
router.put('/:id/like', auth, async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);
    if (!tweet) {
      return res.status(404).json({ message: 'Tweet not found' });
    }

    const isLiked = tweet.likes.includes(req.user._id);
    
    if (isLiked) {
      tweet.likes = tweet.likes.filter(id => id.toString() !== req.user._id.toString());
    } else {
      tweet.likes.push(req.user._id);
    }

    await tweet.save();
    await tweet.populate('author', 'username name avatar');
    await tweet.populate('likes', 'username');
    await tweet.populate('retweets', 'username');

    res.json(tweet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/tweets/:id/retweet
// @desc    Retweet/unretweet a tweet
// @access  Private
router.put('/:id/retweet', auth, async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);
    if (!tweet) {
      return res.status(404).json({ message: 'Tweet not found' });
    }

    const isRetweeted = tweet.retweets.includes(req.user._id);
    
    if (isRetweeted) {
      tweet.retweets = tweet.retweets.filter(id => id.toString() !== req.user._id.toString());
    } else {
      tweet.retweets.push(req.user._id);
    }

    await tweet.save();
    await tweet.populate('author', 'username name avatar');
    await tweet.populate('likes', 'username');
    await tweet.populate('retweets', 'username');

    res.json(tweet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/tweets/:id
// @desc    Delete a tweet
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);
    if (!tweet) {
      return res.status(404).json({ message: 'Tweet not found' });
    }

    if (tweet.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Tweet.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tweet deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

