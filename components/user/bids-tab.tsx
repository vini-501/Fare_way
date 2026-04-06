'use client';

import { Trip, Bid } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from '@/components/ui/empty';
import { Search } from 'lucide-react';

interface BidsTabProps {
  bids: Bid[];
  trips: Trip[];
}

export default function BidsTab({ bids, trips }: BidsTabProps) {
  if (bids.length === 0) {
    return (
      <Empty>
        <Search className="w-12 h-12 text-muted-foreground" />
        <EmptyHeader>
          <EmptyTitle>No bids yet</EmptyTitle>
          <EmptyDescription>
            Once you post a trip, drivers will start bidding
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
                <div className="text-sm text-muted-foreground mb-1">Driver</div>
                <div className="font-semibold text-foreground">{bid.driverName}</div>
                <div className="text-xs text-muted-foreground">{bid.vehicleType}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Trip</div>
                <div className="font-semibold text-foreground">{trip.fromLocation} → {trip.toLocation}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Price</div>
                <div className="font-semibold text-accent text-lg">₹{bid.totalPrice}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Rating</div>
                <div className="flex items-center gap-1 font-semibold text-foreground">
                  <span className="text-yellow-500">★</span>
                  {bid.driverRating}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
              <div className="flex gap-2">
                <Badge variant={
                  bid.status === 'pending' ? 'default' : 
                  bid.status === 'accepted' ? 'secondary' : 
                  'destructive'
                }>
                  {bid.status === 'pending' ? 'Awaiting Decision' : 
                   bid.status === 'accepted' ? 'Selected' : 
                   'Rejected'}
                </Badge>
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
