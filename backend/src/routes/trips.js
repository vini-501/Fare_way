const express = require('express');
const router = express.Router();
const {
  createTrip,
  getTrips,
  getTripById,
  confirmDriver,
} = require('../controllers/tripsController');

// Create a new trip
router.post('/', createTrip);

// Get all trips (with optional filters)
router.get('/', getTrips);

// Get single trip by ID
router.get('/:id', getTripById);

// Confirm a driver for a trip (select bid)
router.patch('/:id/confirm', confirmDriver);

module.exports = router;
