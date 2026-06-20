export const SITE_CONFIG = {
  name: 'Aarshadhaatu',
  tagline: 'Ancient Wisdom. Modern Wellness.',
  description: 'Premium Ayurvedic solutions crafted for modern wellness and holistic living.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  email: 'hello@aarshadhaatu.com',
  phone: '+91 98765 43210',
  address: 'Hyderabad, Telangana, India',
};

export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 99;

export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export const PAYMENT_METHODS = [
  { id: 'razorpay', label: 'Razorpay (Cards, UPI, Netbanking, Wallets)' },
  { id: 'cod', label: 'Cash on Delivery' },
];

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/aarshadhaatu',
  facebook: 'https://facebook.com/aarshadhaatu',
  twitter: 'https://twitter.com/aarshadhaatu',
  youtube: 'https://youtube.com/@aarshadhaatu',
};
