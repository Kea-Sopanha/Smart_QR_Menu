// Color scheme
export const COLORS = {
  primary: 'lch(92.76% 92.27 98.33 / 0.937)',
  secondary: '#f7931e',
  success: '#28a745',
  danger: '#dc3545',
  warning: '#ffc107',
  info: '#17a2b8',
  light: '#f8f9fa',
  dark: '#343a40',
  white: '#ffffff',
  gray: '#6c757d',
};

// Order statuses
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Payment methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  ONLINE: 'online',
};

// Table statuses
export const TABLE_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  RESERVED: 'reserved',
};

// User roles
export const USER_ROLES = {
  OWNER: 'OWNER',
  STAFF: 'STAFF',
};

// API polling interval (in milliseconds)
export const POLLING_INTERVAL = 3000;

// Categories list
export const CATEGORIES = [
  { id: 1, name: 'Grill' },
  { id: 2, name: 'Fry' },
  { id: 3, name: 'Soup' },
  { id: 4, name: 'Rice' },
  { id: 5, name: 'Fast Food' },
  { id: 6, name: 'Drink' },
  { id: 7, name: 'Beer' },
];
