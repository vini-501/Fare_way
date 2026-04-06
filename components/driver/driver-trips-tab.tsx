"use client";

import { Trip, Bid } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { MapPin, Calendar, Users, Briefcase, AlertCircle } from "lucide-react";
import BidFormDialog from "./bid-form-dialog";
import { useState } from "react";

interface DriverTripsTabProps {
  trips: Trip[];
  onSubmitBid: (tripId: string, bid: Omit<Bid, "id" | "createdAt">) => void;
}

export default function DriverTripsTab({
  trips,
  onSubmitBid,
}: DriverTripsTabProps) {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  if (trips.length === 0) {
    return (
      <Empty>
        <AlertCircle className="w-12 h-12 text-muted-foreground" />
        <EmptyHeader>
          <EmptyTitle>No available trips</EmptyTitle>
          <EmptyDescription>
            Check back later for new trip opportunities
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <>
      <div className="grid gap-4">
        {trips.map((trip) => (
          <Card
            key={trip.id}
            className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-accent"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start mb-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Route</div>
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <MapPin className="w-4 h-4 text-accent" />
                  <div>
                    <div>{trip.fromLocation}</div>
                    <div className="text-xs text-muted-foreground">
                      to {trip.toLocation}
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">
                  Departure
                </div>
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <Calendar className="w-4 h-4 text-accent" />
                  <div>
                    <div>
                      {new Date(trip.departureDate).toLocaleDateString(
                        "en-IN",
                        { day: "2-digit", month: "short" },
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {trip.departureTime}
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">
                  Trip Details
                </div>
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
                <Badge variant="default">
                  Passenger Budget: ₹{Math.round(trip.budget / trip.passengers)}
                  /person
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Total: ₹{trip.budget}
                </span>
              </div>
              <Button
                onClick={() => setSelectedTrip(trip)}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                size="sm"
              >
                Place Bid
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {selectedTrip && (
        <BidFormDialog
          trip={selectedTrip}
          open={!!selectedTrip}
          onOpenChange={(open) => !open && setSelectedTrip(null)}
          onSubmitBid={onSubmitBid}
        />
      )}
    </>
  );
}
