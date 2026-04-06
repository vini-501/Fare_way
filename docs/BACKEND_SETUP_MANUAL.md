# Backend Setup Manual - TripBid API

Complete guide to connecting your database and deploying the backend.

## Quick Overview

This backend is a Node.js/Express API with PostgreSQL database integration. The code is production-ready, but you need to provide your database connection string.

**Backend Structure:**
```
backend/
├── src/
│   ├── app.js                    (Express server entry)
│   ├── db/
│   │   ├── index.js              (PostgreSQL connection pool)
│   │   └── schema.sql            (Table definitions)
│   ├── routes/
│   │   ├── trips.js              (Trip endpoints)
│   │   └── bids.js               (Bid endpoints)
│   ├── controllers/
│   │   ├── tripsController.js    (Trip business logic)
│   │   └── bidsController.js     (Bid business logic)
│   └── middleware/
│       └── errorHandler.js       (Error handling)
└── .env.example                  (Environment template)
```

## Part 1: Set Up PostgreSQL Database

You have THREE options. Choose ONE:

### Option A: PostgreSQL on macOS (Recommended for Local Dev)

**1. Install PostgreSQL with Homebrew**
```bash
brew install postgresql@15
```

**2. Start PostgreSQL Service**
```bash
brew services start postgresql@15
```

**3. Create Database and User**
```bash
# Connect to PostgreSQL default
psql postgres

# In psql terminal, run:
CREATE DATABASE outstation_db;
CREATE USER outstation_user WITH PASSWORD 'your_secure_password_here';
ALTER ROLE outstation_user SET client_encoding TO 'utf8';
ALTER ROLE outstation_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE outstation_user SET default_transaction_deferrable TO on;
ALTER ROLE outstation_user SET default_transaction_read_only TO off;
ALTER ROLE outstation_user CREATEDB;
GRANT ALL PRIVILEGES ON DATABASE outstation_db TO outstation_user;

# Exit with \q
```

**4. Your Connection String**
```
postgresql://outstation_user:your_secure_password_here@localhost:5432/outstation_db
```

### Option B: PostgreSQL on Windows

**1. Download & Install**
- Go to https://www.postgresql.org/download/windows/
- Download PostgreSQL 15+
- Run installer, remember your admin password

**2. Create Database (Using pgAdmin)**
- Open pgAdmin (installed with PostgreSQL)
- Right-click "Databases" → Create → Database
- Name: `outstation_db`
- Connect and run the schema.sql file

**3. Your Connection String**
```
postgresql://postgres:your_admin_password@localhost:5432/outstation_db
```

### Option C: Cloud PostgreSQL (Railway, Render, Neon, AWS RDS)

**Railway.app (Easiest)**
1. Sign up at https://railway.app
2. New Project → Add PostgreSQL
3. Copy the DATABASE_URL from the UI
4. Use it directly in Step 3 below

**Neon (Free Tier)**
1. Sign up at https://neon.tech
2. Create a project → new database
3. Copy the "Connection string (psql)"
4. Format: `postgresql://user:password@host.neon.tech/dbname?sslmode=require`

**AWS RDS**
- Use AWS RDS console to create PostgreSQL instance
- Get endpoint from RDS dashboard
- Format: `postgresql://username:password@your-endpoint.rds.amazonaws.com:5432/outstation_db`

---

## Part 2: Connect Backend to Database

### Step 1: Set Environment Variables

**1. Create `.env` file in `backend/` folder**
```bash
cp backend/.env.example backend/.env
```

