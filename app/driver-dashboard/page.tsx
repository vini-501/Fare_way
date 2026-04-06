'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut } from 'lucide-react';
import { Trip, Bid } from '@/lib/types';
import { mockTrips, mockBids } from '@/lib/mock-data';
import DriverTripsTab from '@/components/driver/driver-trips-tab';
import DriverBidsTab from '@/components/driver/driver-bids-tab';
import { toast, Toaster } from 'sonner';

export default function DriverDashboard() {
  const router = useRouter();
  const [driverName, setDriverName] = useState('');
  const [trips, setTrips] = useState<Trip[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'driver') {
      router.push('/');
    }
    
    const name = localStorage.getItem('userName') || 'Driver';
    setDriverName(name);

    // Load mock data - show all open trips for driver to browse
    setTrips(mockTrips.filter(t => t.status === 'open'));
    
    // Get bids submitted by this driver
    const driverId = localStorage.getItem('userId');
    setBids(mockBids.filter(b => b.driverId === 'driver1'));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    router.push('/');
  };

  const handleSubmitBid = (tripId: string, bid: Omit<Bid, 'id' | 'createdAt'>) => {
    const newBid: Bid = {
      ...bid,
      id: `bid-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setBids([...bids, newBid]);
    toast.success('Bid submitted!', {
      description: `Your bid of ₹${newBid.totalPrice} has been sent to the user`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg border-b border-primary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">TripBid Driver</h1>
              <p className="text-primary-foreground/80">Welcome, {driverName}</p>
            </div>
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
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Driver Dashboard</h2>
          <p className="text-muted-foreground">Browse trips and manage your bids</p>
        </div>

        <Tabs defaultValue="trips" className="space-y-4">
          <TabsList className="bg-muted">
            <TabsTrigger value="trips" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
              Available Trips ({trips.length})
            </TabsTrigger>
            <TabsTrigger value="bids" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
              My Bids ({bids.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trips" className="space-y-4">
            <DriverTripsTab trips={trips} onSubmitBid={handleSubmitBid} />
          </TabsContent>

          <TabsContent value="bids" className="space-y-4">
            <DriverBidsTab bids={bids} trips={trips} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
