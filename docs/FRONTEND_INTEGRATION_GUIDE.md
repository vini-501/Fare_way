# Frontend Integration Guide

How to connect the React frontend to the backend API.

## Quick Start

1. Backend running on `http://localhost:5000`
2. Add `NEXT_PUBLIC_API_URL` to `.env.local`
3. Replace mock data with API calls
4. Test the complete flow

---

## Environment Setup

### Create `.env.local` in project root

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# For production
# NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

### Create API Helper (`lib/api.ts`)

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function fetchTrips(filters?: { status?: string; userId?: string }) {
  const params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.userId) params.append('userId', filters.userId);

  const res = await fetch(`${API_URL}/trips?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch trips');
  const data = await res.json();
  return data.data;
}

export async function createTrip(trip: {
  userId: string;
  from: string;
  to: string;
  date: string;
  estimatedKm: number;
  notes?: string;
}) {
  const res = await fetch(`${API_URL}/trips`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(trip),
  });
  if (!res.ok) throw new Error('Failed to create trip');
  const data = await res.json();
  return data.data;
}

export async function getTripById(tripId: string) {
  const res = await fetch(`${API_URL}/trips/${tripId}`);
  if (!res.ok) throw new Error('Failed to fetch trip');
  const data = await res.json();
  return data.data;
}

export async function fetchBids(filters?: { tripId?: string; driverId?: string }) {
  const params = new URLSearchParams();
  if (filters?.tripId) params.append('tripId', filters.tripId);
  if (filters?.driverId) params.append('driverId', filters.driverId);

  const res = await fetch(`${API_URL}/bids?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch bids');
  const data = await res.json();
  return data.data;
}

export async function createBid(bid: {
  tripId: string;
  driverId: string;
  driverName: string;
  bidType: 'per_km' | 'lump_sum';
  ratePerKm?: number;
  lumpSum?: number;
  note?: string;
}) {
  const res = await fetch(`${API_URL}/bids`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bid),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error);
  }
  const data = await res.json();
  return data.data;
}

export async function confirmDriver(tripId: string, acceptedBidId: string) {
  const res = await fetch(`${API_URL}/trips/${tripId}/confirm`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ acceptedBidId }),
  });
  if (!res.ok) throw new Error('Failed to confirm driver');
  const data = await res.json();
  return data.data;
}
```

---

## User Dashboard Integration

### Replace Mock Data with API

**Before:**
```typescript
import { mockTrips, mockBids } from '@/lib/mock-data';

export default function Dashboard() {
  const [trips, setTrips] = useState(mockTrips);
  const [bids, setBids] = useState(mockBids);
  // ...
}
```

**After:**
```typescript
'use client';

import { useState, useEffect } from 'react';
import { fetchTrips, fetchBids, createTrip } from '@/lib/api';
import { Trip, Bid } from '@/lib/types';
import { toast } from 'sonner';

export default function Dashboard() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = 'user_01'; // Get from auth in production

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [tripsData, bidsData] = await Promise.all([
          fetchTrips({ userId }),
          fetchBids(),
        ]);
        setTrips(tripsData);
        setBids(bidsData);
      } catch (error) {
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleAddTrip = async (newTrip: Trip) => {
    try {
      const created = await createTrip({
        userId,
        from: newTrip.fromLocation,
        to: newTrip.toLocation,
        date: newTrip.date,
        estimatedKm: newTrip.estimatedKm,
        notes: newTrip.notes,
      });
      setTrips([...trips, created]);
      toast.success('Trip posted successfully!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create trip');
    }
  };

  return (
    // ... existing JSX
  );
}
```

---

## Driver Dashboard Integration

```typescript
'use client';

import { useState, useEffect } from 'react';
import { fetchTrips, fetchBids, createBid, confirmDriver } from '@/lib/api';
import { Trip, Bid } from '@/lib/types';
import { toast } from 'sonner';

export default function DriverDashboard() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [loading, setLoading] = useState(true);
  const driverId = 'driver_01'; // Get from auth in production

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [tripsData, bidsData] = await Promise.all([
          fetchTrips({ status: 'open' }),
          fetchBids({ driverId }),
        ]);
        setTrips(tripsData);
        setBids(bidsData);
      } catch (error) {
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleSubmitBid = async (tripId: string, bidData: any) => {
    try {
      const created = await createBid({
        tripId,
        driverId,
        driverName: 'Driver Name',
        ...bidData,
      });
      setBids([...bids, created]);
      toast.success('Bid submitted!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to submit bid');
    }
  };

  return (
    // ... existing JSX
  );
}
```

---

## Update Post Trip Dialog

```typescript
import { createTrip } from '@/lib/api';
import { Trip } from '@/lib/types';

