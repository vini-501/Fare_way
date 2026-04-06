const db = require('../db');
const { v4: uuidv4 } = require('uuid');

// CREATE TRIP
const createTrip = async (req, res, next) => {
  try {
    const { userId, from, to, date, estimatedKm, notes } = req.body;

    // Validation
    if (!userId || !from || !to || !date || !estimatedKm) {
      return res.status(400).json({
        error: 'Missing required fields: userId, from, to, date, estimatedKm',
      });
    }

    if (typeof estimatedKm !== 'number' || estimatedKm <= 0) {
      return res.status(400).json({
        error: 'estimatedKm must be a positive number',
      });
    }

    // Validate date is not in the past
    const tripDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (tripDate < today) {
      return res.status(400).json({
        error: 'Trip date cannot be in the past',
      });
    }

    // Trim string fields
    const cleanFrom = from.trim();
    const cleanTo = to.trim();
    const cleanUserId = userId.trim();

    if (!cleanFrom || !cleanTo || !cleanUserId) {
      return res.status(400).json({
        error: 'Fields cannot be empty strings',
      });
    }

    const result = await db.query(
      `INSERT INTO trips (trip_id, user_id, from_city, to_city, trip_date, estimated_km, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [uuidv4(), cleanUserId, cleanFrom, cleanTo, date, estimatedKm, notes || '']
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
};

// GET ALL TRIPS with filtering
const getTrips = async (req, res, next) => {
  try {
    const { status, userId } = req.query;
    let query = 'SELECT * FROM trips WHERE 1=1';
    const params = [];

    if (status) {
      const validStatuses = ['open', 'confirmed', 'cancelled'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        });
      }
      params.push(status);
      query += ` AND status = $${params.length}`;
    }

    if (userId) {
      params.push(userId.trim());
      query += ` AND user_id = $${params.length}`;
    }

    query += ' ORDER BY created_at DESC';

    const result = await db.query(query, params);

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (err) {
    next(err);
  }
};

// GET SINGLE TRIP
const getTripById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      'SELECT * FROM trips WHERE trip_id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Trip not found',
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
};

// CONFIRM DRIVER (Sprint 3)
const confirmDriver = async (req, res, next) => {
  const client = await db.connect();

  try {
    const { id: tripId } = req.params;
    const { acceptedBidId } = req.body;

    if (!acceptedBidId) {
      return res.status(400).json({
        error: 'acceptedBidId is required',
      });
    }

    await client.query('BEGIN');

    // 1. Lock and check trip exists and is open
    const tripResult = await client.query(
      'SELECT * FROM trips WHERE trip_id = $1 FOR UPDATE',
      [tripId]
    );

    if (tripResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({
        error: 'Trip not found',
      });
    }

    const trip = tripResult.rows[0];
    if (trip.status !== 'open') {
      await client.query('ROLLBACK');
      return res.status(400).json({
        error: `Trip is no longer open (status: ${trip.status})`,
      });
    }

    // 2. Verify bid belongs to this trip and exists
    const bidResult = await client.query(
      'SELECT * FROM bids WHERE bid_id = $1 AND trip_id = $2',
      [acceptedBidId, tripId]
    );

    if (bidResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({
        error: 'Bid not found for this trip',
      });
    }

    // 3. Update trip status to confirmed
    await client.query(
      'UPDATE trips SET status = $1, updated_at = NOW() WHERE trip_id = $2',
      ['confirmed', tripId]
    );

    // 4. Accept the selected bid
    await client.query(
      'UPDATE bids SET status = $1, updated_at = NOW() WHERE bid_id = $2',
      ['accepted', acceptedBidId]
    );

    // 5. Reject all other bids on this trip
    await client.query(
      'UPDATE bids SET status = $1, updated_at = NOW() WHERE trip_id = $2 AND bid_id != $3',
      ['rejected', tripId, acceptedBidId]
    );

    await client.query('COMMIT');

    res.json({
      success: true,
      message: 'Driver confirmed successfully',
      data: {
        tripId,
        acceptedBidId,
        tripStatus: 'confirmed',
      },
    });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

module.exports = {
  createTrip,
  getTrips,
  getTripById,
  confirmDriver,
};
