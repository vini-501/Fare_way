# TripBid Platform - User Flows & Workflows

## Complete User Journey Maps

### 1. User (Traveler) Complete Journey

```
Landing Page
    ↓
[Select "I'm a Traveler"]
    ↓
User Dashboard (My Trips & Bids Tabs)
    ├─→ Post a Trip
    │       ├─→ Fill Trip Details
    │       ├─→ Validate Form
    │       └─→ Submit Trip
    │           ↓
    │       [Trip Posted Notification]
    │           ↓
    │       Trip appears in "My Trips"
    │
    └─→ View My Trips
            ├─→ Click Trip Card
            │   ↓
            │   Trip Details Modal Opens
            │   ├─→ View Full Trip Info
            │   ├─→ See All Received Bids
            │   ├─→ Click a Bid
            │   │   └─→ Bid Card Highlights
            │   └─→ Click "Select This Bid"
            │       ↓
            │       [Bid Selected Notification]
            │       ↓
            │       Trip Status → "Assigned"
            │
            └─→ View Bids Received Tab
                ├─→ See All Bids Summary
                ├─→ Compare Drivers
                │   ├─→ Price
                │   ├─→ Rating
                │   ├─→ Vehicle Type
                │   └─→ Duration/Distance
                └─→ Monitor Bid Status
                    ├─→ Pending Bids
                    ├─→ Selected Bids (Green)
                    └─→ Rejected Bids
```

### 2. Driver Complete Journey

```
Landing Page
    ↓
[Select "I'm a Driver"]
    ↓
Driver Dashboard (Available Trips & My Bids Tabs)
    ├─→ Browse Available Trips
    │       ├─→ View Trip Cards
    │       │   ├─→ Route Info
    │       │   ├─→ Date/Time
    │       │   ├─→ Passengers/Luggage
    │       │   └─→ Budget Info
    │       │
    │       └─→ Click "Place Bid"
    │           ↓
    │           Bid Form Dialog Opens
    │           ├─→ Enter Vehicle Type
    │           ├─→ Enter Registration
    │           ├─→ Select Rating
    │           ├─→ Set Price/Passenger
    │           ├─→ Estimate Duration
    │           ├─→ Estimate Distance
    │           ├─→ Add Message (Optional)
    │           ├─→ See Price Calculation
    │           │   └─→ Budget Coverage: Green/Red
    │           └─→ Submit Bid
    │               ↓
    │               [Bid Submitted Notification]
    │
    └─→ View My Bids
            ├─→ See All Submitted Bids
            │   └─→ Bid Status Badges
            │       ├─→ "Awaiting Decision" (Gray)
            │       ├─→ "Selected" (Green)
            │       └─→ "Rejected" (Red)
            │
            ├─→ Check Bid Details
            │   ├─→ Trip Info
            │   ├─→ Your Price vs Budget
            │   ├─→ Vehicle Details
            │   └─→ Driver Rating
            │
            └─→ Wait for User Selection
                ├─→ Bid Accepted
                │   └─→ Mark as "Selected"
                └─→ Bid Rejected
                    └─→ Try Another Trip
```

### 3. Complete Trip Booking Flow (Both Roles)

```
PHASE 1: Trip Creation (User)
┌─────────────────────────────────┐
│ User Opens Dashboard             │
│ Clicks "Post a Trip"            │
│ Fills: Route, Date, Time        │
│        Passengers, Luggage      │
│        Budget, Preferences      │
│ Submits Form                    │
│ ✓ Trip Posted Notification      │
└─────────────────────────────────┘
              ↓
PHASE 2: Driver Bidding (Driver)
┌─────────────────────────────────┐
│ Driver Opens Dashboard          │
│ Sees New Trip Available         │
│ Reviews Trip Details            │
│ Clicks "Place Bid"              │
│ Fills Vehicle & Pricing Info    │
│ Sees Budget Coverage Indicator  │
│ Submits Bid                     │
│ ✓ Bid Submitted Notification    │
└─────────────────────────────────┘
              ↓
PHASE 3: Bid Selection (User)
┌─────────────────────────────────┐
│ User Views "Bids Received" Tab  │
│ Compares Multiple Bids:         │
│ - Price                         │
│ - Driver Rating                 │
│ - Vehicle Type                  │
│ - Message from Driver           │
│ Clicks Trip to See Details      │
│ Selects Best Bid                │
│ ✓ Bid Selected Notification     │
│ Trip Status: "Assigned"         │
└─────────────────────────────────┘
              ↓
COMPLETE: Trip Successfully Booked
```

