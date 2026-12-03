export type BookCategory =
  | 'Computer Science'
  | 'Engineering'
  | 'Mathematics'
  | 'Physics'
  | 'Chemistry'
  | 'Business'
  | 'Literature'
  | 'Competitive Exams';

export type BookCondition = 'Like New' | 'Good' | 'Fair';

export type AvailabilityStatus = 'Available' | 'Reserved' | 'Exchanged' | 'Sold';

export type UserRole = 'Admin' | 'User';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  edition: string;
  isbn?: string;
  description: string;
  price: number;
  originalPrice?: number;
  condition: BookCondition;
  imageUrl: string;
  sellerName: string;
  sellerEmail: string;
  sellerRole?: UserRole;
  college: string;
  location: string;
  availability: AvailabilityStatus;
  createdAt: string; // ISO string
  isUserListing: boolean;
  exchangeNote?: string;
  popularity: number;
}

export interface StudentProfile {
  name: string;
  email: string;
  role: UserRole;
  college: string;
  department: string;
  yearOfStudy: string;
  bio: string;
  avatarUrl: string;
}

export interface UserSettings {
  defaultMeetupSpot: string;
  showDepartmentOnListings: boolean;
  compactDensity: boolean;
  theme: 'light' | 'dark';
  notifyExchangeRequests: boolean;
  notifyPriceDrops: boolean;
}

export interface NotificationItem {
  id: string;
  actor?: string;
  message: string;
  highlight?: string;
  suffix?: string;
  timeAgo: string;
  read: boolean;
  linkTo: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

export interface BookFormValues {
  title: string;
  author: string;
  category: BookCategory;
  edition: string;
  isbn?: string;
  description: string;
  price: number;
  originalPrice?: number;
  condition: BookCondition;
  imageUrl: string;
  sellerName: string;
  sellerEmail: string;
  college: string;
  location: string;
}

export interface ProfileFormValues {
  name: string;
  email: string;
  role: UserRole;
  college: string;
  department: string;
  yearOfStudy: string;
  bio: string;
  avatarUrl: string;
}