**2. Edit `backend/.env`** with your connection string:
```env
DATABASE_URL=postgresql://outstation_user:your_secure_password_here@localhost:5432/outstation_db
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Step 2: Initialize Database Schema

Run the SQL schema to create tables:

**Option A: Using psql command line**
```bash
psql "postgresql://outstation_user:password@localhost:5432/outstation_db" -f backend/src/db/schema.sql
```

**Option B: Using Railway CLI**
```bash
# If using Railway
railway run psql < backend/src/db/schema.sql
```

**Option C: Using Database GUI (pgAdmin, DBeaver)**
1. Open your database tool
2. Connect to `outstation_db`
3. Open Query tool
4. Copy-paste contents of `backend/src/db/schema.sql`
5. Execute

**Verify Tables Created:**
```bash
psql "postgresql://outstation_user:password@localhost:5432/outstation_db" -c "\dt"
```

You should see `bids` and `trips` tables.

---

## Part 3: Run Backend Server

### Local Development

**1. Install Dependencies**
```bash
npm install
```

**2. Start Backend (Development Mode with Auto-Reload)**
```bash
npm run dev:backend
```

You should see:
```
🚀 Server running on http://localhost:5000
📊 Health check: http://localhost:5000/health
Environment: development
```

**3. Test Health Endpoint**
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2026-04-05T10:30:00.000Z"
}
```

---

## Part 4: API Endpoints Reference

### Trips Endpoints

**Create Trip**
```bash
POST /api/trips
Content-Type: application/json

{
  "userId": "user_01",
  "from": "Bengaluru",
  "to": "Mysuru",
  "date": "2026-04-10",
  "estimatedKm": 150,
  "notes": "Need early morning pickup"
}
```

**Get All Trips**
```bash
GET /api/trips?status=open&userId=user_01
```

**Get Single Trip**
```bash
GET /api/trips/{tripId}
```

**Confirm Driver (Select Bid)**
```bash
PATCH /api/trips/{tripId}/confirm
Content-Type: application/json

{
  "acceptedBidId": "{bidId}"
}
```

### Bids Endpoints

**Submit Bid (Per KM)**
```bash
POST /api/bids
Content-Type: application/json

{
  "tripId": "{tripId}",
  "driverId": "driver_01",
  "driverName": "Ravi Kumar",
  "bidType": "per_km",
  "ratePerKm": 18,
  "note": "Experienced driver with AC car"
}
```

**Submit Bid (Lump Sum)**
```bash
POST /api/bids
Content-Type: application/json

{
  "tripId": "{tripId}",
  "driverId": "driver_02",
  "driverName": "Suresh D",
  "bidType": "lump_sum",
  "lumpSum": 2500,
  "note": "Fixed price"
}
```

**Get Bids for Trip**
```bash
GET /api/bids?tripId={tripId}
```

**Get Bids by Driver**
```bash
GET /api/bids?driverId=driver_01
```

---

## Part 5: Connect Frontend to Backend

### Update Frontend API Calls

Open `app/dashboard/page.tsx` and other components that fetch data:

**Before (Using Mock Data):**
```javascript
import { mockTrips } from '@/lib/mock-data';
const [trips, setTrips] = useState(mockTrips);
```

**After (Using Backend API):**
```javascript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const fetchTrips = async () => {
  const res = await fetch(`${API_URL}/trips`);
  const data = await res.json();
  setTrips(data.data);
};

useEffect(() => {
  fetchTrips();
}, []);
```

### Add NEXT_PUBLIC_API_URL to Frontend .env

Create `.env.local` in project root:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production:
```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

---

## Part 6: Testing with cURL

### Complete Test Flow

**1. Create a Trip**
```bash
TRIP_ID=$(curl -X POST http://localhost:5000/api/trips \
  -H "Content-Type: application/json" \
  -d '{
    "userId":"user_01",
    "from":"Bengaluru",
    "to":"Mysuru",
    "date":"2026-04-10",
    "estimatedKm":150
  }' | jq -r '.data.trip_id')

echo "Trip ID: $TRIP_ID"
```

**2. Submit Bids**
```bash
BID_ID=$(curl -X POST http://localhost:5000/api/bids \
  -H "Content-Type: application/json" \
  -d "{
    \"tripId\":\"$TRIP_ID\",
    \"driverId\":\"driver_01\",
    \"driverName\":\"Ravi Kumar\",
    \"bidType\":\"per_km\",
    \"ratePerKm\":18
  }" | jq -r '.data.bid_id')

