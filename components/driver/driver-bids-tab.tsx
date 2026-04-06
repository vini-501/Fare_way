'use client';

import { Trip, Bid } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, TrendingUp } from 'lucide-react';
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from '@/components/ui/empty';

interface DriverBidsTabProps {
  bids: Bid[];
  trips: Trip[];
}

export default function DriverBidsTab({ bids, trips }: DriverBidsTabProps) {
  if (bids.length === 0) {
    return (
      <Empty>
        <TrendingUp className="w-12 h-12 text-muted-foreground" />
        <EmptyHeader>
          <EmptyTitle>No bids yet</EmptyTitle>
          <EmptyDescription>
            Place your first bid to start connecting with users
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="grid gap-4">
      {bids.map((bid) => {
        const trip = trips.find(t => t.id === bid.tripId);
        if (!trip) return null;

        return (
          <Card key={bid.id} className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-accent">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Trip</div>
                <div className="font-semibold text-foreground">{trip.fromLocation} → {trip.toLocation}</div>
                <div className="text-xs text-muted-foreground">
                  {new Date(trip.departureDate).toLocaleDateString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Your Bid</div>
                <div className="font-semibold text-accent text-lg">₹{bid.totalPrice}</div>
                <div className="text-xs text-muted-foreground">
                  ₹{bid.pricePerPassenger}/passenger
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">User&apos;s Budget</div>
                <div className="font-semibold text-foreground">₹{trip.budget}</div>
                <div className="text-xs text-muted-foreground">
                  ({Math.round((bid.totalPrice / trip.budget) * 100)}% of budget)
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Vehicle</div>
                <div className="font-semibold text-foreground">{bid.vehicleType}</div>
                <div className="text-xs text-muted-foreground">{bid.vehicleRegistration}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
              <div className="flex gap-2 items-center">
                <Badge variant={
                  bid.status === 'pending' ? 'default' : 
                  bid.status === 'accepted' ? 'secondary' : 
                  'destructive'
                }>
                  {bid.status === 'pending' ? 'Awaiting Decision' : 
                   bid.status === 'accepted' ? 'Selected' : 
                   'Rejected'}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  {bid.driverRating}
                </div>
              </div>
              <span className="text-sm text-muted-foreground">
                {bid.estimatedDuration} • {bid.estimatedDistance}
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
