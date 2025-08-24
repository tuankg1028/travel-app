import { Property, User, Booking, Review } from '../types';

// Mock Property Data
export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Khách sạn View Biển Nha Trang',
    location: {
      address: '2 Tran Hung Dao Street',
      city: 'Nha Trang',
      country: 'Vietnam',
      coordinates: { latitude: 12.2388, longitude: 109.1967 },
    },
    price: { amount: 850000, currency: 'VND', period: 'night' },
    rating: { average: 4.5, count: 127 },
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    ],
    amenities: ['wifi', 'ac', 'pool', 'gym', 'parking'],
    description: 'Khách sạn 4 sao với view biển tuyệt đẹp, nằm ngay trung tâm thành phố Nha Trang. Phòng ốc hiện đại, đầy đủ tiện nghi.',
    propertyType: 'hotel',
    host: {
      id: 'h1',
      name: 'Nguyễn Văn A',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      verified: true,
      joinDate: '2020-01-15',
      responseRate: 98,
      languages: ['vi', 'en'],
    },
    availability: { available: true, minNights: 1, maxNights: 30 },
    features: { bedrooms: 1, bathrooms: 1, guests: 2, size: 35 },
    checkInTime: '15:00',
    checkOutTime: '11:00',
    policies: { cancellation: 'flexible', pets: false, smoking: false },
  },
  {
    id: '2',
    title: 'Căn hộ cao cấp Landmark 81',
    location: {
      address: 'Vinhomes Central Park',
      city: 'Ho Chi Minh City',
      country: 'Vietnam',
      coordinates: { latitude: 10.7953, longitude: 106.7214 },
    },
    price: { amount: 1200000, currency: 'VND', period: 'night' },
    rating: { average: 4.8, count: 89 },
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
    ],
    amenities: ['wifi', 'ac', 'pool', 'gym', 'parking', 'kitchen'],
    description: 'Căn hộ sang trọng với view sông Sài Gòn, đầy đủ tiện nghi hiện đại. Vị trí đắc địa ngay trung tâm quận 1.',
    propertyType: 'apartment',
    host: {
      id: 'h2',
      name: 'Trần Thị B',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
      verified: true,
      joinDate: '2019-03-20',
      responseRate: 100,
      languages: ['vi', 'en', 'ko'],
    },
    availability: { available: true, minNights: 2, maxNights: 30 },
    features: { bedrooms: 2, bathrooms: 2, guests: 4, size: 80 },
    checkInTime: '14:00',
    checkOutTime: '12:00',
    policies: { cancellation: 'moderate', pets: true, smoking: false },
  },
  {
    id: '3',
    title: 'Biệt thự view núi Đà Lạt',
    location: {
      address: '123 Tran Hung Dao',
      city: 'Da Lat',
      country: 'Vietnam',
      coordinates: { latitude: 11.9404, longitude: 108.4583 },
    },
    price: { amount: 2500000, currency: 'VND', period: 'night' },
    rating: { average: 4.9, count: 45 },
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    ],
    amenities: ['wifi', 'kitchen', 'parking', 'tv', 'washer'],
    description: 'Biệt thự đẹp với view núi non hùng vĩ, không khí trong lành. Thích hợp cho gia đình và nhóm bạn nghỉ dưỡng.',
    propertyType: 'villa',
    host: {
      id: 'h3',
      name: 'Lê Văn C',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      verified: true,
      joinDate: '2021-07-10',
      responseRate: 95,
      languages: ['vi'],
    },
    availability: { available: true, minNights: 2, maxNights: 14 },
    features: { bedrooms: 3, bathrooms: 2, guests: 6, size: 150 },
    checkInTime: '15:00',
    checkOutTime: '11:00',
    policies: { cancellation: 'strict', pets: true, smoking: false },
  },
  {
    id: '4',
    title: 'Resort 5 sao Phú Quốc',
    location: {
      address: 'Ong Lang Beach',
      city: 'Phu Quoc',
      country: 'Vietnam',
      coordinates: { latitude: 10.2899, longitude: 103.9840 },
    },
    price: { amount: 3500000, currency: 'VND', period: 'night' },
    rating: { average: 4.7, count: 203 },
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
    ],
    amenities: ['wifi', 'ac', 'pool', 'gym', 'parking', 'tv'],
    description: 'Resort 5 sao sang trọng bên bãi biển Ông Lang, dịch vụ hoàn hảo và view biển tuyệt đẹp.',
    propertyType: 'resort',
    host: {
      id: 'h4',
      name: 'Phạm Thị D',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      verified: true,
      joinDate: '2018-11-25',
      responseRate: 99,
      languages: ['vi', 'en', 'fr'],
    },
    availability: { available: true, minNights: 3, maxNights: 21 },
    features: { bedrooms: 1, bathrooms: 1, guests: 2, size: 45 },
    checkInTime: '15:00',
    checkOutTime: '12:00',
    policies: { cancellation: 'moderate', pets: false, smoking: false },
  },
  {
    id: '5',
    title: 'Nhà gỗ truyền thống Hội An',
    location: {
      address: '456 Nguyen Thai Hoc',
      city: 'Hoi An',
      country: 'Vietnam',
      coordinates: { latitude: 15.8801, longitude: 108.3380 },
    },
    price: { amount: 950000, currency: 'VND', period: 'night' },
    rating: { average: 4.6, count: 78 },
    images: [
      'https://images.unsplash.com/photo-1571770095004-6b61b1cf308a?w=800',
      'https://images.unsplash.com/photo-1555854877-bab0e942b2ac?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    ],
    amenities: ['wifi', 'ac', 'kitchen', 'tv'],
    description: 'Nhà gỗ truyền thống giữa lòng phố cổ Hội An, mang đậm nét văn hóa Việt Nam xưa.',
    propertyType: 'house',
    host: {
      id: 'h5',
      name: 'Hoàng Văn E',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      verified: false,
      joinDate: '2022-02-14',
      responseRate: 87,
      languages: ['vi', 'en'],
    },
    availability: { available: true, minNights: 1, maxNights: 7 },
    features: { bedrooms: 2, bathrooms: 1, guests: 4, size: 60 },
    checkInTime: '14:00',
    checkOutTime: '11:00',
    policies: { cancellation: 'flexible', pets: false, smoking: false },
  },
];