echo "Bid ID: $BID_ID"
```

**3. View All Bids**
```bash
curl "http://localhost:5000/api/bids?tripId=$TRIP_ID" | jq
```

**4. Confirm Driver**
```bash
curl -X PATCH "http://localhost:5000/api/trips/$TRIP_ID/confirm" \
  -H "Content-Type: application/json" \
  -d "{\"acceptedBidId\":\"$BID_ID\"}" | jq
```

---

## Part 7: Deployment

### Deploy to Railway (Recommended)

**1. Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

**2. Create Railway Project**
- Go to https://railway.app
- New Project → Deploy from GitHub repo
- Select your repository

**3. Add PostgreSQL Service**
- In Railway dashboard
- Add → Database → PostgreSQL
- Copy DATABASE_URL from logs

**4. Set Environment Variables**
In Railway project settings:
```
DATABASE_URL=<auto-filled from PostgreSQL service>
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

**5. Set Start Command**
In Railway service settings → Deploy → Start Command:
```
node backend/src/app.js
```

**6. Run Schema SQL**
```bash
railway run psql -c "$(cat backend/src/db/schema.sql)"
```

**7. Get API URL**
- Railway provides: `https://outstation-api-abc123.railway.app`
- Update frontend `NEXT_PUBLIC_API_URL=https://outstation-api-abc123.railway.app/api`

### Deploy to Render.com

**1. Connect GitHub**
- Sign up at https://render.com
- New → Web Service → GitHub repo

**2. Configure Service**
- **Name:** outstation-api
- **Runtime:** Node
- **Build Command:** `npm install`
- **Start Command:** `node backend/src/app.js`

**3. Add PostgreSQL Database**
- New → PostgreSQL
- Copy connection string

**4. Set Environment**
```
DATABASE_URL=<from PostgreSQL service>
NODE_ENV=production
FRONTEND_URL=https://your-frontend.com
```

**5. Deploy** - Render auto-deploys on push

### Deploy to AWS EC2

**1. Launch EC2 Instance**
- Ubuntu 22.04 LTS
- t2.micro or larger

**2. Install Dependencies**
```bash
ssh ec2-user@your-instance
sudo apt update
sudo apt install nodejs npm postgresql postgresql-contrib
```

**3. Clone & Deploy**
```bash
git clone your-repo
cd your-repo
npm install
npm run start:backend
```

**4. Set Up PostgreSQL on EC2**
```bash
sudo -u postgres psql
# Follow Part 1 steps
```

---

## Troubleshooting

### "Cannot connect to database"

**Check 1:** Is DATABASE_URL correct?
```bash
echo $DATABASE_URL
```

**Check 2:** Is PostgreSQL running?
```bash
pg_isready -h localhost -p 5432
```

**Check 3:** Can you connect manually?
```bash
psql $DATABASE_URL
```

### "Tables don't exist"

Run schema again:
```bash
psql $DATABASE_URL -f backend/src/db/schema.sql
```

### "Port 5000 already in use"

```bash
# Find what's using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=5001 npm run dev:backend
```

### CORS Errors in Frontend

Check `FRONTEND_URL` in backend `.env`:
```env
FRONTEND_URL=http://localhost:3000
```

### "UNIQUE constraint violation"

This is expected - duplicate bids by same driver on same trip are rejected. Response:
```json
{
  "error": "This driver has already bid on this trip",
  "code": "DUPLICATE_BID"
}
```

---

## Environment Variables Checklist

Before running, ensure you have:

```env
✓ DATABASE_URL (PostgreSQL connection string)
✓ PORT (default: 5000)
✓ NODE_ENV (development or production)
✓ FRONTEND_URL (for CORS, default: http://localhost:3000)
```

---

## Next Steps

1. **Local Testing:** Run backend + frontend locally
2. **Integration Testing:** Test complete flow (create trip → submit bids → confirm driver)
3. **Frontend Integration:** Replace all mock data with API calls
4. **Deploy:** Push to Railway/Render/AWS
5. **Monitor:** Check logs for errors

---

## Support Resources

- PostgreSQL Docs: https://www.postgresql.org/docs/
- Express.js Guide: https://expressjs.com/
- Railway Docs: https://docs.railway.app/
- Node.js: https://nodejs.org/

**Questions?** Check the API responses - they include helpful error messages.
