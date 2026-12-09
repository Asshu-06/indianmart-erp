// IndianMart – Customer Store Mock Data
// Uses same products/categories from mockData.ts as the single source of truth
import type { Address, StoreOrder, Payment } from '../types/shop';
import { products, categories } from './mockData';

export { products, categories };

// ── Product emoji map (for display without images) ────────
export const PRODUCT_EMOJI: Record<string, string> = {
  'cat-1': '🌾', 'cat-2': '🌾', 'cat-3': '🫘', 'cat-4': '🌶️',
  'cat-5': '🫙', 'cat-6': '📦', 'cat-7': '🍪', 'cat-8': '🥛',
  'cat-9': '🧴', 'cat-10': '🥜',
};

// ── Category banner configs ───────────────────────────────
export const CATEGORY_BANNERS = [
  { id: 'cat-1', emoji: '🌾', color: '#FFF4DC', border: '#E5A02B', label: 'Rice & Grains' },
  { id: 'cat-2', emoji: '🌾', color: '#fff3e0', border: '#ff9800', label: 'Flour & Atta' },
  { id: 'cat-3', emoji: '🫘', color: '#e8f5e9', border: '#66bb6a', label: 'Pulses & Dals' },
  { id: 'cat-4', emoji: '🌶️', color: '#fce4ec', border: '#ef5350', label: 'Spices' },
  { id: 'cat-5', emoji: '🫙',  color: '#fff8e1', border: '#ffc107', label: 'Cooking Oil' },
  { id: 'cat-6', emoji: '📦', color: '#e3f2fd', border: '#42a5f5', label: 'Packaged Foods' },
  { id: 'cat-7', emoji: '🍪', color: '#fbe9e7', border: '#ff7043', label: 'Snacks' },
  { id: 'cat-8', emoji: '🥛', color: '#e8eaf6', border: '#7986cb', label: 'Dairy' },
  { id: 'cat-9', emoji: '🧴', color: '#e0f2f1', border: '#26a69a', label: 'Household' },
  { id: 'cat-10', emoji: '🥜', color: '#efebe9', border: '#8d6e63', label: 'Dry Fruits' },
];

// ── Promotional banners ───────────────────────────────────
export const PROMO_BANNERS = [
  {
    id: 'b1',
    title: 'Fresh Arrivals',
    subtitle: 'Premium Basmati Rice — now in stock',
    cta: 'Shop Now',
    emoji: '🌾',
    categoryId: 'cat-1',
    bg: 'linear-gradient(135deg, #513B28 0%, #302A24 100%)',
    textColor: '#FFFAF0',
    accentColor: '#E5A02B',
  },
  {
    id: 'b2',
    title: 'Festival Special',
    subtitle: 'Premium Cashews & Dry Fruits — perfect for gifting',
    cta: 'View Offers',
    emoji: '🥜',
    categoryId: 'cat-10',
    bg: 'linear-gradient(135deg, #C98219 0%, #E5A02B 100%)',
    textColor: '#FFFAF0',
    accentColor: '#fff',
  },
  {
    id: 'b3',
    title: 'Daily Essentials',
    subtitle: 'Spices, flours & cooking oils — delivered to your door',
    cta: 'Order Now',
    emoji: '🌶️',
    categoryId: 'cat-4',
    bg: 'linear-gradient(135deg, #78845A 0%, #4a5a30 100%)',
    textColor: '#FFFAF0',
    accentColor: '#F1C66A',
  },
];

// ── Mock logged-in customer ───────────────────────────────
export const MOCK_CUSTOMER = {
  id: 'shop-cust-1',
  name: 'Priya Sharma',
  email: 'priya.sharma@gmail.com',
  phone: '9876543210',
  createdAt: '2024-03-01T10:00:00Z',
};

