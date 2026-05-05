// Format price to currency
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

// Format date to readable format
export const formatDate = (date) => {
  return new Date(date).toLocaleString();
};

// Get status badge color
export const getStatusColor = (status) => {
  switch (status) {
    case 'pending':
      return '#ffc107';
    case 'confirmed':
      return '#17a2b8';
    case 'preparing':
      return '#007bff';
    case 'ready':
      return '#28a745';
    case 'completed':
      return '#6c757d';
    case 'cancelled':
      return '#dc3545';
    default:
      return '#6c757d';
  }
};

// Get status badge text
export const getStatusText = (status) => {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'confirmed':
      return 'Confirmed';
    case 'preparing':
      return 'Preparing';
    case 'ready':
      return 'Ready';
    case 'completed':
      return 'Completed';
    case 'cancelled':
      return 'Cancelled';
    default:
      return status;
  }
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Get table status color
export const getTableStatusColor = (status) => {
  switch (status) {
    case 'available':
      return '#28a745';
    case 'occupied':
      return '#dc3545';
    case 'reserved':
      return '#ffc107';
    default:
      return '#6c757d';
  }
};

// Generate order number
export const generateOrderNumber = () => {
  return `ORD-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
};