---

## User Stories & Workflows

### User Story 1: Post First Trip

**Actor**: Rajesh (Traveler)  
**Goal**: Post a trip from Delhi to Jaipur

**Steps**:
1. Opens app, selects "I'm a Traveler"
2. Lands on User Dashboard
3. Clicks "Post a Trip" button
4. Dialog opens with form
5. Fills in:
   - From: New Delhi
   - To: Jaipur
   - Date: April 20, 2024
   - Time: 08:00
   - Passengers: 3
   - Luggage: 2 bags
   - Budget: ₹2500
   - Notes: "Non-smoking preferred"
6. Clicks "Post Trip"
7. Form validates ✓
8. Trip posted successfully
9. Toast notification confirms
10. Trip appears in "My Trips" tab

**Expected Outcome**: Trip is live and visible to drivers

---

### User Story 2: Review & Select Bid

**Actor**: Rajesh (Traveler)  
**Goal**: Review bids from drivers and select the best one

**Steps**:
1. Logs into User Dashboard
2. Sees 3 bids have arrived
3. Clicks on trip to view details
4. Trip Details modal opens showing:
   - Full trip information
   - All 3 received bids
   - Driver names and ratings
   - Vehicle types and prices
5. Reviews each bid:
   - Vikram Singh: Maruti Swift, ₹800/person, 4.8★
   - Arjun Patel: Honda City, ₹850/person, 4.6★
   - Sanjay Reddy: Toyota Fortuner, ₹900/person, 4.9★
6. Reads driver messages
7. Compares vehicle features
8. Selects Vikram Singh's bid
9. Clicks "Select This Bid"
10. Trip status changes to "Assigned"
11. Toast notification confirms selection

**Expected Outcome**: Trip is assigned to selected driver

---

### User Story 3: Driver Places Competitive Bid

**Actor**: Vikram (Driver)  
**Goal**: Bid on a Delhi to Jaipur trip

**Steps**:
1. Opens app, selects "I'm a Driver"
2. Lands on Driver Dashboard
3. Goes to "Available Trips" tab
4. Sees Rajesh's trip listed
5. Reads trip details:
   - Route: Delhi → Jaipur
   - Budget: ₹2500
   - 3 passengers, 2 luggage
6. Clicks "Place Bid" button
7. Bid form dialog opens
8. Fills in bidding information:
   - Vehicle: Maruti Swift
   - Registration: DL 01 AB 1234
   - Rating: 4.8 stars
   - Price: ₹800/person
   - Duration: 3 hrs 15 mins
   - Distance: 240 km
   - Message: "Experienced driver, AC available"
9. Form shows:
   - Total Price: ₹2400
   - Budget Coverage: 96% (Green - Within Budget)
10. Clicks "Submit Bid"
11. Form validates ✓
12. Bid submitted successfully
13. Toast notification confirms
14. Bid appears in "My Bids" tab as "Awaiting Decision"

**Expected Outcome**: Bid is submitted and visible to user

---

### User Story 4: Track Bid Status

**Actor**: Vikram (Driver)  
**Goal**: Monitor status of submitted bids

**Steps**:
1. Opens Driver Dashboard
2. Goes to "My Bids" tab
3. Sees all submitted bids:
   - Trip 1 (Delhi→Jaipur): "Awaiting Decision"
   - Trip 2 (Mumbai→Pune): "Awaiting Decision"
   - Trip 3 (Bangalore→Mysore): "Awaiting Decision"
