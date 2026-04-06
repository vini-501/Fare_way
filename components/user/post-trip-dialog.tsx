'use client';

import { useState } from 'react';
import { Trip } from '@/lib/types';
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
import { FieldGroup, FieldLabel } from '@/components/ui/field';

interface PostTripDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddTrip: (trip: Trip) => void;
}

const CITIES = [
  'New Delhi',
  'Mumbai',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Jaipur',
  'Ahmedabad',
  'Mysore',
  'Goa',
  'Lucknow',
];

export default function PostTripDialog({
  open,
  onOpenChange,
  onAddTrip,
}: PostTripDialogProps) {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [departureTime, setDepartureTime] = useState('08:00');
  const [passengers, setPassengers] = useState('1');
  const [luggage, setLuggage] = useState('0');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fromLocation || !toLocation || !departureDate || !budget) {
      alert('Please fill all required fields');
      return;
    }

    const newTrip: Trip = {
      id: `trip-${Date.now()}`,
      userId: localStorage.getItem('userId') || 'user1',
      userName: localStorage.getItem('userName') || 'User',
      fromLocation,
      toLocation,
      departureDate,
      departureTime,
      passengers: parseInt(passengers),
      luggage: parseInt(luggage),
      notes,
      budget: parseInt(budget),
      status: 'open',
      createdAt: new Date().toISOString(),
    };

    onAddTrip(newTrip);
    resetForm();
  };

  const resetForm = () => {
    setFromLocation('');
    setToLocation('');
    setDepartureDate('');
    setDepartureTime('08:00');
    setPassengers('1');
    setLuggage('0');
    setBudget('');
    setNotes('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Post a New Trip</DialogTitle>
          <DialogDescription>
            Fill in your trip details to receive bids from drivers
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FieldGroup>
              <FieldLabel htmlFor="from">From Location *</FieldLabel>
              <Select value={fromLocation} onValueChange={setFromLocation}>
                <SelectTrigger id="from">
                  <SelectValue placeholder="Select starting city" />
                </SelectTrigger>
                <SelectContent>
                  {CITIES.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="to">To Location *</FieldLabel>
              <Select value={toLocation} onValueChange={setToLocation}>
                <SelectTrigger id="to">
                  <SelectValue placeholder="Select destination city" />
                </SelectTrigger>
                <SelectContent>
                  {CITIES.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FieldGroup>
              <FieldLabel htmlFor="date">Departure Date *</FieldLabel>
              <Input
                id="date"
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                required
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="time">Departure Time</FieldLabel>
              <Input
                id="time"
                type="time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
              />
            </FieldGroup>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <FieldGroup>
              <FieldLabel htmlFor="passengers">Passengers *</FieldLabel>
              <Select value={passengers} onValueChange={setPassengers}>
                <SelectTrigger id="passengers">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <SelectItem key={n} value={n.toString()}>
                      {n} Passenger{n > 1 ? 's' : ''}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="luggage">Luggage</FieldLabel>
              <Select value={luggage} onValueChange={setLuggage}>
                <SelectTrigger id="luggage">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <SelectItem key={n} value={n.toString()}>
                      {n === 0 ? 'None' : `${n} Bag${n > 1 ? 's' : ''}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="budget">Budget (₹) *</FieldLabel>
              <Input
                id="budget"
                type="number"
                placeholder="e.g., 2500"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
              />
            </FieldGroup>
          </div>

          <FieldGroup>
            <FieldLabel htmlFor="notes">Additional Notes</FieldLabel>
            <Textarea
              id="notes"
              placeholder="Any special requirements or preferences? (e.g., non-smoking, AC required)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-24"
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
              Post Trip
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