// ── Mock addresses ────────────────────────────────────────
export const mockAddresses: Address[] = [
  {
    id: 'addr-1',
    customerId: 'shop-cust-1',
    label: 'Home',
    recipientName: 'Priya Sharma',
    phone: '9876543210',
    line1: '45, Sector 15, Rohini',
    line2: 'Near Metro Station',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110085',
    isDefault: true,
  },
  {
    id: 'addr-2',
    customerId: 'shop-cust-1',
    label: 'Work',
    recipientName: 'Priya Sharma',
    phone: '9876543210',
    line1: 'Block B, Connaught Place',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001',
    isDefault: false,
  },
];

// ── Mock store orders ─────────────────────────────────────
export const mockStoreOrders: StoreOrder[] = [
  {
    id: 'so-001',
    orderNumber: 'IM-2024-100234',
    customerId: 'shop-cust-1',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@gmail.com',
    customerPhone: '9876543210',
    deliveryAddress: mockAddresses[0],
    items: [
      {
        id: 'soi-1', productId: 'prod-1', productName: 'Basmati Rice Premium',
        brand: 'India Gate', unit: 'kg', quantity: 5,
        unitPrice: 110, gstPercent: 5, gstAmount: 27.5, total: 577.5,
        imageEmoji: '🌾',
      },
      {
        id: 'soi-2', productId: 'prod-4', productName: 'MDH Garam Masala',
        brand: 'MDH', unit: 'pcs', quantity: 2,
        unitPrice: 65, gstPercent: 5, gstAmount: 6.5, total: 136.5,
        imageEmoji: '🌶️',
      },
    ],
    subtotal: 680, deliveryFee: 40, discount: 0, gstAmount: 34,
    total: 754,
    paymentMethod: 'upi', paymentStatus: 'paid',
    status: 'delivered',
    statusHistory: [
      { status: 'pending',   timestamp: '2024-11-05T09:00:00Z', changedBy: 'system' },
      { status: 'confirmed', timestamp: '2024-11-05T09:30:00Z', changedBy: 'admin' },
      { status: 'processing',timestamp: '2024-11-05T11:00:00Z', changedBy: 'admin' },
      { status: 'ready_for_delivery', timestamp: '2024-11-06T08:00:00Z', changedBy: 'admin' },
      { status: 'out_for_delivery',   timestamp: '2024-11-06T10:00:00Z', changedBy: 'admin' },
      { status: 'delivered', timestamp: '2024-11-07T14:30:00Z', changedBy: 'system' },
    ],
    trackingId: 'TRK9876501',
    estimatedDelivery: '2024-11-07',
    createdAt: '2024-11-05T09:00:00Z', updatedAt: '2024-11-07T14:30:00Z',
  },
  {
    id: 'so-002',
    orderNumber: 'IM-2024-100301',
    customerId: 'shop-cust-1',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@gmail.com',
    customerPhone: '9876543210',
    deliveryAddress: mockAddresses[0],
    items: [
      {
        id: 'soi-3', productId: 'prod-10', productName: 'Premium Cashews W240',
        brand: 'Farmley', unit: 'kg', quantity: 1,
        unitPrice: 750, gstPercent: 5, gstAmount: 37.5, total: 787.5,
        imageEmoji: '🥜',
      },
      {
        id: 'soi-4', productId: 'prod-9', productName: 'Surf Excel Matic',
        brand: 'Surf Excel', unit: 'pcs', quantity: 2,
        unitPrice: 220, gstPercent: 18, gstAmount: 79.2, total: 519.2,
        imageEmoji: '🧴',
      },
    ],
    subtotal: 1190, deliveryFee: 0, discount: 100, gstAmount: 116.7,
    total: 1206.7,
    paymentMethod: 'card', paymentStatus: 'paid',
    status: 'processing',
    statusHistory: [
      { status: 'pending',   timestamp: '2024-11-09T14:00:00Z', changedBy: 'system' },
      { status: 'confirmed', timestamp: '2024-11-09T15:00:00Z', changedBy: 'admin' },
      { status: 'processing',timestamp: '2024-11-10T09:00:00Z', changedBy: 'admin' },
    ],
    estimatedDelivery: '2024-11-13',
    createdAt: '2024-11-09T14:00:00Z', updatedAt: '2024-11-10T09:00:00Z',
  },
  {
    id: 'so-003',
    orderNumber: 'IM-2024-100398',
    customerId: 'shop-cust-1',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@gmail.com',
    customerPhone: '9876543210',
    deliveryAddress: mockAddresses[1],
    items: [
      {
        id: 'soi-5', productId: 'prod-6', productName: 'Maggi 2-Minute Noodles',
        brand: 'Maggi', unit: 'pcs', quantity: 12,
        unitPrice: 15, gstPercent: 12, gstAmount: 20.16, total: 201.6,
        imageEmoji: '📦',
      },
      {
        id: 'soi-6', productId: 'prod-15', productName: 'Parle-G Glucose Biscuits',
        brand: 'Parle', unit: 'pcs', quantity: 6,
        unitPrice: 10, gstPercent: 12, gstAmount: 6.72, total: 67.2,
        imageEmoji: '🍪',
      },
    ],
    subtotal: 258, deliveryFee: 40, discount: 0, gstAmount: 30.72,
    total: 328.72,
    paymentMethod: 'upi', paymentStatus: 'pending',
    status: 'payment_pending',
    statusHistory: [
      { status: 'payment_pending', timestamp: '2024-11-10T18:00:00Z', changedBy: 'system' },
    ],
    createdAt: '2024-11-10T18:00:00Z', updatedAt: '2024-11-10T18:00:00Z',
  },
];

