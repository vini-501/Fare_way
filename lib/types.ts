export type UserRole = 'user' | 'driver';

export interface Trip {
  id: string;
  userId: string;
  userName: string;
  fromLocation: string;
  toLocation: string;
  departureDate: string;
  departureTime: string;
  passengers: number;
  luggage: number;
  notes: string;
  budget: number;
  status: 'open' | 'assigned' | 'completed' | 'cancelled';
  createdAt: string;
  selectedBidId?: string;
}

export interface Bid {
  id: string;
  tripId: string;
  driverId: string;
  driverName: string;
  vehicleType: string;
  vehicleRegistration: string;
  pricePerPassenger: number;
  totalPrice: number;
  estimatedDuration: string;
  estimatedDistance: string;
  driverRating: number;
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled';
  createdAt: string;
  message: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  rating?: number;
  totalRides?: number;
}
