-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Trips table
CREATE TABLE IF NOT EXISTS trips (
  trip_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id VARCHAR(100) NOT NULL,
  from_city VARCHAR(100) NOT NULL,
  to_city VARCHAR(100) NOT NULL,
  trip_date DATE NOT NULL,
  estimated_km INTEGER NOT NULL,
  notes TEXT,
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'confirmed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_trips_user_id ON trips(user_id);
CREATE INDEX IF NOT EXISTS idx_trips_status ON trips(status);

-- Bids table
CREATE TABLE IF NOT EXISTS bids (
  bid_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trip_id UUID NOT NULL REFERENCES trips(trip_id) ON DELETE CASCADE,
  driver_id VARCHAR(100) NOT NULL,
  driver_name VARCHAR(100) NOT NULL,
  bid_type VARCHAR(20) NOT NULL CHECK (bid_type IN ('per_km', 'lump_sum')),
  rate_per_km NUMERIC(10,2),
  lump_sum NUMERIC(10,2),
  total_estimate NUMERIC(10,2) NOT NULL,
  note TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(trip_id, driver_id)
);

-- Create indices for faster queries
CREATE INDEX IF NOT EXISTS idx_bids_trip_id ON bids(trip_id);
CREATE INDEX IF NOT EXISTS idx_bids_driver_id ON bids(driver_id);
CREATE INDEX IF NOT EXISTS idx_bids_status ON bids(status);
