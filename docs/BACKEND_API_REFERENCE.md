# TripBid Backend API Reference

Complete API documentation for the TripBid platform.

## Base URL

**Development:** `http://localhost:5000/api`
**Production:** `https://your-api-domain.com/api`

---

## Health Check

### GET /health

Check if the server is running.

**Request:**
```
GET http://localhost:5000/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-04-05T10:30:00.000Z"
}
```

**Status Code:** 200 OK

---

## Trips API

### POST /api/trips

Create a new trip.

**Request:**
```bash
curl -X POST http://localhost:5000/api/trips \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user_01",
    "from": "Bengaluru",
    "to": "Mysuru",
    "date": "2026-04-10",
    "estimatedKm": 150,
    "notes": "Flexible timing"
  }'
```

**Request Body:**
```json
{
  "userId": "string (required)",
  "from": "string (required) - pickup city",
  "to": "string (required) - drop city",
  "date": "string (required) - YYYY-MM-DD format, must not be in past",
  "estimatedKm": "number (required) - positive integer",
  "notes": "string (optional) - driver instructions"
}
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "trip_id": "550e8400-e29b-41d4-a716-446655440000",
    "user_id": "user_01",
    "from_city": "Bengaluru",
    "to_city": "Mysuru",
    "trip_date": "2026-04-10",
    "estimated_km": 150,
    "notes": "Flexible timing",
    "status": "open",
    "created_at": "2026-04-05T10:30:00.000Z",
    "updated_at": "2026-04-05T10:30:00.000Z"
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Missing required fields | userId, from, to, date, or estimatedKm missing |
| 400 | estimatedKm must be a positive number | estimatedKm ≤ 0 or not a number |
| 400 | Trip date cannot be in the past | date is before today |
| 400 | Fields cannot be empty strings | Any string field is empty |
| 500 | Database error | Connection issue |

---

### GET /api/trips

Get all trips with optional filters.

**Request:**
```bash
# Get all trips
curl http://localhost:5000/api/trips

# Filter by status
curl "http://localhost:5000/api/trips?status=open"

# Filter by user
curl "http://localhost:5000/api/trips?userId=user_01"

# Combine filters
curl "http://localhost:5000/api/trips?status=open&userId=user_01"
```

**Query Parameters:**
- `status` (optional): "open" | "confirmed" | "cancelled"
- `userId` (optional): Filter by trip creator

**Success Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "trip_id": "550e8400-e29b-41d4-a716-446655440000",
      "user_id": "user_01",
      "from_city": "Bengaluru",
      "to_city": "Mysuru",
      "trip_date": "2026-04-10",
      "estimated_km": 150,
      "notes": "Flexible timing",
      "status": "open",
      "created_at": "2026-04-05T10:30:00.000Z",
      "updated_at": "2026-04-05T10:30:00.000Z"
    },
    {
      "trip_id": "660f9401-f30c-52e5-b827-557766551111",
      "user_id": "user_01",
      "from_city": "Mysuru",
      "to_city": "Coimbatore",
      "trip_date": "2026-04-12",
      "estimated_km": 240,
      "notes": "",
      "status": "confirmed",
      "created_at": "2026-04-04T14:20:00.000Z",
      "updated_at": "2026-04-04T15:45:00.000Z"
    }
  ]
}
```

---

### GET /api/trips/:id

Get a single trip by ID.

**Request:**
```bash
curl http://localhost:5000/api/trips/550e8400-e29b-41d4-a716-446655440000
```

**URL Parameters:**
- `id` (required): Trip ID (UUID)

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "trip_id": "550e8400-e29b-41d4-a716-446655440000",
    "user_id": "user_01",
    "from_city": "Bengaluru",
    "to_city": "Mysuru",
    "trip_date": "2026-04-10",
    "estimated_km": 150,
    "notes": "Flexible timing",
    "status": "open",
    "created_at": "2026-04-05T10:30:00.000Z",
    "updated_at": "2026-04-05T10:30:00.000Z"
  }
}
```

**Error Response:**
```json
{
  "error": "Trip not found"
}
```

**Status Code:** 404 Not Found

---

### PATCH /api/trips/:id/confirm

Confirm a driver for a trip (atomically accept one bid and reject others).

**Request:**
```bash
curl -X PATCH http://localhost:5000/api/trips/550e8400-e29b-41d4-a716-446655440000/confirm \
  -H "Content-Type: application/json" \
  -d '{
    "acceptedBidId": "770h0502-g40d-63f6-c938-668877662222"
  }'
