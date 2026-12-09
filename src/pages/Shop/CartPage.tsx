import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, Tag, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219' };

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, summary, updateQty, removeItem, clearCart } = useCart();

  const handleRemove = (productId: string, name: string) => { removeItem(productId); showToast.success(`${name} removed from cart.`); };

  if (items.length === 0) {
    return (
      <div style={{ background: D.page, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 500, padding: '0 20px', textAlign: 'center' }}>
          <div style={{ width: 100, height: 100, borderRadius: '50%', background: D.surface, border: `1px solid ${D.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 48 }}>🛒</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: D.text, marginBottom: 10 }}>Your cart is empty</h2>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.muted, marginBottom: 28 }}>Browse our fresh products and add items to your cart.</p>
          <button onClick={() => navigate('/shop/products')} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 28px', background: D.accent, border: 'none', borderRadius: 12, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer' }}>
            <ShoppingCart size={18} /> Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: D.page, minHeight: '100vh' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: D.text, margin: 0 }}>Shopping Cart</h1>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, margin: '4px 0 0' }}>{summary.itemCount} item{summary.itemCount !== 1 ? 's' : ''} in your cart</p>
          </div>
          <button onClick={() => { clearCart(); showToast.info('Cart cleared.'); }}
            style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#f87171', background: 'none', border: `1px solid rgba(248,113,113,0.3)`, borderRadius: 7, padding: '6px 12px', cursor: 'pointer' }}>
            Clear Cart
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {items.map(item => (
              <div key={item.productId} style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 14, padding: '16px', display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ width: 72, height: 72, borderRadius: 12, background: 'linear-gradient(135deg, #1A3033, #233A3D)', border: `1px solid ${D.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, flexShrink: 0 }}>
                  {item.imageEmoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.accent, fontWeight: 600, marginBottom: 2 }}>{item.brand}</div>
                  <Link to={`/shop/product/${item.productId}`} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14.5, fontWeight: 600, color: D.text, textDecoration: 'none', display: 'block', marginBottom: 4 }}
                    onMouseEnter={e => (e.currentTarget.style.color = D.accent)}
                    onMouseLeave={e => (e.currentTarget.style.color = D.text)}
                  >{item.productName}</Link>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted }}>
                    {formatCurrency(item.sellingPrice)} / {item.unit} · GST {item.gstPercent}%
                  </div>
                  {item.quantity >= item.maxQuantity && (
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#fbbf24', marginTop: 3, fontWeight: 600 }}>⚠️ Max available quantity</div>
                  )}
                </div>
                {/* Qty */}
                <div style={{ display: 'flex', alignItems: 'center', border: `1.5px solid ${D.border}`, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
                  <button onClick={() => updateQty(item.productId, item.quantity - 1)} style={{ width: 36, height: 36, background: D.surface, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.text, transition: 'background 0.12s' }} onMouseEnter={e => (e.currentTarget.style.background = D.hover)} onMouseLeave={e => (e.currentTarget.style.background = D.surface)}><Minus size={13} /></button>
                  <div style={{ width: 42, textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: D.text }}>{item.quantity}</div>
                  <button onClick={() => updateQty(item.productId, item.quantity + 1)} disabled={item.quantity >= item.maxQuantity} style={{ width: 36, height: 36, background: item.quantity >= item.maxQuantity ? D.border : D.surface, border: 'none', cursor: item.quantity >= item.maxQuantity ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.text, transition: 'background 0.12s' }} onMouseEnter={e => { if (item.quantity < item.maxQuantity) e.currentTarget.style.background = D.hover; }} onMouseLeave={e => { if (item.quantity < item.maxQuantity) e.currentTarget.style.background = D.surface; }}><Plus size={13} /></button>
                </div>
                {/* Total */}
                <div style={{ textAlign: 'right', flexShrink: 0, minWidth: 90 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 800, color: D.text }}>{formatCurrency(item.sellingPrice * item.quantity * (1 + item.gstPercent / 100))}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: D.muted, marginTop: 2 }}>incl. GST</div>
                </div>
                <button onClick={() => handleRemove(item.productId, item.productName)} style={{ width: 32, height: 32, border: `1px solid rgba(248,113,113,0.3)`, borderRadius: 7, background: 'rgba(248,113,113,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f87171', flexShrink: 0, transition: 'background 0.12s' }} onMouseEnter={e => (e.currentTarget.style.background = 'rgba(248,113,113,0.2)')} onMouseLeave={e => (e.currentTarget.style.background = 'rgba(248,113,113,0.1)')}>
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
            <Link to="/shop/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.accent, fontWeight: 600, textDecoration: 'none', marginTop: 4 }}>
              ← Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div style={{ position: 'sticky', top: 80 }}>
            <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, padding: '22px', marginBottom: 14 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: D.text, margin: '0 0 18px' }}>Order Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {[
                  { label: `Subtotal (${summary.itemCount} items)`, value: formatCurrency(summary.subtotal) },
                  { label: 'GST Total', value: formatCurrency(summary.gstAmount) },
                  { label: 'Delivery Fee', value: summary.deliveryFee === 0 ? '🎉 FREE' : formatCurrency(summary.deliveryFee) },
                ].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted }}>{r.label}</span>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: r.value.includes('FREE') ? '#4ade80' : D.body, fontWeight: r.value.includes('FREE') ? 700 : 400 }}>{r.value}</span>
                  </div>
                ))}
              </div>
              {summary.deliveryFee === 0 ? (
                <div style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: 8, padding: '8px 12px', marginBottom: 14, fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#4ade80', display: 'flex', gap: 7 }}>
                  <Truck size={14} style={{ flexShrink: 0, marginTop: 1 }} />You've got free delivery!
                </div>
              ) : (
                <div style={{ background: 'rgba(229,160,43,0.1)', border: '1px solid rgba(229,160,43,0.2)', borderRadius: 8, padding: '8px 12px', marginBottom: 14, fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.accent, display: 'flex', gap: 7 }}>
                  <Tag size={14} style={{ flexShrink: 0, marginTop: 1 }} />Add {formatCurrency(500 - summary.subtotal)} more for FREE delivery
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: `2px solid ${D.border}`, marginBottom: 18 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: D.text }}>Total</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 22, fontWeight: 800, color: D.accent }}>{formatCurrency(summary.total)}</span>
              </div>
              <button onClick={() => navigate('/shop/checkout')} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px', background: D.accent, border: 'none', borderRadius: 12, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer', transition: 'background 0.15s', boxShadow: '0 4px 16px rgba(229,160,43,0.3)' }}
                onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)}
                onMouseLeave={e => (e.currentTarget.style.background = D.accent)}
              >
                Proceed to Checkout <ArrowRight size={17} />
              </button>
            </div>
            <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[{ icon: <ShieldCheck size={14} />, text: 'Secure & encrypted checkout' }, { icon: <Truck size={14} />, text: 'Reliable delivery across India' }, { icon: <Tag size={14} />, text: 'Best prices guaranteed' }].map((t, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted }}>
                  <span style={{ color: D.accent, flexShrink: 0 }}>{t.icon}</span>{t.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
