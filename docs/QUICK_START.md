# TripBid Platform - Quick Start Guide

## 5-Minute Setup

### Option 1: Run Locally (Recommended)

```bash
# 1. Install dependencies
pnpm install

# 2. Start development server
pnpm dev

# 3. Open browser
# Navigate to http://localhost:3000
```

### Option 2: Deploy to Vercel

```bash
# 1. Clone or download project
# 2. Push to GitHub
# 3. Connect to Vercel
# 4. Deploy in one click
```

## First Time Using the App?

### Step 1: Choose Your Role
You'll land on the role selection page. Click either:
- **"I'm a Traveler"** - To post trips and receive bids
- **"I'm a Driver"** - To bid on trips and earn

### Step 2: Explore (As a Traveler)

#### Post a Trip
1. Click **"Post a Trip"** button in header
2. Fill in trip details:
   - Pick departure & destination cities
   - Select date and time
   - Specify passengers (1-8)
   - Select luggage (0-5 bags)
   - Set your budget
   - Add any preferences (optional)
3. Click **"Post Trip"** - Done!

#### View Bids
1. Go to **"Bids Received"** tab
2. See all bids from interested drivers
3. Click **"View Details"** to review a trip
4. Click a bid card to see full details
5. Click **"Select This Bid"** to confirm

### Step 3: Explore (As a Driver)

#### Browse Trips
1. Go to **"Available Trips"** tab
2. See all trips open for bidding
3. Review trip details and budget
4. Click **"Place Bid"** to submit offer

#### Submit a Bid
1. Fill in your details:
   - Select vehicle type
   - Enter registration number
   - Pick your rating (4.5-5.0)
   - Set price per passenger
   - Estimate trip duration
   - Add distance estimate
   - Write a message (optional)
2. See real-time price calculation
3. Check if price is within budget (green) or over (red)
4. Click **"Submit Bid"** - Done!

#### Track Bids
1. Go to **"My Bids"** tab
2. See all your submitted bids
3. Monitor bid status:
   - **Awaiting Decision** - User reviewing
   - **Selected** - You won the bid!
   - **Rejected** - User chose another driver

## Key Features at a Glance

| Feature | Access | Purpose |
|---------|--------|---------|
| Post Trip | User → "Post a Trip" | Share trip details |
| View Bids | User → "Bids Received" | See driver offers |
| Select Bid | Trip Details | Choose your driver |
| Browse Trips | Driver → Available Trips | Find ride opportunities |
| Submit Bid | Trip Card | Make your offer |
| Track Bids | Driver → "My Bids" | Monitor status |
| Logout | Header Button | Switch accounts |

## Sample Data

The app comes with mock data to explore:

### Sample Trips
- **Delhi to Jaipur**: 3 passengers, ₹2500 budget
- **Mumbai to Pune**: 2 passengers, ₹1800 budget
- **Bangalore to Mysore**: 4 passengers, ₹3000 budget

### Sample Drivers
- Vikram Singh (Maruti Swift, 4.8★)
- Arjun Patel (Honda City, 4.6★)
- Sanjay Reddy (Toyota Fortuner, 4.9★)

## Tips for Best Experience

### For Travelers
- 💡 **Be Specific**: Add preferences (non-smoking, AC required, etc.)
- 💡 **Realistic Budget**: Set budget per passenger that drivers can compete on
- 💡 **Check Drivers**: Look at driver ratings and vehicle types
- 💡 **Review Messages**: Drivers include notes about their services

### For Drivers
- 💡 **Competitive Pricing**: Price slightly lower than budget for better chances
- 💡 **Professional Message**: Highlight vehicle features and experience
- 💡 **Accurate Details**: Ensure vehicle type and distance estimate are correct
- 💡 **Good Rating**: Maintain high rating for more trip offers

## Common Questions

**Q: Where is my data saved?**  
A: Data is stored in browser's localStorage. It persists between sessions but is cleared if you clear browser cache.

**Q: Can I switch between User and Driver?**  
A: Yes! Click "Logout" and then select the other role on the landing page.

**Q: How do notifications work?**  
A: Toast notifications appear in top-right corner when you:
- Post a trip
- Submit a bid
- Select a bid

**Q: What happens after I select a bid?**  
A: Trip status changes to "Assigned" and the selected driver is confirmed. The bid shows as "Selected" in My Bids.

**Q: Can I edit or delete trips?**  
A: Not in this demo version. The platform tracks trips as-is. (Coming in v2!)

**Q: Is there real money involved?**  
A: No, this is a demo with mock data. No actual transactions occur.

## Troubleshooting

### Nothing appears after clicking "I'm a Traveler/Driver"
- Refresh the page
- Clear browser cache and reload
- Check if JavaScript is enabled

### Notifications not showing
- Check if pop-ups are blocked in browser settings
- Look in top-right corner of screen
- Notifications auto-dismiss after 5 seconds

### Form not submitting
- Check for red error messages
- Ensure all required fields are filled
- Try refreshing the page

### Button states looking odd
- Try clearing browser cache
- Use Ctrl+Shift+R (Cmd+Shift+R on Mac) for hard refresh

## What's Next?

### Explore the Code
- `app/page.tsx` - Landing page
- `app/dashboard/page.tsx` - User dashboard
- `app/driver-dashboard/page.tsx` - Driver dashboard
- `components/` - All UI components

### Learn the Tech Stack
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Components
- **Sonner** - Notifications

### Try These
1. Post multiple trips and compare bids
2. Switch to driver and bid on all trips
3. Select different bids for different trips
4. Check responsive design on mobile (F12 → Mobile)
5. Look at the code in browser DevTools

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Tab` | Navigate form fields |
| `Enter` | Submit forms |
| `Esc` | Close dialogs |
| `F12` | Open DevTools |
| `Ctrl+Shift+I` | Inspect element |

## Browser DevTools Tips

### View Component Structure
1. Open DevTools (F12)
2. Go to "Elements" tab
3. Click icon to inspect elements
4. See component structure and styles

### Check Console
1. Go to "Console" tab
2. Look for any errors or warnings
3. Useful for debugging

### Test Responsive Design
1. Click device icon in DevTools
2. Select mobile device
3. Test on different screen sizes

## Performance Tips

The app loads fast because:
- ✅ Minimal dependencies
- ✅ Optimized components
- ✅ Efficient state management
- ✅ No unnecessary re-renders
- ✅ CSS-in-JS for styling

## Security & Privacy

- ✅ All data stays in your browser
- ✅ No backend server involved
- ✅ No tracking or analytics (optional)
- ✅ No personal data stored
- ✅ localStorage can be cleared anytime

## Need Help?

### Check These Files
- `README.md` - Full documentation
- `FEATURES.md` - Detailed features
- `PROJECT_SUMMARY.md` - Project overview

### Common Issues

**App won't start?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
pnpm install
pnpm dev
```

**Port 3000 already in use?**
```bash
# Use different port
pnpm dev -- -p 3001
```

**Styles not loading?**
```bash
# Clear build cache and rebuild
rm -rf .next
pnpm dev
```

## Ready to Explore?

1. ✅ Install dependencies: `pnpm install`
2. ✅ Start dev server: `pnpm dev`
3. ✅ Open http://localhost:3000
4. ✅ Select your role and start!

Enjoy TripBid! 🚀

---

**Version**: 1.0.0  
**Last Updated**: April 2024  
**Status**: Production Ready
