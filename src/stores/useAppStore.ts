import { create } from 'zustand';
import { User, Property, Booking, SearchFilters } from '../types';
import MockDataService from '../services/mockData';

interface AppState {
  // User state
  user: User | null;
  isUserLoading: boolean;
  
  // Properties state
  properties: Property[];
  isPropertiesLoading: boolean;
  favoriteProperties: Property[];
  
  // Search state
  searchQuery: string;
  searchResults: Property[];
  isSearching: boolean;
  searchFilters: SearchFilters;
  
  // Booking state
  bookings: Booking[];
  isBookingsLoading: boolean;
  
  // Actions
  fetchUser: () => Promise<void>;
  fetchProperties: () => Promise<void>;
  searchProperties: (query: string, filters?: Partial<SearchFilters>) => Promise<void>;
  toggleFavorite: (propertyId: string) => Promise<void>;
  fetchBookings: () => Promise<void>;
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => Promise<Booking>;
  setSearchQuery: (query: string) => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  clearSearchResults: () => void;
}

const defaultSearchFilters: SearchFilters = {
  guests: { adults: 2, children: 0 },
  priceRange: { min: 0, max: 10000000 }, // 10M VND
  propertyTypes: [],
  amenities: [],
  rating: 0,
};

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  user: null,
  isUserLoading: false,
  properties: [],
  isPropertiesLoading: false,
  favoriteProperties: [],
  searchQuery: '',
  searchResults: [],
  isSearching: false,
  searchFilters: defaultSearchFilters,
  bookings: [],
  isBookingsLoading: false,

  // Actions
  fetchUser: async () => {
    set({ isUserLoading: true });
    try {
      const user = await MockDataService.getUser();
      set({ user, isUserLoading: false });
      
      // Fetch favorite properties
      const allProperties = await MockDataService.getProperties();
      const favoriteProperties = allProperties.filter(p => user.favorites.includes(p.id));
      set({ favoriteProperties });
    } catch (error) {
      console.error('Error fetching user:', error);
      set({ isUserLoading: false });
    }
  },

  fetchProperties: async () => {
    set({ isPropertiesLoading: true });
    try {
      const properties = await MockDataService.getProperties();
      set({ properties, isPropertiesLoading: false });
    } catch (error) {
      console.error('Error fetching properties:', error);
      set({ isPropertiesLoading: false });
    }
  },

  searchProperties: async (query: string, filters?: Partial<SearchFilters>) => {
    set({ isSearching: true, searchQuery: query });
    
    // Update filters if provided
    if (filters) {
      set((state) => ({
        searchFilters: { ...state.searchFilters, ...filters }
      }));
    }
    
    try {
      const currentFilters = get().searchFilters;
      const searchResults = await MockDataService.searchProperties(
        query,
        { ...currentFilters, ...filters }
      );
      set({ searchResults, isSearching: false });
    } catch (error) {
      console.error('Error searching properties:', error);
      set({ isSearching: false });
    }
  },

  toggleFavorite: async (propertyId: string) => {
    try {
      const updatedFavorites = await MockDataService.updateUserFavorites(propertyId);
      
      // Update user favorites
      set((state) => ({
        user: state.user ? { ...state.user, favorites: updatedFavorites } : null
      }));
      
      // Update favorite properties list
      const allProperties = get().properties.length > 0 ? get().properties : await MockDataService.getProperties();
      const favoriteProperties = allProperties.filter(p => updatedFavorites.includes(p.id));
      set({ favoriteProperties });
      
      if (get().properties.length === 0) {
        set({ properties: allProperties });
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  },

  fetchBookings: async () => {
    set({ isBookingsLoading: true });
    try {
      const bookings = await MockDataService.getBookings();
      set({ bookings, isBookingsLoading: false });
    } catch (error) {
      console.error('Error fetching bookings:', error);
      set({ isBookingsLoading: false });
    }
  },

  createBooking: async (bookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    try {
      const newBooking = await MockDataService.createBooking(bookingData);
      set((state) => ({
        bookings: [newBooking, ...state.bookings]
      }));
      return newBooking;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setSearchFilters: (filters: Partial<SearchFilters>) => {
    set((state) => ({
      searchFilters: { ...state.searchFilters, ...filters }
    }));
  },

  clearSearchResults: () => {
    set({ searchResults: [], searchQuery: '', searchFilters: defaultSearchFilters });
  },
}));