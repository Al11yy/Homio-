/**
 * HOMIO — Type Definitions
 */

export interface Provider {
  id: string;
  name: string;
  photo: string;
  serviceType: string;
  serviceCategory: ServiceCategory;
  rating: number;
  reviewCount: number;
  distance: string;
  priceRange: string;
  pricePerHour: number;
  isVerified: boolean;
  isTopProvider: boolean;
  isNew: boolean;
  bio: string;
  location: string;
  servicesOffered: string[];
  availability: DayAvailability[];
  reviews: Review[];
  joinedDate: string;
  completedJobs: number;
}

export interface DayAvailability {
  day: string;
  slots: string[];
}

export interface Review {
  id: string;
  userName: string;
  userPhoto: string;
  rating: number;
  comment: string;
  date: string;
  photos?: string[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Booking {
  id: string;
  provider: Provider;
  service: string;
  date: string;
  time: string;
  address: string;
  notes: string;
  status: OrderStatus;
  totalPrice: number;
  platformFee: number;
  paymentMethod: string;
}

export type OrderStatus =
  | 'confirmed'
  | 'provider_on_way'
  | 'provider_arrived'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  location: string;
  savedProviders: string[];
  vouchers: Promo[];
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  discount: string;
  code: string;
  validUntil: string;
  bgColor: string;
}

export interface ChatConversation {
  id: string;
  providerName: string;
  providerPhoto: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

export interface MitraOrder {
  id: string;
  userName: string;
  userPhoto: string;
  service: string;
  location: string;
  date: string;
  time: string;
  price: number;
  status: 'new' | 'ongoing' | 'completed';
}

export interface MitraEarnings {
  today: number;
  thisWeek: number;
  thisMonth: number;
  totalJobs: number;
  completionRate: number;
}
