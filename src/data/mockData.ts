// IndianMart – Comprehensive Mock Data Layer
import type {
  Product, Category, Supplier, Customer, Sale, OnlineOrder,
  Purchase, Transaction, Notification, StockMovement
} from '../types';

// ── Categories ────────────────────────────────────────────
export const categories: Category[] = [
  { id: 'cat-1', name: 'Rice & Grains', description: 'All varieties of rice and grains' },
  { id: 'cat-2', name: 'Flour & Atta', description: 'Wheat flour, maida, besan and more' },
  { id: 'cat-3', name: 'Pulses & Dals', description: 'Lentils, chickpeas, kidney beans' },
  { id: 'cat-4', name: 'Spices & Masala', description: 'Whole and ground spices, blends' },
  { id: 'cat-5', name: 'Cooking Oil', description: 'Refined, mustard, groundnut, coconut oil' },
  { id: 'cat-6', name: 'Packaged Foods', description: 'Ready-to-eat and packaged items' },
  { id: 'cat-7', name: 'Snacks & Namkeen', description: 'Chips, biscuits, namkeen' },
  { id: 'cat-8', name: 'Dairy & Beverages', description: 'Milk products, juices, drinks' },
  { id: 'cat-9', name: 'Household Essentials', description: 'Cleaning, hygiene, home care' },
  { id: 'cat-10', name: 'Dry Fruits & Nuts', description: 'Almonds, cashews, raisins' },
];

