const express = require('express');
const router = express.Router();
const {
  createBid,
  getBids,
  getBidById,
} = require('../controllers/bidsController');

// Create a new bid
router.post('/', createBid);

// Get bids (with optional filters: tripId, driverId)
router.get('/', getBids);

// Get single bid by ID
router.get('/:id', getBidById);

module.exports = router;