4. Clicks on each bid to see:
   - Trip details
   - Bid amount
   - Your pricing vs budget
   - Current bid status
   - Driver profile info
5. Waits for user to select bid
6. Gets notification when bid is:
   - **Selected** (Green badge) - Success!
   - **Rejected** (Red badge) - Browse other trips

**Expected Outcome**: Driver can track all active bids

---

## Key Interactions

### Interaction 1: Role Selection

```
User visits localhost:3000
    ↓
Landing page with two role options
    ├─→ Click "I'm a Traveler"
    │   └─→ Redirect to /dashboard
    │       └─→ localStorage.userRole = 'user'
    │
    └─→ Click "I'm a Driver"
        └─→ Redirect to /driver-dashboard
            └─→ localStorage.userRole = 'driver'

On return visit:
    localStorage.userRole is checked
    → Automatic redirect to correct dashboard
```

### Interaction 2: Form Submission

```
User clicks "Post a Trip"
    ↓
Dialog opens with form
    ├─→ User fills all fields
    │   └─→ Form validates on blur
    ├─→ User clicks "Post Trip"
    │   └─→ Form validates on submit
    │       ├─→ All fields valid? YES
    │       │   └─→ Create new Trip object
    │       │       └─→ Add to trips array
    │       │           └─→ Show success toast
    │       │               └─→ Close dialog
    │       │                   └─→ Trip visible in My Trips
    │       └─→ Missing fields? NO
    │           └─→ Alert user to fill required fields
```

### Interaction 3: Bid Selection

```
User views trip details
    ↓
Dialog shows all bids
    ├─→ User clicks bid card
    │   └─→ Bid card highlights
    │       └─→ "Select This Bid" button appears
    │
    ├─→ User clicks "Select This Bid"
    │   └─→ Update trip.status = 'assigned'
    │   └─→ Update bid.status = 'accepted'
    │   └─→ Reject other bids.status = 'rejected'
    │   └─→ Show success toast
    │   └─→ Close dialog
    │
    └─→ Refresh "My Trips"
        └─→ Trip now shows "Assigned" status
```

### Interaction 4: Budget Indicator

```
Driver fills price/passenger: ₹800
Passengers = 3
    ↓
totalPrice = 800 × 3 = ₹2400
budget = ₹2500
coverage = (2400 / 2500) × 100 = 96%
    ↓
Display:
├─→ Coverage ≤ 100%? GREEN indicator
│   └─→ "Your bid fits within budget!"
└─→ Coverage > 100%? RED indicator
    └─→ "Your bid exceeds budget"
```

---

## State Management Flow

### Data Flow: Trip Creation

```
PostTripDialog Component
    ├─→ Local state: formData
    │   ├─→ fromLocation
    │   ├─→ toLocation
    │   ├─→ departureDate
    │   ├─→ passengers
    │   ├─→ luggage
    │   ├─→ budget
    │   └─→ notes
    │
    └─→ On Submit:
        ├─→ Validate all fields
        ├─→ Create Trip object
        ├─→ Call onAddTrip(newTrip)
        ├─→ Reset form state
        ├─→ Close dialog
        │
        └─→ Dashboard Component
            ├─→ Receives newTrip
            ├─→ Update trips state
            ├─→ Show success toast
            └─→ Trip now visible in UI
```

### Data Flow: Bid Submission

```
BidFormDialog Component
    ├─→ Local state: bidData
    │   ├─→ vehicleType
    │   ├─→ vehicleRegistration
    │   ├─→ pricePerPassenger
    │   ├─→ estimatedDuration
    │   ├─→ driverRating
    │   └─→ message
    │
    └─→ On Submit:
        ├─→ Validate all fields
        ├─→ Calculate totalPrice
        ├─→ Create Bid object
        ├─→ Call onSubmitBid(tripId, bid)
        ├─→ Reset form state
        ├─→ Close dialog
        │
        └─→ Driver Dashboard
            ├─→ Receives newBid
            ├─→ Update bids state
            ├─→ Show success toast
            └─→ Bid now visible in "My Bids"
```

