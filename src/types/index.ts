// ============================================================
// IndianMart – Core Type Definitions
// ============================================================

// ── Auth ──────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'staff';
  avatar?: string;
}

// ── Product ───────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  categoryId: string;
  brand: string;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  gstPercent: number;
  quantity: number;
  unit: string;
  imageUrl?: string;
  batchNumber?: string;
  manufacturingDate?: string;
  expiryDate?: string;
  minStockLevel: number;
  createdAt: string;
  updatedAt: string;
}

// ── Inventory ─────────────────────────────────────────────
export type MovementType = 'stock_in' | 'stock_out' | 'adjustment' | 'return';

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: MovementType;
  quantity: number;
  reason: string;
  referenceId?: string;
  createdAt: string;
  createdBy: string;
}

// ── Supplier ──────────────────────────────────────────────
export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  gstin?: string;
  totalPurchaseValue: number;
  outstandingPayment: number;
  createdAt: string;
}

// ── Customer ──────────────────────────────────────────────
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  city: string;
  segment: 'regular' | 'wholesale' | 'premium' | 'new';
  totalSpending: number;
  outstandingBalance: number;
  loyaltyPoints: number;
  createdAt: string;
}

// ── Sales ─────────────────────────────────────────────────
export interface SaleItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  discount: number;
  gstPercent: number;
  total: number;
}

export type PaymentMethod = 'cash' | 'upi' | 'card' | 'credit' | 'other';
export type SaleType = 'pos' | 'retail' | 'online';

export interface Sale {
  id: string;
  invoiceNumber: string;
  customerId?: string;
  customerName: string;
  items: SaleItem[];
  subtotal: number;
  discount: number;
  gstAmount: number;
  total: number;
  paymentMethod: PaymentMethod;
  saleType: SaleType;
  status: 'completed' | 'pending' | 'cancelled';
  createdAt: string;
}

// ── Online Orders ─────────────────────────────────────────
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OnlineOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress: string;
  items: SaleItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  gstAmount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending' | 'failed';
  status: OrderStatus;
  trackingId?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt: string;
}

// ── Purchase ──────────────────────────────────────────────
export type PurchaseStatus = 'draft' | 'pending' | 'approved' | 'received' | 'cancelled';

export interface PurchaseItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  gstPercent: number;
  total: number;
}

export interface Purchase {
  id: string;
  purchaseOrderNumber: string;
  supplierId: string;
  supplierName: string;
  items: PurchaseItem[];
  subtotal: number;
  gstAmount: number;
  total: number;
  status: PurchaseStatus;
  expectedDelivery?: string;
  receivedDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ── Finance ───────────────────────────────────────────────
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  description: string;
  amount: number;
  referenceId?: string;
  date: string;
  createdAt: string;
}

// ── Notifications ─────────────────────────────────────────
export type NotificationType = 'low_stock' | 'expiry' | 'order' | 'payment' | 'ai_insight' | 'purchase';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  referenceId?: string;
}

// ── AI ────────────────────────────────────────────────────
export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// ── OCR ──────────────────────────────────────────────────
export interface ExtractedInvoice {
  invoiceNumber?: string;
  invoiceDate?: string;
  supplierName?: string;
  customerName?: string;
  items: Array<{
    name: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    gstPercent: number;
    total: number;
  }>;
  subtotal?: number;
  taxAmount?: number;
  grandTotal?: number;
  batchInfo?: string;
  expiryDate?: string;
  confidence: number;
}

// ── Dashboard ─────────────────────────────────────────────
export interface KPICard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  color: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
}
