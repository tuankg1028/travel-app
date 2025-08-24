// Base Types for Travel App

export interface Location {
  address: string;
  city: string;
  country: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface Price {
  amount: number;
  currency: string;
  period: 'night' | 'month';
}

export interface Rating {
  average: number;
  count: number;
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  joinDate: string;
  responseRate?: number;
  languages: string[];
}

export interface Property {
  id: string;
  title: string;
  location: Location;
  price: Price;
  rating: Rating;
  images: string[];
  amenities: string[];
  description: string;
  propertyType: 'hotel' | 'apartment' | 'villa' | 'house' | 'resort';
  host: Host;
  availability: {
    available: boolean;
    minNights: number;
    maxNights: number;
  };
  features: {
    bedrooms?: number;
    bathrooms?: number;
    guests: number;
    size?: number; // in square meters
  };
  checkInTime?: string;
  checkOutTime?: string;
  policies: {
    cancellation: 'flexible' | 'moderate' | 'strict';
    pets: boolean;
    smoking: boolean;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  dateOfBirth?: string;
  preferences: {
    language: 'en' | 'vi';
    currency: 'USD' | 'VND';
    notifications: boolean;
  };
  favorites: string[]; // Property IDs
  bookings: Booking[];
}

export interface Booking {
  id: string;
  propertyId: string;
  userId: string;
  checkIn: string;
  checkOut: string;
  guests: {
    adults: number;
    children: number;
  };
  totalPrice: number;
  currency: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  createdAt: string;
  specialRequests?: string;
}

export interface SearchFilters {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests: {
    adults: number;
    children: number;
  };
  priceRange: {
    min: number;
    max: number;
  };
  propertyTypes: string[];
  amenities: string[];
  rating: number; // minimum rating
}

export interface Review {
  id: string;
  userId: string;
  propertyId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful?: number;
}

// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  Search: { filters?: Partial<SearchFilters> };
  PropertyDetails: { propertyId: string };
  Booking: { propertyId: string; checkIn: string; checkOut: string; guests: { adults: number; children: number } };
  Profile: undefined;
  Favorites: undefined;
  BookingConfirmation: { bookingId: string };
};

export type BottomTabParamList = {
  HomeTab: undefined;
  SearchTab: undefined;
  FavoritesTab: undefined;
  BookingsTab: undefined;
  ProfileTab: undefined;
};

// Component Props Types
export interface PropertyCardProps {
  property: Property;
  onPress: () => void;
  showFavoriteButton?: boolean;
  compact?: boolean;
}

export interface SearchBarProps {
  onLocationPress: () => void;
  onDatePress: () => void;
  onGuestsPress: () => void;
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: { adults: number; children: number };
}

export interface FilterPanelProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onApply: () => void;
  onReset: () => void;
}