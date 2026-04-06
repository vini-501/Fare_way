'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, LogOut, MapPin, Calendar, Users, CheckCircle } from 'lucide-react';
import { Trip, Bid } from '@/lib/types';
import { mockTrips, mockBids } from '@/lib/mock-data';
import UserTripsTab from '@/components/user/user-trips-tab';
import BidsTab from '@/components/user/bids-tab';
import PostTripDialog from '@/components/user/post-trip-dialog';
import { toast, Toaster } from 'sonner';

export default function UserDashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [trips, setTrips] = useState<Trip[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [showPostTrip, setShowPostTrip] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'user') {
      router.push('/');
    }
    
    const name = localStorage.getItem('userName') || 'User';
    setUserName(name);

    // Load mock data
    const userId = localStorage.getItem('userId');
    const userTrips = mockTrips.filter(t => t.userId === 'user1');
    setTrips(userTrips);

    const userBids = mockBids.filter(b => 
      userTrips.some(t => t.id === b.tripId)
    );
    setBids(userBids);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    router.push('/');
  };

  const handleAddTrip = (newTrip: Trip) => {
    setTrips([...trips, newTrip]);
    setShowPostTrip(false);
    toast.success('Trip posted successfully!', {
      description: `Your trip from ${newTrip.fromLocation} to ${newTrip.toLocation} is now live`,
    });
  };

  const handleSelectBid = (tripId: string, bidId: string) => {
    setTrips(trips.map(t => 
      t.id === tripId 
        ? { ...t, status: 'assigned' as const, selectedBidId: bidId }
        : t
    ));
    setBids(bids.map(b =>
      b.id === bidId
        ? { ...b, status: 'accepted' as const }
        : b.tripId === tripId
        ? { ...b, status: 'rejected' as const }
        : b
    ));
    
    const selectedBid = bids.find(b => b.id === bidId);
    if (selectedBid) {
      toast.success(`Bid selected!`, {
        description: `You have selected ${selectedBid.driverName}'s bid for ₹${selectedBid.totalPrice}`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg border-b border-primary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">TripBid</h1>
              <p className="text-primary-foreground/80">Welcome, {userName}</p>
            </div>
            <div className="flex gap-3">
              <Button 
                onClick={() => setShowPostTrip(true)}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                <Plus className="w-5 h-5 mr-2" />
                Post a Trip
              </Button>
              <Button 
                onClick={handleLogout}
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <LogOut className="w-5 h-5 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Dashboard</h2>
          <p className="text-muted-foreground">Manage your trips and bids</p>
        </div>

        <Tabs defaultValue="trips" className="space-y-4">
          <TabsList className="bg-muted">
            <TabsTrigger value="trips" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
              My Trips
            </TabsTrigger>
            <TabsTrigger value="bids" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
              Bids Received
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trips" className="space-y-4">
            <UserTripsTab trips={trips} onSelectBid={handleSelectBid} />
          </TabsContent>

          <TabsContent value="bids" className="space-y-4">
            <BidsTab bids={bids} trips={trips} />
          </TabsContent>
        </Tabs>
      </main>

      {/* Post Trip Dialog */}
      <PostTripDialog 
        open={showPostTrip}
        onOpenChange={setShowPostTrip}
        onAddTrip={handleAddTrip}
      />
    </div>
  );
}