// Mock User Data
export const mockUser: User = {
  id: 'u1',
  name: 'Nguyễn Thanh Tuấn',
  email: 'thanhtuan@example.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
  phone: '+84 901 234 567',
  dateOfBirth: '1990-05-15',
  preferences: {
    language: 'vi',
    currency: 'VND',
    notifications: true,
  },
  favorites: ['1', '3'], // Property IDs
  bookings: [],
};

// Mock Bookings Data
export const mockBookings: Booking[] = [
  {
    id: 'b1',
    propertyId: '1',
    userId: 'u1',
    checkIn: '2025-09-15',
    checkOut: '2025-09-18',
    guests: { adults: 2, children: 0 },
    totalPrice: 2550000,
    currency: 'VND',
    status: 'confirmed',
    createdAt: '2025-08-20T10:30:00Z',
    specialRequests: 'Tầng cao, view biển',
  },
  {
    id: 'b2',
    propertyId: '3',
    userId: 'u1',
    checkIn: '2025-10-01',
    checkOut: '2025-10-03',
    guests: { adults: 4, children: 2 },
    totalPrice: 5000000,
    currency: 'VND',
    status: 'pending',
    createdAt: '2025-08-22T14:15:00Z',
  },
];

// Mock Reviews Data
export const mockReviews: Review[] = [
  {
    id: 'r1',
    userId: 'u2',
    propertyId: '1',
    userName: 'Trần Minh',
    userAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100',
    rating: 5,
    comment: 'Khách sạn rất đẹp, view biển tuyệt vời. Nhân viên phục vụ tận tình. Sẽ quay lại lần sau.',
    createdAt: '2025-08-10T16:20:00Z',
    helpful: 12,
  },
  {
    id: 'r2',
    userId: 'u3',
    propertyId: '1',
    userName: 'Lê Thị Hoa',
    userAvatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100',
    rating: 4,
    comment: 'Phòng sạch sẽ, tiện nghi đầy đủ. Vị trí thuận tiện để đi chơi. Giá cả hợp lý.',
    createdAt: '2025-08-05T09:45:00Z',
    helpful: 8,
  },
  {
    id: 'r3',
    userId: 'u4',
    propertyId: '2',
    userName: 'Phạm Đức Nam',
    userAvatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100',
    rating: 5,
    comment: 'Căn hộ sang trọng, view đẹp nhìn ra sông. Chủ nhà thân thiện và hỗ trợ nhiệt tình.',
    createdAt: '2025-08-01T20:30:00Z',
    helpful: 15,
  },
];

// Mock Data Service Functions
export class MockDataService {
  // Properties
  static getProperties(): Promise<Property[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockProperties), 1000);
    });
  }

  static getProperty(id: string): Promise<Property | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const property = mockProperties.find(p => p.id === id);
        resolve(property || null);
      }, 500);
    });
  }

  static searchProperties(query: string, filters?: any): Promise<Property[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let results = mockProperties;
        
        if (query) {
          const queryLower = query.toLowerCase();
          results = results.filter(property => 
            property.title.toLowerCase().includes(queryLower) ||
            property.location.city.toLowerCase().includes(queryLower) ||
            property.location.address.toLowerCase().includes(queryLower)
          );
        }

        // Apply filters if provided
        if (filters) {
          if (filters.priceRange) {
            results = results.filter(p => 
              p.price.amount >= filters.priceRange.min && 
              p.price.amount <= filters.priceRange.max
            );
          }
          
          if (filters.propertyTypes && filters.propertyTypes.length > 0) {
            results = results.filter(p => filters.propertyTypes.includes(p.propertyType));
          }
          
          if (filters.amenities && filters.amenities.length > 0) {
            results = results.filter(p => 
              filters.amenities.some((amenity: string) => p.amenities.includes(amenity))
            );
          }
          
          if (filters.rating) {
            results = results.filter(p => p.rating.average >= filters.rating);
          }
        }

        resolve(results);
      }, 800);
    });
  }

  // User
  static getUser(): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUser), 300);
    });
  }

  static updateUserFavorites(propertyId: string): Promise<string[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockUser.favorites.indexOf(propertyId);
        if (index > -1) {
          mockUser.favorites.splice(index, 1);
        } else {
          mockUser.favorites.push(propertyId);
        }
        resolve([...mockUser.favorites]);
      }, 300);
    });
  }

  // Bookings
  static getBookings(): Promise<Booking[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockBookings), 500);
    });
  }

  static createBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newBooking: Booking = {
          ...booking,
          id: `b${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        mockBookings.push(newBooking);
        resolve(newBooking);
      }, 1000);
    });
  }

  // Reviews
  static getReviews(propertyId: string): Promise<Review[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const reviews = mockReviews.filter(r => r.propertyId === propertyId);
        resolve(reviews);
      }, 400);
    });
  }
}

export default MockDataService;