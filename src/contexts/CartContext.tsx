import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { CartItem, CartSummary } from '../types/shop';
import type { Product } from '../types';
import { PRODUCT_EMOJI } from '../data/shopData';

// ── State ─────────────────────────────────────────────────
interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QTY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const p = action.product;
      const existing = state.items.find(i => i.productId === p.id);
      if (existing) {
        return {
          items: state.items.map(i =>
            i.productId === p.id
              ? { ...i, quantity: Math.min(i.quantity + 1, i.maxQuantity) }
              : i
          ),
        };
      }
      const newItem: CartItem = {
        productId: p.id,
        productName: p.name,
        brand: p.brand,
        category: p.category,
        unit: p.unit,
        sellingPrice: p.sellingPrice,
        gstPercent: p.gstPercent,
        quantity: 1,
        maxQuantity: p.quantity,
        imageEmoji: PRODUCT_EMOJI[p.categoryId] || '📦',
      };
      return { items: [...state.items, newItem] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter(i => i.productId !== action.productId) };
    case 'UPDATE_QTY': {
      if (action.quantity <= 0) {
        return { items: state.items.filter(i => i.productId !== action.productId) };
      }
      return {
        items: state.items.map(i =>
          i.productId === action.productId
            ? { ...i, quantity: Math.min(action.quantity, i.maxQuantity) }
            : i
        ),
      };
    }
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────
interface CartContextValue {
  items: CartItem[];
  summary: CartSummary;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getQty: (productId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function calcSummary(items: CartItem[]): CartSummary {
  const subtotal = items.reduce((s, i) => s + i.sellingPrice * i.quantity, 0);
  const gstAmount = items.reduce((s, i) => s + (i.sellingPrice * i.quantity * i.gstPercent) / 100, 0);
  const deliveryFee = subtotal >= 500 ? 0 : 40;
  const discount = 0;
  return {
    itemCount: items.reduce((s, i) => s + i.quantity, 0),
    subtotal,
    gstAmount,
    deliveryFee,
    discount,
    total: subtotal + gstAmount + deliveryFee - discount,
  };
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addItem = useCallback((product: Product) => dispatch({ type: 'ADD_ITEM', product }), []);
  const removeItem = useCallback((productId: string) => dispatch({ type: 'REMOVE_ITEM', productId }), []);
  const updateQty = useCallback((productId: string, quantity: number) => dispatch({ type: 'UPDATE_QTY', productId, quantity }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);
  const isInCart = useCallback((productId: string) => state.items.some(i => i.productId === productId), [state.items]);
  const getQty = useCallback((productId: string) => state.items.find(i => i.productId === productId)?.quantity ?? 0, [state.items]);

  return (
    <CartContext.Provider value={{ items: state.items, summary: calcSummary(state.items), addItem, removeItem, updateQty, clearCart, isInCart, getQty }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
