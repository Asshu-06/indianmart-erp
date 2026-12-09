/**
 * IndianMart – Supabase Shop Service (Connection Stubs)
 *
 * Each function documents the Supabase table(s) it touches,
 * the RLS policy required, and the expected return shape.
 *
 * To activate: uncomment the Supabase calls and set
 * VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY in .env
 */

// supabase client imported when real calls are enabled
// import { supabase } from './client';
import type { Product } from '../../types';
import type { StoreOrder } from '../../types/shop';

// ── Products (read-only for customers) ───────────────────

/**
 * Table: products
 * RLS: SELECT allowed for anon (public products)
 */
export async function getStorefrontProducts(): Promise<Product[]> {
  // const { data, error } = await supabase.from('products').select('*').gt('quantity', 0).order('name');
  // if (error) throw error;
  // return data;
  throw new Error('Connect Supabase: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env');
}

/** Table: products */
export async function getProductById(_id: string): Promise<Product | null> {
  // const { data, error } = await supabase.from('products').select('*').eq('id', _id).single();
  // if (error) return null;
  // return data;
  throw new Error('Not connected');
}

// ── Customer Auth ─────────────────────────────────────────

/** Uses Supabase Auth signUp + inserts into profiles table. */
export async function registerCustomer(
  _email: string, _password: string, _name: string, _phone: string
) {
  // const { data, error } = await supabase.auth.signUp({ email: _email, password: _password });
  // if (error) throw error;
  // await supabase.from('profiles').upsert({ id: data.user!.id, email: _email, name: _name, phone: _phone });
  // return data.user;
  throw new Error('Not connected');
}

/** Sign in an existing customer. */
export async function loginCustomer(_email: string, _password: string) {
  // const { data, error } = await supabase.auth.signInWithPassword({ email: _email, password: _password });
  // if (error) throw error;
  // return data.user;
  throw new Error('Not connected');
}

// ── Orders ────────────────────────────────────────────────

/**
 * IMPORTANT: Use a Supabase DB Function (RPC) for atomic stock deduction.
 * Never deduct stock from client-side code.
 * Table: online_orders, order_items, stock_movements (via DB function)
 */
export async function placeOrder(
  _order: Omit<StoreOrder, 'id' | 'statusHistory' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  // const { data, error } = await supabase.rpc('place_customer_order', { order_data: _order });
  // if (error) throw error;
  // return data.order_id;
  throw new Error('Not connected — use Supabase RPC for atomic order placement');
}

/**
 * Table: online_orders, order_items
 * RLS: SELECT only own orders (auth.uid() = customer_id)
 */
export async function getCustomerOrders(_customerId: string): Promise<StoreOrder[]> {
  // const { data, error } = await supabase.from('online_orders').select('*, order_items(*)').eq('customer_id', _customerId).order('created_at', { ascending: false });
  // if (error) throw error;
  // return data;
  throw new Error('Not connected');
}

// ── Admin Order Management ────────────────────────────────

/** RLS: SELECT allowed for admin/manager roles */
export async function getAllOnlineOrders(): Promise<StoreOrder[]> {
  // const { data, error } = await supabase.from('online_orders').select('*, order_items(*)').order('created_at', { ascending: false });
  // if (error) throw error;
  // return data;
  throw new Error('Not connected');
}

/** RLS: UPDATE allowed for admin/manager roles */
export async function updateOrderStatus(
  _orderId: string,
  _newStatus: StoreOrder['status'],
  _note?: string,
  _adminId?: string
): Promise<void> {
  // const { error } = await supabase.from('online_orders').update({ status: _newStatus, updated_at: new Date().toISOString() }).eq('id', _orderId);
  // if (error) throw error;
  // await supabase.from('order_status_history').insert({ order_id: _orderId, status: _newStatus, note: _note, changed_by: _adminId });
  throw new Error('Not connected');
}

/** RLS: UPDATE allowed for admin/manager roles */
export async function verifyPayment(_paymentId: string, _adminId: string): Promise<void> {
  // const { error } = await supabase.from('payments').update({ status: 'paid', verified_at: new Date().toISOString(), verified_by: _adminId }).eq('id', _paymentId);
  // if (error) throw error;
  throw new Error('Not connected');
}
