export interface Event {
  id: number;
  title: string;        // Match: Nairobi Tech Summit
  location: string;    
  description: string;  
  date: string;         
  total_seats: number;
  created_at?: string;
}

export interface Seat {
  id: number;
  event_id: number;
  seat_number: string;
  status: 'available' | 'reserved' | 'booked';
  price: number;        
  version: number; 
}

export interface Reservation {
  id: number;
  seat_id: number;
  user_id: string;
  expires_at: string;
  created_at?: string;
  updated_at?: string;
}

// Industry Standard: Export a "Create" type that doesn't require an ID
// This is what your Frontend will send to your Backend
export type CreateReservationDTO = Omit<Reservation, 'id' | 'created_at' | 'updated_at'>;