```

**Request Body:**
```json
{
  "acceptedBidId": "string (required) - Bid UUID to accept"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Driver confirmed successfully",
  "data": {
    "tripId": "550e8400-e29b-41d4-a716-446655440000",
    "acceptedBidId": "770h0502-g40d-63f6-c938-668877662222",
    "tripStatus": "confirmed"
  }
}
```

**What Happens:**
1. Trip status changes from "open" → "confirmed"
2. Selected bid status changes to "accepted"
3. All other bids on this trip change to "rejected"
4. Operations are atomic (all or nothing)

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | acceptedBidId is required | Missing acceptedBidId |
| 404 | Trip not found | Trip ID doesn't exist |
| 404 | Bid not found for this trip | Bid doesn't belong to trip |
| 400 | Trip is no longer open | Trip already confirmed/cancelled |

---

## Bids API

### POST /api/bids

Submit a bid on a trip. Supports two bid types.

**Type 1: Per KM Bid**
```bash
curl -X POST http://localhost:5000/api/bids \
  -H "Content-Type: application/json" \
  -d '{
    "tripId": "550e8400-e29b-41d4-a716-446655440000",
    "driverId": "driver_01",
    "driverName": "Ravi Kumar",
    "bidType": "per_km",
    "ratePerKm": 18.50,
    "note": "AC available, experienced driver"
  }'
```

**Type 2: Lump Sum Bid**
```bash
curl -X POST http://localhost:5000/api/bids \
  -H "Content-Type: application/json" \
  -d '{
    "tripId": "550e8400-e29b-41d4-a716-446655440000",
    "driverId": "driver_02",
    "driverName": "Suresh D",
    "bidType": "lump_sum",
    "lumpSum": 2500,
    "note": "Fixed price, no negotiation"
  }'
```

**Request Body:**
```json
{
  "tripId": "string (required) - Trip UUID",
  "driverId": "string (required) - Driver identifier",
  "driverName": "string (required) - Driver display name",
  "bidType": "string (required) - 'per_km' or 'lump_sum'",
  "ratePerKm": "number (required if per_km) - rate per kilometer",
  "lumpSum": "number (required if lump_sum) - fixed total price",
  "note": "string (optional) - message to user"
}
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "bid_id": "770h0502-g40d-63f6-c938-668877662222",
    "trip_id": "550e8400-e29b-41d4-a716-446655440000",
    "driver_id": "driver_01",
    "driver_name": "Ravi Kumar",
    "bid_type": "per_km",
    "rate_per_km": 18.50,
    "lump_sum": null,
    "total_estimate": 2775,
    "note": "AC available, experienced driver",
    "status": "pending",
    "created_at": "2026-04-05T10:32:00.000Z",
    "updated_at": "2026-04-05T10:32:00.000Z"
  }
}
```

**Calculation Examples:**

Per KM Bid: Total = ratePerKm × estimatedKm
- Trip: 150 km
- Rate: 18.50 per km
- Total: 150 × 18.50 = **₹2,775**

Lump Sum Bid: Total = lumpSum
- Fixed: **₹2,500**

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Missing required fields | Missing tripId, driverId, driverName, or bidType |
| 400 | bidType must be "per_km" or "lump_sum" | Invalid bidType |
| 400 | ratePerKm is required and must be positive | per_km bid missing/invalid rate |
| 400 | lumpSum is required and must be positive | lump_sum bid missing/invalid amount |
| 400 | Trip is no longer accepting bids | Trip status is "confirmed" or "cancelled" |
| 404 | Trip not found | Trip ID doesn't exist |
| 409 | This driver has already bid on this trip | Duplicate bid (UNIQUE constraint) |

---

### GET /api/bids

Get bids with optional filters.

**Request:**
```bash
# Get bids for a trip
curl "http://localhost:5000/api/bids?tripId=550e8400-e29b-41d4-a716-446655440000"

# Get bids by a driver
curl "http://localhost:5000/api/bids?driverId=driver_01"

# Combine filters
curl "http://localhost:5000/api/bids?tripId=550e8400-e29b-41d4-a716-446655440000&driverId=driver_01"
```

**Query Parameters:**
- `tripId` (optional): Filter by trip
- `driverId` (optional): Filter by driver

**Success Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "bid_id": "770h0502-g40d-63f6-c938-668877662222",
      "trip_id": "550e8400-e29b-41d4-a716-446655440000",
      "driver_id": "driver_01",
      "driver_name": "Ravi Kumar",
      "bid_type": "per_km",
      "rate_per_km": 18.50,
      "lump_sum": null,
      "total_estimate": 2775,
      "note": "AC available",
      "status": "pending",
      "created_at": "2026-04-05T10:32:00.000Z",
      "updated_at": "2026-04-05T10:32:00.000Z"
    },
    {
      "bid_id": "881i1603-h51e-74g7-d949-779988773333",
      "trip_id": "550e8400-e29b-41d4-a716-446655440000",
      "driver_id": "driver_02",
      "driver_name": "Suresh D",
      "bid_type": "lump_sum",
      "rate_per_km": null,
      "lump_sum": 2500,
      "total_estimate": 2500,
      "note": "Fixed price",
      "status": "pending",
      "created_at": "2026-04-05T10:35:00.000Z",
      "updated_at": "2026-04-05T10:35:00.000Z"
    }
  ]
}
```