export function PostTripDialog({ onTripCreated }: { onTripCreated: (trip: Trip) => void }) {
  const handleSubmit = async (data: any) => {
    try {
      const trip = await createTrip({
        userId: 'user_01',
        from: data.from,
        to: data.to,
        date: data.date,
        estimatedKm: data.estimatedKm,
        notes: data.notes,
      });
      onTripCreated(trip);
      setOpen(false);
    } catch (error) {
      toast.error('Failed to post trip');
    }
  };

  return (
    // ... existing form
  );
}
```

---

## Update Trip Details to Show Live Bids

```typescript
import { useEffect, useState } from 'react';
import { fetchBids } from '@/lib/api';

export function TripDetailsDialog({ trip }: { trip: Trip }) {
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBids = async () => {
      try {
        const data = await fetchBids({ tripId: trip.id });
        setBids(data);
      } catch (error) {
        console.error('Failed to load bids');
      } finally {
        setLoading(false);
      }
    };

    loadBids();
  }, [trip.id]);

  return (
    // Show live bids from API
    {bids.map(bid => (
      // ... render bid
    ))}
  );
}
```

---

## Handle Confirm Driver Action

```typescript
import { confirmDriver } from '@/lib/api';

const handleSelectBid = async (tripId: string, bidId: string) => {
  try {
    const result = await confirmDriver(tripId, bidId);
    
    // Update local state
    setTrips(trips.map(t =>
      t.id === tripId
        ? { ...t, status: 'confirmed' as const }
        : t
    ));

    toast.success('Driver confirmed!');
  } catch (error) {
    toast.error('Failed to confirm driver');
  }
};
```

---

## Error Handling

Wrap API calls with proper error handling:

```typescript
import { toast } from 'sonner';

async function apiCall<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An error occurred';
    toast.error(message);
    return null;
  }
}

// Usage
const trip = await apiCall(() => getTripById(tripId));
if (!trip) return;
```

---

## Real-time Updates (Optional)

For live bid updates without polling, add SSE:

```typescript
useEffect(() => {
  const eventSource = new EventSource(
    `${API_URL}/../trips/${tripId}/bids/stream`
  );

  eventSource.onmessage = (event) => {
    const bids = JSON.parse(event.data);
    setBids(bids);
  };

  eventSource.onerror = () => {
    eventSource.close();
  };

  return () => eventSource.close();
}, [tripId]);
```

---

## Testing Checklist

- [ ] Add `NEXT_PUBLIC_API_URL` to `.env.local`
- [ ] Backend running on port 5000
- [ ] Create a trip via UI
- [ ] Submit a bid via driver UI
- [ ] View bids for trip
- [ ] Confirm driver (select bid)
- [ ] Check database with `psql`
- [ ] Test error cases (invalid date, negative km)

---

## Production Deployment

When deploying to production:

1. **Update environment variable:**
   ```env
   NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
   ```

2. **Update CORS in backend:**
   ```env
   FRONTEND_URL=https://your-frontend-domain.com
   ```

3. **Test health endpoint:**
   ```bash
   curl https://your-api-domain.com/api/../health
   ```

4. **Monitor errors:**
   - Check backend logs
   - Check browser console for CORS errors
   - Verify network requests in DevTools

---

## Troubleshooting

### CORS Error
**Error:** "Access to XMLHttpRequest has been blocked by CORS policy"

**Solution:** Check backend `.env`:
```env
FRONTEND_URL=http://localhost:3000
```

### "Cannot GET /api/trips"
**Error:** API endpoint not found

**Solution:** Verify backend is running:
```bash
curl http://localhost:5000/health
```

### "Database error"
**Error:** Backend returns 500

**Solution:** Check backend logs for database connection errors. Verify `DATABASE_URL` is set correctly.

### Network timeout
**Error:** Requests hang

**Solution:** Add timeout handling:
```typescript
const res = await fetch(url, {
  signal: AbortSignal.timeout(10000), // 10 second timeout
});
```

---

## Next Steps

1. Set up environment variables
2. Start backend (`npm run dev:backend`)
3. Update components one by one
4. Test each integration thoroughly
5. Deploy to production

---
