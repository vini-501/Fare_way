'use client';

import { Trip, Bid } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Briefcase } from 'lucide-react';
import TripDetailsDialog from './trip-details-dialog';
import { useState } from 'react';
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from '@/components/ui/empty';
import { MapPin } from 'lucide-react';

interface UserTripsTabProps {
  trips: Trip[];
  onSelectBid: (tripId: string, bidId: string) => void;
}

export default function UserTripsTab({ trips, onSelectBid }: UserTripsTabProps) {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  if (trips.length === 0) {
    return (
      <Empty>
        <MapPin className="w-12 h-12 text-muted-foreground" />
        <EmptyHeader>
          <EmptyTitle>No trips yet</EmptyTitle>
          <EmptyDescription>
            Post your first trip to start receiving bids from drivers
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <>
      <div className="grid gap-4">
        {trips.map((trip) => (
          <Card key={trip.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-accent"
            onClick={() => setSelectedTrip(trip)}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start mb-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Route</div>
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <MapPin className="w-4 h-4 text-accent" />
                  <div>
                    <div>{trip.fromLocation}</div>
                    <div className="text-xs text-muted-foreground">to {trip.toLocation}</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Departure</div>
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <Calendar className="w-4 h-4 text-accent" />
                  <div>
                    <div>{new Date(trip.departureDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</div>
                    <div className="text-xs text-muted-foreground">{trip.departureTime}</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Passengers & Luggage</div>
                <div className="flex items-center gap-4 text-foreground font-semibold">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-accent" />
                    {trip.passengers}
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4 text-accent" />
                    {trip.luggage}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <Badge variant={trip.status === 'open' ? 'default' : trip.status === 'assigned' ? 'secondary' : 'outline'}>
                  {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Budget: ₹{trip.budget}
                </span>
              </div>
              <Button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTrip(trip);
                }}
                variant="outline"
                size="sm"
                className="text-accent border-accent hover:bg-accent hover:text-accent-foreground"
              >
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {selectedTrip && (
        <TripDetailsDialog 
          trip={selectedTrip}
          open={!!selectedTrip}
          onOpenChange={(open) => !open && setSelectedTrip(null)}
          onSelectBid={onSelectBid}
        />
      )}
    </>
  );
}
