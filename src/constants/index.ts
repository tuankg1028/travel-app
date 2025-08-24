// App Constants

// Colors
export const Colors = {
  // Primary Colors
  primary: '#00AA6C',
  primaryDark: '#008F5B',
  primaryLight: '#33BB85',
  
  // Secondary Colors
  secondary: '#FF6B35',
  secondaryDark: '#E55A2B',
  secondaryLight: '#FF8A5C',
  
  // Neutral Colors
  background: '#FFFFFF',
  surface: '#F8F9FA',
  card: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#6C757D',
  textLight: '#ADB5BD',
  border: '#DEE2E6',
  divider: '#E9ECEF',
  
  // Status Colors
  success: '#28A745',
  warning: '#FFC107',
  error: '#DC3545',
  info: '#17A2B8',
  
  // Accent Colors
  star: '#FFD700',
  heart: '#FF3B30',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.2)',
} as const;

// Typography
export const Typography = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

// Spacing
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const;

// Border Radius
export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

// Screen Dimensions (these would be set dynamically in real app)
export const Screen = {
  width: 375, // Default iPhone width
  height: 812, // Default iPhone height
} as const;

// Animation Durations
export const Animation = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

// API Endpoints (Mock)
export const API = {
  baseURL: 'https://api.travelapp.com',
  endpoints: {
    properties: '/properties',
    search: '/search',
    bookings: '/bookings',
    users: '/users',
    reviews: '/reviews',
  },
} as const;

// App Configuration
export const Config = {
  defaultCurrency: 'VND',
  defaultLanguage: 'vi',
  itemsPerPage: 20,
  maxGuestCount: 16,
  maxChildrenCount: 8,
  minSearchLength: 2,
} as const;

// Vietnamese Translations
export const Translations = {
  vi: {
    common: {
      search: 'Tìm kiếm',
      filter: 'Bộ lọc',
      reset: 'Đặt lại',
      apply: 'Áp dụng',
      cancel: 'Hủy',
      confirm: 'Xác nhận',
      save: 'Lưu',
      delete: 'Xóa',
      edit: 'Chỉnh sửa',
      loading: 'Đang tải...',
      error: 'Có lỗi xảy ra',
      retry: 'Thử lại',
      noResults: 'Không có kết quả',
    },
    home: {
      title: 'Khám phá',
      searchPlaceholder: 'Tìm địa điểm',
      featured: 'Nổi bật',
      popular: 'Phổ biến',
      nearYou: 'Gần bạn',
    },
    property: {
      details: 'Chi tiết',
      amenities: 'Tiện nghi',
      reviews: 'Đánh giá',
      host: 'Chủ nhà',
      booking: 'Đặt phòng',
      checkIn: 'Nhận phòng',
      checkOut: 'Trả phòng',
      guests: 'Khách',
      nights: 'đêm',
      adults: 'Người lớn',
      children: 'Trẻ em',
    },
    booking: {
      confirmation: 'Xác nhận đặt phòng',
      summary: 'Tóm tắt',
      total: 'Tổng cộng',
      payNow: 'Thanh toán ngay',
      payLater: 'Thanh toán sau',
    },
  },
  en: {
    common: {
      search: 'Search',
      filter: 'Filter',
      reset: 'Reset',
      apply: 'Apply',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      loading: 'Loading...',
      error: 'An error occurred',
      retry: 'Retry',
      noResults: 'No results found',
    },
    home: {
      title: 'Explore',
      searchPlaceholder: 'Search destinations',
      featured: 'Featured',
      popular: 'Popular',
      nearYou: 'Near you',
    },
    property: {
      details: 'Details',
      amenities: 'Amenities',
      reviews: 'Reviews',
      host: 'Host',
      booking: 'Book',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      guests: 'Guests',
      nights: 'nights',
      adults: 'Adults',
      children: 'Children',
    },
    booking: {
      confirmation: 'Booking Confirmation',
      summary: 'Summary',
      total: 'Total',
      payNow: 'Pay Now',
      payLater: 'Pay Later',
    },
  },
} as const;

// Property Amenities
export const Amenities = [
  { id: 'wifi', icon: 'wifi', label: 'WiFi' },
  { id: 'ac', icon: 'snowflake-o', label: 'Điều hòa' },
  { id: 'pool', icon: 'tint', label: 'Hồ bơi' },
  { id: 'gym', icon: 'dumbbell', label: 'Phòng gym' },
  { id: 'parking', icon: 'car', label: 'Bãi đỗ xe' },
  { id: 'kitchen', icon: 'cutlery', label: 'Nhà bếp' },
  { id: 'washer', icon: 'refresh', label: 'Máy giặt' },
  { id: 'tv', icon: 'television', label: 'TV' },
  { id: 'pets', icon: 'paw', label: 'Cho phép thú cưng' },
  { id: 'smoking', icon: 'smoking', label: 'Cho phép hút thuốc' },
] as const;

// Property Types
export const PropertyTypes = [
  { id: 'hotel', label: 'Khách sạn', icon: 'hotel' },
  { id: 'apartment', label: 'Căn hộ', icon: 'building' },
  { id: 'villa', label: 'Biệt thự', icon: 'home' },
  { id: 'house', label: 'Nhà riêng', icon: 'house' },
  { id: 'resort', label: 'Resort', icon: 'tree' },
] as const;