// ── Mock payments ─────────────────────────────────────────
export const mockPayments: Payment[] = [
  {
    id: 'pay-001', orderId: 'so-001', orderNumber: 'IM-2024-100234',
    method: 'upi', status: 'paid', amount: 754,
    transactionId: 'UPI2411050001', verifiedAt: '2024-11-05T09:05:00Z',
    verifiedBy: 'system', createdAt: '2024-11-05T09:00:00Z',
  },
  {
    id: 'pay-002', orderId: 'so-002', orderNumber: 'IM-2024-100301',
    method: 'card', status: 'paid', amount: 1206.7,
    transactionId: 'CARD2411090002', verifiedAt: '2024-11-09T14:02:00Z',
    verifiedBy: 'system', createdAt: '2024-11-09T14:00:00Z',
  },
  {
    id: 'pay-003', orderId: 'so-003', orderNumber: 'IM-2024-100398',
    method: 'upi', status: 'pending', amount: 328.72,
    createdAt: '2024-11-10T18:00:00Z',
  },
];

// ── All store orders for admin (combine with existing onlineOrders) ──
export const ALL_ADMIN_STORE_ORDERS: StoreOrder[] = [
  ...mockStoreOrders,
  // Additional orders for admin dashboard variety
  {
    id: 'so-004',
    orderNumber: 'IM-2024-100412',
    customerId: 'cust-7',
    customerName: 'Srinivas Reddy',
    customerEmail: 'srinivas@gmail.com',
    customerPhone: '9219876543',
    deliveryAddress: {
      id: 'addr-3', customerId: 'cust-7', label: 'Home',
      recipientName: 'Srinivas Reddy', phone: '9219876543',
      line1: '89, Banjara Hills', city: 'Hyderabad', state: 'Telangana',
      pincode: '500034', isDefault: true,
    },
    items: [
      { id: 'soi-7', productId: 'prod-13', productName: 'Sona Masoori Rice', brand: 'Sri Lalitha', unit: 'kg', quantity: 25, unitPrice: 70, gstPercent: 5, gstAmount: 87.5, total: 1837.5, imageEmoji: '🌾' },
      { id: 'soi-8', productId: 'prod-11', productName: 'Chana Dal', brand: 'Tata Sampann', unit: 'kg', quantity: 5, unitPrice: 85, gstPercent: 5, gstAmount: 21.25, total: 446.25, imageEmoji: '🫘' },
    ],
    subtotal: 2075, deliveryFee: 60, discount: 100, gstAmount: 103.75,
    total: 2138.75,
    paymentMethod: 'upi', paymentStatus: 'paid',
    status: 'confirmed',
    statusHistory: [
      { status: 'pending',   timestamp: '2024-11-10T08:00:00Z', changedBy: 'system' },
      { status: 'confirmed', timestamp: '2024-11-10T09:00:00Z', changedBy: 'admin' },
    ],
    estimatedDelivery: '2024-11-14',
    createdAt: '2024-11-10T08:00:00Z', updatedAt: '2024-11-10T09:00:00Z',
  },
  {
    id: 'so-005',
    orderNumber: 'IM-2024-100445',
    customerId: 'cust-8',
    customerName: 'Fatima Zaidi',
    customerEmail: 'fatima@gmail.com',
    customerPhone: '9109876542',
    deliveryAddress: {
      id: 'addr-4', customerId: 'cust-8', label: 'Home',
      recipientName: 'Fatima Zaidi', phone: '9109876542',
      line1: 'C-5, New Friends Colony', city: 'New Delhi', state: 'Delhi',
      pincode: '110025', isDefault: true,
    },
    items: [
      { id: 'soi-9', productId: 'prod-2', productName: 'Whole Wheat Atta', brand: 'Aashirvaad', unit: 'kg', quantity: 10, unitPrice: 50, gstPercent: 0, gstAmount: 0, total: 500, imageEmoji: '🌾' },
      { id: 'soi-10', productId: 'prod-5', productName: 'Fortune Sunflower Oil', brand: 'Fortune', unit: 'ltr', quantity: 2, unitPrice: 145, gstPercent: 5, gstAmount: 14.5, total: 304.5, imageEmoji: '🫙' },
    ],
    subtotal: 790, deliveryFee: 40, discount: 0, gstAmount: 14.5,
    total: 844.5,
    paymentMethod: 'cash', paymentStatus: 'pending',
    status: 'pending',
    statusHistory: [
      { status: 'pending', timestamp: '2024-11-10T17:30:00Z', changedBy: 'system' },
    ],
    createdAt: '2024-11-10T17:30:00Z', updatedAt: '2024-11-10T17:30:00Z',
  },
  {
    id: 'so-006',
    orderNumber: 'IM-2024-100389',
    customerId: 'cust-2',
    customerName: 'Rajesh Kumar',
    customerEmail: 'rajesh.kumar@gmail.com',
    customerPhone: '9765432108',
    deliveryAddress: {
      id: 'addr-5', customerId: 'cust-2', label: 'Home',
      recipientName: 'Rajesh Kumar', phone: '9765432108',
      line1: 'B-12, Vasundhara Enclave', city: 'New Delhi', state: 'Delhi',
      pincode: '110096', isDefault: true,
    },
    items: [
      { id: 'soi-11', productId: 'prod-7', productName: "Haldiram's Aloo Bhujia", brand: "Haldiram's", unit: 'pcs', quantity: 4, unitPrice: 40, gstPercent: 12, gstAmount: 17.92, total: 179.2, imageEmoji: '🍪' },
      { id: 'soi-12', productId: 'prod-8', productName: 'Amul Butter (500g)', brand: 'Amul', unit: 'pcs', quantity: 2, unitPrice: 265, gstPercent: 12, gstAmount: 63.6, total: 593.6, imageEmoji: '🥛' },
    ],
    subtotal: 770, deliveryFee: 0, discount: 50, gstAmount: 81.52,
    total: 801.52,
    paymentMethod: 'card', paymentStatus: 'paid',
    status: 'cancelled',
    statusHistory: [
      { status: 'pending',   timestamp: '2024-11-08T10:00:00Z', changedBy: 'system' },
      { status: 'confirmed', timestamp: '2024-11-08T11:00:00Z', changedBy: 'admin' },
      { status: 'cancelled', timestamp: '2024-11-08T16:00:00Z', changedBy: 'admin', note: 'Customer requested cancellation' },
    ],
    rejectionReason: 'Customer requested cancellation',
    createdAt: '2024-11-08T10:00:00Z', updatedAt: '2024-11-08T16:00:00Z',
  },
];
