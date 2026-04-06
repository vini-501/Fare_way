'use client';

import { useState } from 'react';
import { Trip, Bid } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { FieldGroup, FieldLabel } from '@/components/ui/field';
import { AlertCircle } from 'lucide-react';

interface BidFormDialogProps {
  trip: Trip;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmitBid: (tripId: string, bid: Omit<Bid, 'id' | 'createdAt'>) => void;
}

const VEHICLE_TYPES = [
  'Auto Rickshaw',
  'Maruti Swift',
  'Honda City',
  'Toyota Fortuner',
  'Mahindra XUV500',
  'Hyundai Creta',
  'Force Urbania',
];

const DRIVER_RATINGS = [4.5, 4.6, 4.7, 4.8, 4.9, 5.0];

export default function BidFormDialog({
  trip,
  open,
  onOpenChange,
  onSubmitBid,
}: BidFormDialogProps) {
  const [vehicleType, setVehicleType] = useState('');
  const [vehicleRegistration, setVehicleRegistration] = useState('');
  const [pricePerPassenger, setPricePerPassenger] = useState('');
  const [estimatedDuration, setEstimatedDuration] = useState('');
  const [estimatedDistance, setEstimatedDistance] = useState('');
  const [driverRating, setDriverRating] = useState('');
  const [message, setMessage] = useState('');

  const totalPrice = pricePerPassenger ? parseInt(pricePerPassenger) * trip.passengers : 0;
  const percentageOfBudget = trip.budget ? Math.round((totalPrice / trip.budget) * 100) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!vehicleType || !vehicleRegistration || !pricePerPassenger || !estimatedDuration || !driverRating) {
      alert('Please fill all required fields');
      return;
    }

    const bid: Omit<Bid, 'id' | 'createdAt'> = {
      tripId: trip.id,
      driverId: localStorage.getItem('userId') || 'driver1',
      driverName: localStorage.getItem('userName') || 'Driver',
      vehicleType,
      vehicleRegistration,
      pricePerPassenger: parseInt(pricePerPassenger),
      totalPrice,
      estimatedDuration,
      estimatedDistance: estimatedDistance || 'Not specified',
      driverRating: parseFloat(driverRating),
      status: 'pending',
      message,
    };

    onSubmitBid(trip.id, bid);
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setVehicleType('');
    setVehicleRegistration('');
    setPricePerPassenger('');
    setEstimatedDuration('');
    setEstimatedDistance('');
    setDriverRating('');
    setMessage('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Place a Bid</DialogTitle>
          <DialogDescription>
            {trip.fromLocation} → {trip.toLocation} • {new Date(trip.departureDate).toLocaleDateString('en-IN')}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Trip Summary */}
          <Card className="p-4 bg-muted/30 border-0">
            <h4 className="font-semibold mb-3 text-foreground">Trip Details</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Passengers</p>
                <p className="font-semibold text-foreground">{trip.passengers}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Luggage</p>
                <p className="font-semibold text-foreground">{trip.luggage}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Time</p>
                <p className="font-semibold text-foreground">{trip.departureTime}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Budget</p>
                <p className="font-semibold text-accent">₹{trip.budget}</p>
              </div>
            </div>
          </Card>

          {/* Vehicle Details */}
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Vehicle & Driver Details</h4>
            <div className="grid grid-cols-2 gap-4">
              <FieldGroup>
                <FieldLabel htmlFor="vehicle">Vehicle Type *</FieldLabel>
                <Select value={vehicleType} onValueChange={setVehicleType}>
                  <SelectTrigger id="vehicle">
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {VEHICLE_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldGroup>

              <FieldGroup>
                <FieldLabel htmlFor="registration">Vehicle Registration *</FieldLabel>
                <Input
                  id="registration"
                  placeholder="e.g., DL 01 AB 1234"
                  value={vehicleRegistration}
                  onChange={(e) => setVehicleRegistration(e.target.value.toUpperCase())}
                  required
                />
              </FieldGroup>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <FieldGroup>
                <FieldLabel htmlFor="rating">Your Rating *</FieldLabel>
                <Select value={driverRating} onValueChange={setDriverRating}>
                  <SelectTrigger id="rating">
                    <SelectValue placeholder="Select rating" />
                  </SelectTrigger>
                  <SelectContent>
                    {DRIVER_RATINGS.map((rating) => (
                      <SelectItem key={rating} value={rating.toString()}>
                        ⭐ {rating}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldGroup>

              <FieldGroup>
                <FieldLabel htmlFor="duration">Est. Duration *</FieldLabel>
                <Input
                  id="duration"
                  placeholder="e.g., 3 hours 30 mins"
                  value={estimatedDuration}
                  onChange={(e) => setEstimatedDuration(e.target.value)}
                  required
                />
              </FieldGroup>
            </div>
          </div>

          {/* Pricing */}
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Pricing</h4>
            <div className="grid grid-cols-2 gap-4">
              <FieldGroup>
                <FieldLabel htmlFor="price">Price per Passenger (₹) *</FieldLabel>
                <Input
                  id="price"
                  type="number"
                  placeholder="e.g., 800"
                  value={pricePerPassenger}
                  onChange={(e) => setPricePerPassenger(e.target.value)}
                  required
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel htmlFor="distance">Est. Distance (km)</FieldLabel>
                <Input
                  id="distance"
                  placeholder="e.g., 240"
                  value={estimatedDistance}
                  onChange={(e) => setEstimatedDistance(e.target.value)}
                />
              </FieldGroup>
            </div>

            {totalPrice > 0 && (
              <Card className={`p-4 mt-4 ${
                percentageOfBudget > 100 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'
              }`}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Price</p>
                    <p className="text-2xl font-bold text-accent">₹{totalPrice}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Budget Coverage</p>
                    <p className={`text-2xl font-bold ${percentageOfBudget > 100 ? 'text-red-600' : 'text-green-600'}`}>
                      {percentageOfBudget}%
                    </p>
                  </div>
                </div>
                {percentageOfBudget > 100 && (
                  <div className="flex items-center gap-2 mt-3 text-sm text-red-700">
                    <AlertCircle className="w-4 h-4" />
                    Your bid exceeds the user&apos;s budget
                  </div>
                )}
              </Card>
            )}
          </div>

          {/* Message */}
          <FieldGroup>
            <FieldLabel htmlFor="message">Message to User</FieldLabel>
            <Textarea
              id="message"
              placeholder="Tell the user why they should choose your bid (e.g., experience, features, etc.)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-20"
            />
          </FieldGroup>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Submit Bid
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