**Note:** Results are sorted by `total_estimate` (lowest price first), then by creation time.

---

### GET /api/bids/:id

Get a single bid by ID.

**Request:**
```bash
curl http://localhost:5000/api/bids/770h0502-g40d-63f6-c938-668877662222
```

**URL Parameters:**
- `id` (required): Bid ID (UUID)

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "bid_id": "770h0502-g40d-63f6-c938-668877662222",
    "trip_id": "550e8400-e29b-41d4-a716-446655440000",
    "driver_id": "driver_01",
    "driver_name": "Ravi Kumar",
    "bid_type": "per_km",
    "rate_per_km": 18.50,
    "lump_sum": null,
    "total_estimate": 2775,
    "note": "AC available",
    "status": "pending",
    "created_at": "2026-04-05T10:32:00.000Z",
    "updated_at": "2026-04-05T10:32:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "error": "Bid not found"
}
```

---

## Status Enums

### Trip Status
- `open` - Accepting bids
- `confirmed` - Driver confirmed, no more bids
- `cancelled` - User cancelled the trip

### Bid Status
- `pending` - Awaiting user decision
- `accepted` - User selected this bid
- `rejected` - User rejected (or another bid was selected)

---

## Error Handling

All errors follow this format:

```json
{
  "error": "Human-readable error message",
  "code": "ERROR_CODE" (optional)
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created successfully |
| 400 | Bad request (validation error) |
| 404 | Resource not found |
| 409 | Conflict (e.g., duplicate bid) |
| 500 | Server error |

---

## Complete Example Flow

**1. User posts a trip:**
```bash
curl -X POST http://localhost:5000/api/trips \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user_01",
    "from": "Bengaluru",
    "to": "Mysuru",
    "date": "2026-04-10",
    "estimatedKm": 150
  }'
# Returns: { trip_id: "TRIP_UUID" }
```

**2. Driver 1 submits per-km bid:**
```bash
curl -X POST http://localhost:5000/api/bids \
  -H "Content-Type: application/json" \
  -d '{
    "tripId": "TRIP_UUID",
    "driverId": "driver_01",
    "driverName": "Ravi",
    "bidType": "per_km",
    "ratePerKm": 18
  }'
# Returns: { bid_id: "BID_1", total_estimate: 2700 }
```

**3. Driver 2 submits lump sum bid:**
```bash
curl -X POST http://localhost:5000/api/bids \
  -H "Content-Type: application/json" \
  -d '{
    "tripId": "TRIP_UUID",
    "driverId": "driver_02",
    "driverName": "Suresh",
    "bidType": "lump_sum",
    "lumpSum": 2500
  }'
# Returns: { bid_id: "BID_2", total_estimate: 2500 }
```

**4. User views all bids (sorted by price):**
```bash
curl "http://localhost:5000/api/bids?tripId=TRIP_UUID"
# Returns: [BID_2 (₹2500), BID_1 (₹2700)]
```

**5. User selects the cheapest bid:**
```bash
curl -X PATCH http://localhost:5000/api/trips/TRIP_UUID/confirm \
  -H "Content-Type: application/json" \
  -d '{"acceptedBidId": "BID_2"}'
# Trip now confirmed, BID_2 accepted, BID_1 rejected
```

---

## Testing Tips

Use Postman or Insomnia to test endpoints:
1. Import this API spec
2. Replace `{{trip_id}}` with actual IDs
3. Test both success and error cases
4. Verify database state with `psql`

Or use command-line tools like `curl` or `httpie`:
```bash
http POST localhost:5000/api/trips \
  userId=user_01 from=Bengaluru to=Mysuru date=2026-04-10 estimatedKm:=150
```

---

## Rate Limiting & Quotas

Currently **not implemented** (prototype stage). For production, add:
- Rate limiting: 100 requests/minute per IP
- Request size: 10MB max
- Connection timeout: 30 seconds

---

## Security Notes

- Inputs are validated but not sanitized for SQL injection (use parameterized queries - already in place)
- No authentication implemented (add JWT/session auth for production)
- CORS enabled for all origins (restrict in production)
- Database passwords in .env (use secrets manager in production)

---

Last Updated: April 5, 2026