---

## Validation Rules

### Trip Posting Validation

| Field | Rule | Error Message |
|-------|------|---------------|
| From Location | Required, must select | "Please select starting city" |
| To Location | Required, must select | "Please select destination" |
| Date | Required, future date | "Please select departure date" |
| Time | Optional, valid format | Must be HH:MM format |
| Passengers | Required, 1-8 | Must be between 1-8 |
| Luggage | Optional, 0-5 | Must be 0-5 |
| Budget | Required, > 0 | "Please enter valid budget" |
| Notes | Optional, max 500 chars | "Keep notes under 500 chars" |

### Bid Submission Validation

| Field | Rule | Error Message |
|-------|------|---------------|
| Vehicle Type | Required | "Please select vehicle type" |
| Registration | Required, format | "Valid format: XX 01 AB 1234" |
| Price/Passenger | Required, > 0 | "Please enter valid price" |
| Duration | Required | "Please estimate duration" |
| Rating | Required, 4.5-5.0 | "Select rating between 4.5-5.0" |
| Distance | Optional | Must be numeric |
| Message | Optional, max 500 | "Keep message under 500 chars" |

---

## Notification Triggers

### Trip Posted
```
When: User submits new trip
Toast: "Trip posted successfully!"
Detail: "Your trip from [from] to [to] is now live"
Type: Success
Duration: 5 seconds
```

### Bid Submitted
```
When: Driver submits bid
Toast: "Bid submitted!"
Detail: "Your bid of ₹[amount] has been sent to the user"
Type: Success
Duration: 5 seconds
```

### Bid Selected
```
When: User selects a bid
Toast: "Bid selected!"
Detail: "You have selected [driver]'s bid for ₹[amount]"
Type: Success
Duration: 5 seconds
```

---

## Error Handling

### Form Validation Errors
```
User submits form with missing field
    ↓
Alert appears: "Please fill all required fields"
    ↓
Form remains open
    ↓
User fills missing field
    ↓
User can resubmit
```

### Status-Based Restrictions
```
Trip Status: "Assigned"
    └─→ Cannot select different bid
    └─→ All bid cards disabled
    └─→ "Selected" badge shows on winning bid

Bid Status: "Rejected"
    └─→ Shows red badge
    └─→ Bid card styled differently
```

---

## Responsive Behavior

### Mobile (< 768px)
- Stack layouts vertically
- Full-width cards
- Touch-friendly buttons
- Simplified forms
- Collapsible sections

### Tablet (768px - 1024px)
- 2-column layouts
- Comfortable spacing
- Medium-sized cards
- Side-by-side information

### Desktop (> 1024px)
- 3-4 column layouts
- Full information display
- Large cards with details
- Optimized for mouse/keyboard

---

## Accessibility Features

### Keyboard Navigation
- Tab through form fields
- Enter to submit forms
- Escape to close dialogs
- Arrow keys in selects

### Screen Reader Support
- Semantic HTML structure
- ARIA labels on inputs
- Form labels associated
- Status updates announced

### Visual Accessibility
- High contrast colors
- Clear focus indicators
- Large touch targets
- Readable font sizes

---

## Session Management

```
User Opens App
    ├─→ Check localStorage.userRole
    │   ├─→ 'user' found? → Redirect to /dashboard
    │   ├─→ 'driver' found? → Redirect to /driver-dashboard
    │   └─→ None found? → Show role selection
    │
    └─→ User Clicks Logout
        └─→ Clear localStorage
            ├─→ Remove userRole
            ├─→ Remove userId
            ├─→ Remove userName
            └─→ Redirect to landing page
```

---

This document provides a complete overview of all user flows, interactions, and workflows in the TripBid platform.
