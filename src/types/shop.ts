// ============================================================
// IndianMart – Customer Store & Extended Order Types
// ============================================================

import type { PaymentMethod } from './index';

// ── Customer Auth ─────────────────────────────────────────
export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

// ── Address ───────────────────────────────────────────────
export interface Address {
  id: string;
  customerId: string;
  label: string; // 'Home' | 'Work' | 'Other'
  recipientName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

// ── Cart ──────────────────────────────────────────────────
export interface CartItem {
  productId: string;
  productName: string;
  brand: string;
  category: string;
  unit: string;
  sellingPrice: number;
  gstPercent: number;
  quantity: number;
  maxQuantity: number; // current stock
  imageEmoji: string;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  gstAmount: number;
  deliveryFee: number;
  discount: number;
  total: number;
}

// ── Extended Order Status ─────────────────────────────────
export type StoreOrderStatus =
  | 'payment_pending'
  | 'payment_failed'
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'ready_for_delivery'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'return_requested'
  | 'returned';

// ── Payment ───────────────────────────────────────────────
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  orderId: string;
  orderNumber: string;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  transactionId?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  notes?: string;
  createdAt: string;
}

// ── Store Order (extends admin OnlineOrder with richer status) ──
export interface StoreOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: Address;
  items: StoreOrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  gstAmount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: StoreOrderStatus;
  statusHistory: StatusHistoryEntry[];
  notes?: string;
  rejectionReason?: string;
  trackingId?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StoreOrderItem {
  id: string;
  productId: string;
  productName: string;
  brand: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  gstPercent: number;
  gstAmount: number;
  total: number;
  imageEmoji: string;
}

export interface StatusHistoryEntry {
  status: StoreOrderStatus;
  timestamp: string;
  note?: string;
  changedBy: 'system' | 'admin' | 'customer';
}

// ── Status config for UI ──────────────────────────────────
export const STATUS_LABELS: Record<StoreOrderStatus, string> = {
  payment_pending:    'Payment Pending',
  payment_failed:     'Payment Failed',
  pending:            'Order Placed',
  confirmed:          'Confirmed',
  processing:         'Processing',
  ready_for_delivery: 'Ready for Delivery',
  out_for_delivery:   'Out for Delivery',
  delivered:          'Delivered',
  cancelled:          'Cancelled',
  return_requested:   'Return Requested',
  returned:           'Returned',
};

export const STATUS_BADGE_VARIANT: Record<StoreOrderStatus, string> = {
  payment_pending:    'warning',
  payment_failed:     'danger',
  pending:            'info',
  confirmed:          'saffron',
  processing:         'saffron',
  ready_for_delivery: 'olive',
  out_for_delivery:   'olive',
  delivered:          'success',
  cancelled:          'danger',
  return_requested:   'warning',
  returned:           'neutral',
};

// Valid admin status transitions
export const VALID_TRANSITIONS: Record<StoreOrderStatus, StoreOrderStatus[]> = {
  payment_pending:    ['confirmed', 'cancelled'],
  payment_failed:     ['cancelled'],
  pending:            ['confirmed', 'cancelled'],
  confirmed:          ['processing', 'cancelled'],
  processing:         ['ready_for_delivery', 'cancelled'],
  ready_for_delivery: ['out_for_delivery', 'cancelled'],
  out_for_delivery:   ['delivered'],
  delivered:          ['return_requested'],
  cancelled:          [],
  return_requested:   ['returned', 'delivered'],
  returned:           [],
};
