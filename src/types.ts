export enum Screen {
  HOME = 'home',
  PROFILE = 'profile',
  BOOKING = 'booking',
  APPOINTMENTS = 'appointments',
  REGISTRATION = 'registration',
  LIVE_STREAM = 'live_stream',
}

export interface Appointment {
  id: string;
  clinic: string;
  service: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'completed';
}

export interface LiveSession {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  doctor: string;
  timeInfo: string;
  isLive: boolean;
  viewers?: string;
}

export interface DentalProject {
  id: string;
  title: string;
  price: string;
  unit: string;
  image: string;
  isHot?: boolean;
}