// ── Products ──────────────────────────────────────────────
export const products: Product[] = [
  {
    id: 'prod-1', name: 'Basmati Rice Premium', sku: 'SKU-RICE-001',
    category: 'Rice & Grains', categoryId: 'cat-1', brand: 'India Gate',
    description: 'Long-grain premium basmati rice, aged 2 years for perfect aroma.',
    purchasePrice: 85, sellingPrice: 110, gstPercent: 5,
    quantity: 450, unit: 'kg', minStockLevel: 100,
    batchNumber: 'BTH-2024-001', manufacturingDate: '2024-01-15', expiryDate: '2026-01-14',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-01T10:00:00Z'
  },
  {
    id: 'prod-2', name: 'Whole Wheat Atta', sku: 'SKU-ATTA-001',
    category: 'Flour & Atta', categoryId: 'cat-2', brand: 'Aashirvaad',
    description: 'Stone-ground whole wheat flour, rich in fibre.',
    purchasePrice: 38, sellingPrice: 50, gstPercent: 0,
    quantity: 320, unit: 'kg', minStockLevel: 80,
    batchNumber: 'BTH-2024-012', manufacturingDate: '2024-09-01', expiryDate: '2025-03-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-02T10:00:00Z'
  },
  {
    id: 'prod-3', name: 'Toor Dal (Split Pigeon Pea)', sku: 'SKU-DAL-001',
    category: 'Pulses & Dals', categoryId: 'cat-3', brand: 'Tata Sampann',
    description: 'High-protein split pigeon peas, cleaned and sorted.',
    purchasePrice: 95, sellingPrice: 125, gstPercent: 5,
    quantity: 25, unit: 'kg', minStockLevel: 50,
    batchNumber: 'BTH-2024-023', manufacturingDate: '2024-06-01', expiryDate: '2025-06-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-03T10:00:00Z'
  },
  {
    id: 'prod-4', name: 'MDH Garam Masala', sku: 'SKU-SPZ-001',
    category: 'Spices & Masala', categoryId: 'cat-4', brand: 'MDH',
    description: 'Authentic blend of whole spices roasted and ground.',
    purchasePrice: 40, sellingPrice: 65, gstPercent: 5,
    quantity: 180, unit: 'pcs', minStockLevel: 40,
    batchNumber: 'BTH-2024-034', manufacturingDate: '2024-05-01', expiryDate: '2025-05-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-04T10:00:00Z'
  },
  {
    id: 'prod-5', name: 'Fortune Refined Sunflower Oil', sku: 'SKU-OIL-001',
    category: 'Cooking Oil', categoryId: 'cat-5', brand: 'Fortune',
    description: 'Light and healthy refined sunflower cooking oil.',
    purchasePrice: 110, sellingPrice: 145, gstPercent: 5,
    quantity: 90, unit: 'ltr', minStockLevel: 30,
    batchNumber: 'BTH-2024-045', manufacturingDate: '2024-08-01', expiryDate: '2026-02-28',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-05T10:00:00Z'
  },
  {
    id: 'prod-6', name: 'Maggi 2-Minute Noodles', sku: 'SKU-PKG-001',
    category: 'Packaged Foods', categoryId: 'cat-6', brand: 'Maggi',
    description: 'India\'s favourite instant noodles with masala tastemaker.',
    purchasePrice: 12, sellingPrice: 15, gstPercent: 12,
    quantity: 500, unit: 'pcs', minStockLevel: 100,
    batchNumber: 'BTH-2024-056', manufacturingDate: '2024-10-01', expiryDate: '2025-04-30',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-06T10:00:00Z'
  },
  {
    id: 'prod-7', name: 'Haldiram\'s Aloo Bhujia', sku: 'SKU-SNK-001',
    category: 'Snacks & Namkeen', categoryId: 'cat-7', brand: 'Haldiram\'s',
    description: 'Classic crispy potato-based namkeen with mild spices.',
    purchasePrice: 28, sellingPrice: 40, gstPercent: 12,
    quantity: 12, unit: 'pcs', minStockLevel: 50,
    batchNumber: 'BTH-2024-067', manufacturingDate: '2024-10-15', expiryDate: '2025-01-14',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-07T10:00:00Z'
  },
  {
    id: 'prod-8', name: 'Amul Butter (500g)', sku: 'SKU-DAI-001',
    category: 'Dairy & Beverages', categoryId: 'cat-8', brand: 'Amul',
    description: 'Pasteurised table butter from Amul, India\'s favourite dairy brand.',
    purchasePrice: 230, sellingPrice: 265, gstPercent: 12,
    quantity: 60, unit: 'pcs', minStockLevel: 20,
    batchNumber: 'BTH-2024-078', manufacturingDate: '2024-11-01', expiryDate: '2024-12-31',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-08T10:00:00Z'
  },
  {
    id: 'prod-9', name: 'Surf Excel Matic (1kg)', sku: 'SKU-HH-001',
    category: 'Household Essentials', categoryId: 'cat-9', brand: 'Surf Excel',
    description: 'Front-load washing powder for superior stain removal.',
    purchasePrice: 170, sellingPrice: 220, gstPercent: 18,
    quantity: 85, unit: 'pcs', minStockLevel: 25,
    batchNumber: 'BTH-2024-089', manufacturingDate: '2024-07-01', expiryDate: '2027-07-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-09T10:00:00Z'
  },
  {
    id: 'prod-10', name: 'Premium Cashews W240', sku: 'SKU-DRY-001',
    category: 'Dry Fruits & Nuts', categoryId: 'cat-10', brand: 'Farmley',
    description: 'Whole cashews, premium grade W240, roasted and salted.',
    purchasePrice: 580, sellingPrice: 750, gstPercent: 5,
    quantity: 35, unit: 'kg', minStockLevel: 10,
    batchNumber: 'BTH-2024-090', manufacturingDate: '2024-09-01', expiryDate: '2025-09-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'prod-11', name: 'Chana Dal (Split Chickpea)', sku: 'SKU-DAL-002',
    category: 'Pulses & Dals', categoryId: 'cat-3', brand: 'Tata Sampann',
    description: 'Yellow split chickpeas, natural and unpolished.',
    purchasePrice: 65, sellingPrice: 85, gstPercent: 5,
    quantity: 200, unit: 'kg', minStockLevel: 60,
    batchNumber: 'BTH-2024-091', manufacturingDate: '2024-06-01', expiryDate: '2025-12-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'prod-12', name: 'Mustard Seeds (Rai)', sku: 'SKU-SPZ-002',
    category: 'Spices & Masala', categoryId: 'cat-4', brand: 'Everest',
    description: 'Small black mustard seeds for tempering and pickling.',
    purchasePrice: 30, sellingPrice: 45, gstPercent: 5,
    quantity: 150, unit: 'pcs', minStockLevel: 30,
    batchNumber: 'BTH-2024-092', manufacturingDate: '2024-08-01', expiryDate: '2025-08-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'prod-13', name: 'Sona Masoori Rice', sku: 'SKU-RICE-002',
    category: 'Rice & Grains', categoryId: 'cat-1', brand: 'Sri Lalitha',
    description: 'Lightweight and low-starch medium-grain rice from Andhra Pradesh.',
    purchasePrice: 55, sellingPrice: 70, gstPercent: 5,
    quantity: 380, unit: 'kg', minStockLevel: 100,
    batchNumber: 'BTH-2024-093', manufacturingDate: '2024-03-01', expiryDate: '2026-03-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'prod-14', name: 'Turmeric Powder (Haldi)', sku: 'SKU-SPZ-003',
    category: 'Spices & Masala', categoryId: 'cat-4', brand: 'MDH',
    description: 'Pure ground turmeric root, bright yellow, high curcumin content.',
    purchasePrice: 25, sellingPrice: 38, gstPercent: 5,
    quantity: 220, unit: 'pcs', minStockLevel: 50,
    batchNumber: 'BTH-2024-094', manufacturingDate: '2024-07-01', expiryDate: '2025-07-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'prod-15', name: 'Parle-G Glucose Biscuits', sku: 'SKU-SNK-002',
    category: 'Snacks & Namkeen', categoryId: 'cat-7', brand: 'Parle',
    description: 'India\'s most beloved glucose biscuit for the whole family.',
    purchasePrice: 8, sellingPrice: 10, gstPercent: 12,
    quantity: 1200, unit: 'pcs', minStockLevel: 200,
    batchNumber: 'BTH-2024-095', manufacturingDate: '2024-11-01', expiryDate: '2025-05-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'prod-16', name: 'Cold-Pressed Groundnut Oil', sku: 'SKU-OIL-002',
    category: 'Cooking Oil', categoryId: 'cat-5', brand: 'Dhara',
    description: 'Cold-pressed peanut oil retaining natural nutrients.',
    purchasePrice: 150, sellingPrice: 195, gstPercent: 5,
    quantity: 45, unit: 'ltr', minStockLevel: 20,
    batchNumber: 'BTH-2024-096', manufacturingDate: '2024-09-01', expiryDate: '2025-09-01',
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
];

// ── Suppliers ─────────────────────────────────────────────
export const suppliers: Supplier[] = [
  {
    id: 'sup-1', name: 'Agro Fresh Traders', contactPerson: 'Ramesh Gupta',
    phone: '9876543210', email: 'ramesh@agrofresh.com',
    address: '14, APMC Market, Sector 5', city: 'Mumbai', state: 'Maharashtra',
    gstin: '27ABCDE1234F1Z5',
    totalPurchaseValue: 1250000, outstandingPayment: 45000,
    createdAt: '2024-01-05T10:00:00Z'
  },
  {
    id: 'sup-2', name: 'Punjab Grain House', contactPerson: 'Harjeet Singh',
    phone: '9988776655', email: 'harjeet@punjabgrain.com',
    address: '23, Grain Market, Sector 12', city: 'Ludhiana', state: 'Punjab',
    gstin: '03FGHIJ5678K2Y7',
    totalPurchaseValue: 980000, outstandingPayment: 0,
    createdAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 'sup-3', name: 'Spice Route Distributors', contactPerson: 'Priya Nair',
    phone: '8765432109', email: 'priya@spiceroute.in',
    address: '7, Spice Bazaar, Fort', city: 'Kochi', state: 'Kerala',
    gstin: '32KLMNO9012L3A1',
    totalPurchaseValue: 560000, outstandingPayment: 18000,
    createdAt: '2024-02-01T10:00:00Z'
  },
  {
    id: 'sup-4', name: 'Krishna Oils & Fats', contactPerson: 'Suresh Krishna',
    phone: '7654321098', email: 'suresh@krishnaoils.com',
    address: '45, Industrial Area, Phase 2', city: 'Guntur', state: 'Andhra Pradesh',
    gstin: '37PQRST3456M4B2',
    totalPurchaseValue: 740000, outstandingPayment: 92000,
    createdAt: '2024-02-15T10:00:00Z'
  },
  {
    id: 'sup-5', name: 'Metro FMCG Supply Co.', contactPerson: 'Anjali Sharma',
    phone: '9123456780', email: 'anjali@metrofmcg.com',
    address: '89, Nehru Place, New Delhi', city: 'New Delhi', state: 'Delhi',
    gstin: '07UVWXY7890N5C3',
    totalPurchaseValue: 1850000, outstandingPayment: 65000,
    createdAt: '2024-03-01T10:00:00Z'
  },
  {
    id: 'sup-6', name: 'Bengal Rice Mills', contactPerson: 'Arnab Chatterjee',
    phone: '8012345679', email: 'arnab@bengalrice.com',
    address: '12, Rice Mill Road, Burdwan', city: 'Kolkata', state: 'West Bengal',
    gstin: '19ZABCD1234O6D4',
    totalPurchaseValue: 620000, outstandingPayment: 0,
    createdAt: '2024-03-10T10:00:00Z'
  },
];

// ── Customers ─────────────────────────────────────────────
export const customers: Customer[] = [
  {
    id: 'cust-1', name: 'Meena Households', phone: '9871234567',
    email: 'meena@gmail.com', address: '45, Laxmi Nagar', city: 'Delhi',
    segment: 'wholesale', totalSpending: 185000, outstandingBalance: 12000,
    loyaltyPoints: 1850, createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'cust-2', name: 'Rajesh Kumar', phone: '9765432108',
    email: 'rajesh.kumar@gmail.com', address: 'B-12, Vasundhara Enclave', city: 'Delhi',
    segment: 'regular', totalSpending: 45000, outstandingBalance: 0,
    loyaltyPoints: 450, createdAt: '2024-01-20T10:00:00Z'
  },
  {
    id: 'cust-3', name: 'Sharma General Store', phone: '9654321987',
    email: 'sharma.store@gmail.com', address: '7, Market Road, Rohini', city: 'Delhi',
    segment: 'wholesale', totalSpending: 420000, outstandingBalance: 35000,
    loyaltyPoints: 4200, createdAt: '2024-02-01T10:00:00Z'
  },
  {
    id: 'cust-4', name: 'Priya Devi', phone: '9543219876',
    email: 'priya.devi@gmail.com', address: '23, Punjabi Bagh', city: 'Delhi',
    segment: 'premium', totalSpending: 92000, outstandingBalance: 0,
    loyaltyPoints: 920, createdAt: '2024-02-10T10:00:00Z'
  },
  {
    id: 'cust-5', name: 'Agarwal Kirana', phone: '9432198765',
    email: 'agarwal.kirana@gmail.com', address: '56, Gandhi Nagar', city: 'Jaipur',
    segment: 'wholesale', totalSpending: 680000, outstandingBalance: 55000,
    loyaltyPoints: 6800, createdAt: '2024-02-15T10:00:00Z'
  },
  {
    id: 'cust-6', name: 'Mohammed Rafi', phone: '9321987654',
    email: 'rafi@gmail.com', address: '14, Charminar Road', city: 'Hyderabad',
    segment: 'regular', totalSpending: 28000, outstandingBalance: 2000,
    loyaltyPoints: 280, createdAt: '2024-03-01T10:00:00Z'
  },
  {
    id: 'cust-7', name: 'Srinivas Reddy', phone: '9219876543',
    email: 'srinivas@gmail.com', address: '89, Banjara Hills', city: 'Hyderabad',
    segment: 'premium', totalSpending: 145000, outstandingBalance: 0,
    loyaltyPoints: 1450, createdAt: '2024-03-10T10:00:00Z'
  },
  {
    id: 'cust-8', name: 'Fatima Zaidi', phone: '9109876542',
    email: 'fatima@gmail.com', address: 'C-5, New Friends Colony', city: 'Delhi',
    segment: 'new', totalSpending: 8500, outstandingBalance: 0,
    loyaltyPoints: 85, createdAt: '2024-11-01T10:00:00Z'
  },
];

// ── Recent Sales ───────────────────────────────────────────
export const recentSales: Sale[] = [
  {
    id: 'sale-1', invoiceNumber: 'INV2411001', customerId: 'cust-2',
    customerName: 'Rajesh Kumar',
    items: [
      { id: 'si-1', productId: 'prod-1', productName: 'Basmati Rice Premium', quantity: 5, unit: 'kg', unitPrice: 110, discount: 0, gstPercent: 5, total: 577.5 },
      { id: 'si-2', productId: 'prod-4', productName: 'MDH Garam Masala', quantity: 2, unit: 'pcs', unitPrice: 65, discount: 0, gstPercent: 5, total: 136.5 },
    ],
    subtotal: 680, discount: 0, gstAmount: 34, total: 714,
    paymentMethod: 'upi', saleType: 'pos', status: 'completed',
    createdAt: '2024-11-10T10:30:00Z'
  },
  {
    id: 'sale-2', invoiceNumber: 'INV2411002', customerId: 'cust-4',
    customerName: 'Priya Devi',
    items: [
      { id: 'si-3', productId: 'prod-10', productName: 'Premium Cashews W240', quantity: 0.5, unit: 'kg', unitPrice: 750, discount: 0, gstPercent: 5, total: 393.75 },
      { id: 'si-4', productId: 'prod-8', productName: 'Amul Butter (500g)', quantity: 2, unit: 'pcs', unitPrice: 265, discount: 0, gstPercent: 12, total: 593.6 },
    ],
    subtotal: 905, discount: 50, gstAmount: 48.57, total: 987.37,
    paymentMethod: 'card', saleType: 'retail', status: 'completed',
    createdAt: '2024-11-10T11:15:00Z'
  },
  {
    id: 'sale-3', invoiceNumber: 'INV2411003', customerId: 'cust-1',
    customerName: 'Meena Households',
    items: [
      { id: 'si-5', productId: 'prod-2', productName: 'Whole Wheat Atta', quantity: 50, unit: 'kg', unitPrice: 50, discount: 0, gstPercent: 0, total: 2500 },
      { id: 'si-6', productId: 'prod-11', productName: 'Chana Dal', quantity: 25, unit: 'kg', unitPrice: 85, discount: 0, gstPercent: 5, total: 2231.25 },
    ],
    subtotal: 4625, discount: 100, gstAmount: 106.25, total: 4731.25,
    paymentMethod: 'upi', saleType: 'retail', status: 'completed',
    createdAt: '2024-11-10T14:20:00Z'
  },
  {
    id: 'sale-4', invoiceNumber: 'INV2411004', customerId: 'cust-6',
    customerName: 'Mohammed Rafi',
    items: [
      { id: 'si-7', productId: 'prod-6', productName: 'Maggi 2-Minute Noodles', quantity: 24, unit: 'pcs', unitPrice: 15, discount: 0, gstPercent: 12, total: 403.2 },
      { id: 'si-8', productId: 'prod-15', productName: 'Parle-G Biscuits', quantity: 12, unit: 'pcs', unitPrice: 10, discount: 0, gstPercent: 12, total: 134.4 },
    ],
    subtotal: 528, discount: 0, gstAmount: 63.36, total: 537.6,
    paymentMethod: 'cash', saleType: 'pos', status: 'completed',
    createdAt: '2024-11-10T16:45:00Z'
  },
  {
    id: 'sale-5', invoiceNumber: 'INV2411005', customerId: 'cust-7',
    customerName: 'Srinivas Reddy',
    items: [
      { id: 'si-9', productId: 'prod-9', productName: 'Surf Excel Matic', quantity: 3, unit: 'pcs', unitPrice: 220, discount: 0, gstPercent: 18, total: 779.4 },
      { id: 'si-10', productId: 'prod-5', productName: 'Fortune Sunflower Oil', quantity: 2, unit: 'ltr', unitPrice: 145, discount: 0, gstPercent: 5, total: 304.5 },
    ],
    subtotal: 950, discount: 0, gstAmount: 83.9, total: 1083.9,
    paymentMethod: 'card', saleType: 'retail', status: 'completed',
    createdAt: '2024-11-10T17:30:00Z'
  },
];

// ── Online Orders ──────────────────────────────────────────
export const onlineOrders: OnlineOrder[] = [
  {
    id: 'ord-1', orderNumber: 'ORD-2024-10234',
    customerId: 'cust-2', customerName: 'Rajesh Kumar',
    customerPhone: '9765432108', customerEmail: 'rajesh.kumar@gmail.com',
    deliveryAddress: 'B-12, Vasundhara Enclave, Delhi - 110096',
    items: [
      { id: 'oi-1', productId: 'prod-1', productName: 'Basmati Rice Premium', quantity: 10, unit: 'kg', unitPrice: 110, discount: 0, gstPercent: 5, total: 1155 },
      { id: 'oi-2', productId: 'prod-14', productName: 'Turmeric Powder', quantity: 2, unit: 'pcs', unitPrice: 38, discount: 0, gstPercent: 5, total: 79.8 },
    ],
    subtotal: 1180, deliveryFee: 40, discount: 0, gstAmount: 59, total: 1279,
    paymentMethod: 'upi', paymentStatus: 'paid',
    status: 'delivered', trackingId: 'TRK9876543',
    estimatedDelivery: '2024-11-08',
    createdAt: '2024-11-05T09:00:00Z', updatedAt: '2024-11-08T16:00:00Z'
  },
  {
    id: 'ord-2', orderNumber: 'ORD-2024-10235',
    customerId: 'cust-4', customerName: 'Priya Devi',
    customerPhone: '9543219876', customerEmail: 'priya.devi@gmail.com',
    deliveryAddress: '23, Punjabi Bagh, Delhi - 110026',
    items: [
      { id: 'oi-3', productId: 'prod-10', productName: 'Premium Cashews W240', quantity: 1, unit: 'kg', unitPrice: 750, discount: 0, gstPercent: 5, total: 787.5 },
    ],
    subtotal: 750, deliveryFee: 0, discount: 0, gstAmount: 37.5, total: 787.5,
    paymentMethod: 'card', paymentStatus: 'paid',
    status: 'shipped', trackingId: 'TRK8765432',
    estimatedDelivery: '2024-11-12',
    createdAt: '2024-11-09T11:30:00Z', updatedAt: '2024-11-10T08:00:00Z'
  },
  {
    id: 'ord-3', orderNumber: 'ORD-2024-10236',
    customerId: 'cust-7', customerName: 'Srinivas Reddy',
    customerPhone: '9219876543', customerEmail: 'srinivas@gmail.com',
    deliveryAddress: '89, Banjara Hills, Hyderabad - 500034',
    items: [
      { id: 'oi-4', productId: 'prod-13', productName: 'Sona Masoori Rice', quantity: 25, unit: 'kg', unitPrice: 70, discount: 0, gstPercent: 5, total: 1837.5 },
      { id: 'oi-5', productId: 'prod-11', productName: 'Chana Dal', quantity: 5, unit: 'kg', unitPrice: 85, discount: 0, gstPercent: 5, total: 446.25 },
    ],
    subtotal: 2075, deliveryFee: 60, discount: 100, gstAmount: 103.75, total: 2138.75,
    paymentMethod: 'upi', paymentStatus: 'paid',
    status: 'processing',
    createdAt: '2024-11-10T08:00:00Z', updatedAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'ord-4', orderNumber: 'ORD-2024-10237',
    customerId: 'cust-8', customerName: 'Fatima Zaidi',
    customerPhone: '9109876542', customerEmail: 'fatima@gmail.com',
    deliveryAddress: 'C-5, New Friends Colony, Delhi - 110025',
    items: [
      { id: 'oi-6', productId: 'prod-6', productName: 'Maggi Noodles', quantity: 12, unit: 'pcs', unitPrice: 15, discount: 0, gstPercent: 12, total: 201.6 },
      { id: 'oi-7', productId: 'prod-9', productName: 'Surf Excel Matic', quantity: 2, unit: 'pcs', unitPrice: 220, discount: 0, gstPercent: 18, total: 519.6 },
    ],
    subtotal: 702, deliveryFee: 40, discount: 0, gstAmount: 84.24, total: 826.24,
    paymentMethod: 'cash', paymentStatus: 'pending',
    status: 'confirmed',
    createdAt: '2024-11-10T14:00:00Z', updatedAt: '2024-11-10T14:30:00Z'
  },
  {
    id: 'ord-5', orderNumber: 'ORD-2024-10238',
    customerId: 'cust-3', customerName: 'Sharma General Store',
    customerPhone: '9654321987', customerEmail: 'sharma.store@gmail.com',
    deliveryAddress: '7, Market Road, Rohini, Delhi - 110085',
    items: [
      { id: 'oi-8', productId: 'prod-15', productName: 'Parle-G Biscuits', quantity: 100, unit: 'pcs', unitPrice: 10, discount: 0, gstPercent: 12, total: 1120 },
      { id: 'oi-9', productId: 'prod-7', productName: 'Haldiram\'s Aloo Bhujia', quantity: 24, unit: 'pcs', unitPrice: 40, discount: 0, gstPercent: 12, total: 1075.2 },
    ],
    subtotal: 2160, deliveryFee: 0, discount: 200, gstAmount: 259.2, total: 2219.2,
    paymentMethod: 'upi', paymentStatus: 'paid',
    status: 'pending',
    createdAt: '2024-11-10T17:00:00Z', updatedAt: '2024-11-10T17:00:00Z'
  },
];

// ── Purchases ──────────────────────────────────────────────
export const purchases: Purchase[] = [
  {
    id: 'pur-1', purchaseOrderNumber: 'PO2411001',
    supplierId: 'sup-2', supplierName: 'Punjab Grain House',
    items: [
      { id: 'pi-1', productId: 'prod-1', productName: 'Basmati Rice Premium', quantity: 500, unit: 'kg', unitPrice: 85, gstPercent: 5, total: 44625 },
      { id: 'pi-2', productId: 'prod-13', productName: 'Sona Masoori Rice', quantity: 400, unit: 'kg', unitPrice: 55, gstPercent: 5, total: 23100 },
    ],
    subtotal: 67500, gstAmount: 3375, total: 70875,
    status: 'received', receivedDate: '2024-11-02',
    notes: 'Quality check passed. All batches intact.',
    createdAt: '2024-10-28T10:00:00Z', updatedAt: '2024-11-02T15:00:00Z'
  },
  {
    id: 'pur-2', purchaseOrderNumber: 'PO2411002',
    supplierId: 'sup-3', supplierName: 'Spice Route Distributors',
    items: [
      { id: 'pi-3', productId: 'prod-4', productName: 'MDH Garam Masala', quantity: 200, unit: 'pcs', unitPrice: 40, gstPercent: 5, total: 8400 },
      { id: 'pi-4', productId: 'prod-14', productName: 'Turmeric Powder', quantity: 300, unit: 'pcs', unitPrice: 25, gstPercent: 5, total: 7875 },
      { id: 'pi-5', productId: 'prod-12', productName: 'Mustard Seeds', quantity: 200, unit: 'pcs', unitPrice: 30, gstPercent: 5, total: 6300 },
    ],
    subtotal: 22000, gstAmount: 1100, total: 23100,
    status: 'approved', expectedDelivery: '2024-11-15',
    createdAt: '2024-11-08T10:00:00Z', updatedAt: '2024-11-08T16:00:00Z'
  },
  {
    id: 'pur-3', purchaseOrderNumber: 'PO2411003',
    supplierId: 'sup-4', supplierName: 'Krishna Oils & Fats',
    items: [
      { id: 'pi-6', productId: 'prod-5', productName: 'Fortune Sunflower Oil', quantity: 100, unit: 'ltr', unitPrice: 110, gstPercent: 5, total: 11550 },
      { id: 'pi-7', productId: 'prod-16', productName: 'Cold-Pressed Groundnut Oil', quantity: 50, unit: 'ltr', unitPrice: 150, gstPercent: 5, total: 7875 },
    ],
    subtotal: 18500, gstAmount: 925, total: 19425,
    status: 'pending', expectedDelivery: '2024-11-18',
    createdAt: '2024-11-10T09:00:00Z', updatedAt: '2024-11-10T09:00:00Z'
  },
  {
    id: 'pur-4', purchaseOrderNumber: 'PO2411004',
    supplierId: 'sup-5', supplierName: 'Metro FMCG Supply Co.',
    items: [
      { id: 'pi-8', productId: 'prod-6', productName: 'Maggi Noodles', quantity: 500, unit: 'pcs', unitPrice: 12, gstPercent: 12, total: 6720 },
      { id: 'pi-9', productId: 'prod-15', productName: 'Parle-G Biscuits', quantity: 1000, unit: 'pcs', unitPrice: 8, gstPercent: 12, total: 8960 },
      { id: 'pi-10', productId: 'prod-9', productName: 'Surf Excel Matic', quantity: 100, unit: 'pcs', unitPrice: 170, gstPercent: 18, total: 20060 },
    ],
    subtotal: 33500, gstAmount: 4078, total: 37578,
    status: 'draft',
    createdAt: '2024-11-10T14:00:00Z', updatedAt: '2024-11-10T14:00:00Z'
  },
];

// ── Stock Movements ────────────────────────────────────────
export const stockMovements: StockMovement[] = [
  { id: 'sm-1', productId: 'prod-1', productName: 'Basmati Rice Premium', type: 'stock_in', quantity: 500, reason: 'Purchase Order PO2411001', referenceId: 'pur-1', createdAt: '2024-11-02T15:00:00Z', createdBy: 'Admin' },
  { id: 'sm-2', productId: 'prod-13', productName: 'Sona Masoori Rice', type: 'stock_in', quantity: 400, reason: 'Purchase Order PO2411001', referenceId: 'pur-1', createdAt: '2024-11-02T15:00:00Z', createdBy: 'Admin' },
  { id: 'sm-3', productId: 'prod-3', productName: 'Toor Dal', type: 'stock_out', quantity: 25, reason: 'Sale INV2411003', referenceId: 'sale-3', createdAt: '2024-11-10T14:20:00Z', createdBy: 'Staff' },
  { id: 'sm-4', productId: 'prod-7', productName: 'Haldiram\'s Aloo Bhujia', type: 'adjustment', quantity: -5, reason: 'Damaged stock adjustment', createdAt: '2024-11-09T10:00:00Z', createdBy: 'Admin' },
  { id: 'sm-5', productId: 'prod-8', productName: 'Amul Butter', type: 'stock_in', quantity: 60, reason: 'Purchase from local distributor', createdAt: '2024-11-01T09:00:00Z', createdBy: 'Admin' },
  { id: 'sm-6', productId: 'prod-6', productName: 'Maggi Noodles', type: 'stock_out', quantity: 24, reason: 'Sale INV2411004', referenceId: 'sale-4', createdAt: '2024-11-10T16:45:00Z', createdBy: 'Staff' },
];

// ── Transactions ───────────────────────────────────────────
export const transactions: Transaction[] = [
  { id: 'txn-1', type: 'income', category: 'Sales', description: 'POS Sales - 10 Nov', amount: 714, date: '2024-11-10', createdAt: '2024-11-10T10:30:00Z' },
  { id: 'txn-2', type: 'income', category: 'Sales', description: 'Retail Sale - Priya Devi', amount: 987.37, date: '2024-11-10', createdAt: '2024-11-10T11:15:00Z' },
  { id: 'txn-3', type: 'income', category: 'Sales', description: 'Wholesale - Meena Households', amount: 4731.25, date: '2024-11-10', createdAt: '2024-11-10T14:20:00Z' },
  { id: 'txn-4', type: 'expense', category: 'Purchase', description: 'Purchase Order PO2411001 - Punjab Grain', amount: 70875, date: '2024-11-02', createdAt: '2024-11-02T15:00:00Z' },
  { id: 'txn-5', type: 'expense', category: 'Operations', description: 'Monthly Electricity Bill', amount: 8500, date: '2024-11-05', createdAt: '2024-11-05T09:00:00Z' },
  { id: 'txn-6', type: 'expense', category: 'Operations', description: 'Staff Salaries - October', amount: 85000, date: '2024-11-01', createdAt: '2024-11-01T09:00:00Z' },
  { id: 'txn-7', type: 'income', category: 'Sales', description: 'Online Order ORD-2024-10234', amount: 1279, date: '2024-11-08', createdAt: '2024-11-08T16:00:00Z' },
  { id: 'txn-8', type: 'expense', category: 'Logistics', description: 'Delivery charges - Nov Week 1', amount: 2300, date: '2024-11-08', createdAt: '2024-11-08T17:00:00Z' },
];

// ── Notifications ──────────────────────────────────────────
export const notifications: Notification[] = [
  { id: 'notif-1', type: 'low_stock', title: 'Low Stock Alert', message: 'Toor Dal (Split Pigeon Pea) is running low. Only 25 kg remaining (Min: 50 kg).', isRead: false, priority: 'high', createdAt: '2024-11-10T08:00:00Z', referenceId: 'prod-3' },
  { id: 'notif-2', type: 'low_stock', title: 'Low Stock Alert', message: 'Haldiram\'s Aloo Bhujia is running low. Only 12 pcs remaining (Min: 50 pcs).', isRead: false, priority: 'high', createdAt: '2024-11-10T08:00:00Z', referenceId: 'prod-7' },
  { id: 'notif-3', type: 'expiry', title: 'Expiry Warning', message: 'Amul Butter (500g) expires on 31 Dec 2024. Only 51 days remaining.', isRead: false, priority: 'medium', createdAt: '2024-11-10T08:00:00Z', referenceId: 'prod-8' },
  { id: 'notif-4', type: 'order', title: 'New Online Order', message: 'New order ORD-2024-10238 from Sharma General Store for ₹2,219.20.', isRead: false, priority: 'medium', createdAt: '2024-11-10T17:00:00Z', referenceId: 'ord-5' },
  { id: 'notif-5', type: 'payment', title: 'Payment Pending', message: 'Outstanding payment of ₹92,000 to Krishna Oils & Fats is overdue.', isRead: true, priority: 'high', createdAt: '2024-11-09T09:00:00Z', referenceId: 'sup-4' },
  { id: 'notif-6', type: 'purchase', title: 'Purchase Order Approved', message: 'Purchase Order PO2411002 from Spice Route Distributors has been approved. Expected delivery: 15 Nov.', isRead: true, priority: 'low', createdAt: '2024-11-08T16:00:00Z', referenceId: 'pur-2' },
  { id: 'notif-7', type: 'ai_insight', title: 'AI Business Insight', message: 'Your Snacks & Namkeen category shows a 23% demand spike this week. Consider restocking Haldiram\'s products.', isRead: false, priority: 'medium', createdAt: '2024-11-10T06:00:00Z' },
  { id: 'notif-8', type: 'expiry', title: 'Expiry Warning', message: 'Whole Wheat Atta batch BTH-2024-012 expires on 1 Mar 2025. Plan promotions to clear stock.', isRead: true, priority: 'low', createdAt: '2024-11-08T08:00:00Z', referenceId: 'prod-2' },
];

// ── Monthly Sales Chart Data ───────────────────────────────
export const monthlySalesData = [
  { name: 'Jun', sales: 285000, revenue: 320000, purchases: 210000 },
  { name: 'Jul', sales: 310000, revenue: 352000, purchases: 230000 },
  { name: 'Aug', sales: 298000, revenue: 335000, purchases: 218000 },
  { name: 'Sep', sales: 345000, revenue: 389000, purchases: 255000 },
  { name: 'Oct', sales: 378000, revenue: 428000, purchases: 290000 },
  { name: 'Nov', sales: 412000, revenue: 465000, purchases: 310000 },
];

export const categoryRevenueData = [
  { name: 'Rice & Grains', value: 125000 },
  { name: 'Pulses & Dals', value: 78000 },
  { name: 'Spices', value: 45000 },
  { name: 'Cooking Oil', value: 92000 },
  { name: 'Packaged Foods', value: 68000 },
  { name: 'Snacks', value: 55000 },
  { name: 'Household', value: 42000 },
];

export const inventoryStatusData = [
  { name: 'In Stock', value: 12, fill: '#78845A' },
  { name: 'Low Stock', value: 3, fill: '#E5A02B' },
  { name: 'Out of Stock', value: 1, fill: '#dc2626' },
];

export const weeklyOrdersData = [
  { name: 'Mon', online: 12, pos: 45, retail: 23 },
  { name: 'Tue', online: 18, pos: 52, retail: 28 },
  { name: 'Wed', online: 15, pos: 41, retail: 19 },
  { name: 'Thu', online: 22, pos: 60, retail: 35 },
  { name: 'Fri', online: 28, pos: 75, retail: 42 },
  { name: 'Sat', online: 35, pos: 90, retail: 55 },
  { name: 'Sun', online: 20, pos: 48, retail: 30 },
];
