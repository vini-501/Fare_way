'use client';

import { Trip, Bid } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Calendar, Users, Briefcase, MessageSquare } from 'lucide-react';
import { mockBids } from '@/lib/mock-data';
import { useState } from 'react';

interface TripDetailsDialogProps {
  trip: Trip;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectBid: (tripId: string, bidId: string) => void;
}

export default function TripDetailsDialog({
  trip,
  open,
  onOpenChange,
  onSelectBid,
}: TripDetailsDialogProps) {
  const tripBids = mockBids.filter(b => b.tripId === trip.id);
  const [selectedBidId, setSelectedBidId] = useState<string | null>(null);

  const handleSelectBid = (bidId: string) => {
    onSelectBid(trip.id, bidId);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Trip Details</DialogTitle>
          <DialogDescription>
            {trip.fromLocation} → {trip.toLocation}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Trip Information */}
          <Card className="p-4 bg-muted/30 border-0">
            <h3 className="font-semibold mb-4 text-foreground">Trip Information</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">From</p>
                <p className="font-semibold text-foreground">{trip.fromLocation}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">To</p>
                <p className="font-semibold text-foreground">{trip.toLocation}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Date</p>
                <p className="font-semibold text-foreground">
                  {new Date(trip.departureDate).toLocaleDateString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Time</p>
                <p className="font-semibold text-foreground">{trip.departureTime}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Passengers</p>
                <p className="font-semibold text-foreground">{trip.passengers}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Budget</p>
                <p className="font-semibold text-accent">₹{trip.budget}</p>
              </div>
            </div>
            {trip.notes && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-1">Notes</p>
                <p className="text-foreground">{trip.notes}</p>
              </div>
            )}
          </Card>

          {/* Bids Section */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">
              Bids Received ({tripBids.length})
            </h3>
            
            {tripBids.length === 0 ? (
              <Card className="p-6 text-center border-dashed">
                <p className="text-muted-foreground">No bids received yet</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {tripBids.map((bid) => (
                  <Card 
                    key={bid.id} 
                    className={`p-4 cursor-pointer transition-all border-2 ${
                      selectedBidId === bid.id 
                        ? 'border-accent bg-accent/5' 
                        : 'border-border hover:border-accent/50'
                    }`}
                    onClick={() => setSelectedBidId(bid.id)}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground">{bid.driverName}</h4>
                        <p className="text-sm text-muted-foreground">{bid.vehicleType} • {bid.vehicleRegistration}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-accent">₹{bid.totalPrice}</div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground justify-end">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          {bid.driverRating}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 pb-3 border-b border-border">
                      <div>
                        <p className="text-xs text-muted-foreground">Price/Passenger</p>
                        <p className="font-semibold text-foreground">₹{bid.pricePerPassenger}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="font-semibold text-foreground">{bid.estimatedDuration}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Distance</p>
                        <p className="font-semibold text-foreground">{bid.estimatedDistance}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Status</p>
                        <Badge variant="outline" className="text-xs">
                          {bid.status === 'pending' ? 'Pending' : bid.status === 'accepted' ? 'Accepted' : 'Rejected'}
                        </Badge>
                      </div>
                    </div>

                    {bid.message && (
                      <div className="flex items-start gap-2 mb-3">
                        <MessageSquare className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-foreground italic">{bid.message}</p>
                      </div>
                    )}

                    {selectedBidId === bid.id && trip.status === 'open' && (
                      <Button 
                        onClick={() => handleSelectBid(bid.id)}
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                      >
                        Select This Bid
                      </Button>
                    )}
                    {trip.status === 'assigned' && trip.selectedBidId === bid.id && (
                      <div className="text-center py-2">
                        <Badge className="bg-green-600">Selected</Badge>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
