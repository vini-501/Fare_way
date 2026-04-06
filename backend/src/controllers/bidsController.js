const db = require('../db');
const { v4: uuidv4 } = require('uuid');

// CREATE BID
const createBid = async (req, res, next) => {
  try {
    const { tripId, driverId, driverName, bidType, ratePerKm, lumpSum, note } = req.body;

    // Validation - required fields
    if (!tripId || !driverId || !driverName || !bidType) {
      return res.status(400).json({
        error: 'Missing required fields: tripId, driverId, driverName, bidType',
      });
    }

    // Validate bidType
    if (!['per_km', 'lump_sum'].includes(bidType)) {
      return res.status(400).json({
        error: 'bidType must be "per_km" or "lump_sum"',
      });
    }

    // Validate bid type specific fields
    if (bidType === 'per_km') {
      if (typeof ratePerKm !== 'number' || ratePerKm <= 0) {
        return res.status(400).json({
          error: 'ratePerKm is required and must be a positive number',
        });
      }
    }

    if (bidType === 'lump_sum') {
      if (typeof lumpSum !== 'number' || lumpSum <= 0) {
        return res.status(400).json({
          error: 'lumpSum is required and must be a positive number',
        });
      }
    }

    // Trim string fields
    const cleanTripId = tripId.trim();
    const cleanDriverId = driverId.trim();
    const cleanDriverName = driverName.trim();

    if (!cleanTripId || !cleanDriverId || !cleanDriverName) {
      return res.status(400).json({
        error: 'Fields cannot be empty strings',
      });
    }

    // Check trip exists
    const tripResult = await db.query(
      'SELECT * FROM trips WHERE trip_id = $1',
      [cleanTripId]
    );

    if (tripResult.rows.length === 0) {
      return res.status(404).json({
        error: 'Trip not found',
      });
    }

    const trip = tripResult.rows[0];

    // Check trip status is still open
    if (trip.status !== 'open') {
      return res.status(400).json({
        error: `Trip is no longer accepting bids (status: ${trip.status})`,
      });
    }

    // Calculate total estimate
    let totalEstimate;
    if (bidType === 'per_km') {
      totalEstimate = ratePerKm * trip.estimated_km;
    } else {
      totalEstimate = lumpSum;
    }

    // Try to insert bid
    try {
      const result = await db.query(
        `INSERT INTO bids (bid_id, trip_id, driver_id, driver_name, bid_type, rate_per_km, lump_sum, total_estimate, note)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         RETURNING *`,
        [
          uuidv4(),
          cleanTripId,
          cleanDriverId,
          cleanDriverName,
          bidType,
          bidType === 'per_km' ? ratePerKm : null,
          bidType === 'lump_sum' ? lumpSum : null,
          totalEstimate,
          note || '',
        ]
      );

      res.status(201).json({
        success: true,
        data: result.rows[0],
      });
    } catch (dbErr) {
      // Handle unique constraint (duplicate bid)
      if (dbErr.code === '23505') {
        return res.status(409).json({
          error: 'This driver has already bid on this trip',
          code: 'DUPLICATE_BID',
        });
      }
      throw dbErr;
    }
  } catch (err) {
    next(err);
  }
};

// GET BIDS with filtering
const getBids = async (req, res, next) => {
  try {
    const { tripId, driverId } = req.query;
    let query = 'SELECT * FROM bids WHERE 1=1';
    const params = [];

    if (tripId) {
      params.push(tripId.trim());
      query += ` AND trip_id = $${params.length}`;
    }

    if (driverId) {
      params.push(driverId.trim());
      query += ` AND driver_id = $${params.length}`;
    }

    // Sort by price (lowest first)
    query += ' ORDER BY total_estimate ASC, created_at ASC';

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

// GET SINGLE BID
const getBidById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      'SELECT * FROM bids WHERE bid_id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Bid not found',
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

module.exports = {
  createBid,
  getBids,
  getBidById,
};
