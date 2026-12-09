import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ChevronRight, Search, Download } from 'lucide-react';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';
import { mockStoreOrders } from '../../data/shopData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { STATUS_LABELS, STATUS_BADGE_VARIANT } from '../../types/shop';
import type { StoreOrderStatus } from '../../types/shop';
import { showToast } from '../../components/common/Toast';

const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219' };

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  success: { bg: 'rgba(74,222,128,0.12)', color: '#4ade80' },
  warning: { bg: 'rgba(251,191,36,0.12)', color: '#fbbf24' },
  danger:  { bg: 'rgba(248,113,113,0.12)', color: '#f87171' },
  info:    { bg: 'rgba(96,165,250,0.12)',  color: '#60a5fa' },
  saffron: { bg: 'rgba(229,160,43,0.12)',  color: '#E5A02B' },
  olive:   { bg: 'rgba(154,170,112,0.12)', color: '#9aaa70' },
  neutral: { bg: 'rgba(138,158,160,0.12)', color: '#8A9EA0' },
};

const TRACK_STEPS: StoreOrderStatus[] = ['pending', 'confirmed', 'processing', 'ready_for_delivery', 'out_for_delivery', 'delivered'];

const MyOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn, customer } = useCustomerAuth();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StoreOrderStatus | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!isLoggedIn) {
    return (
      <div style={{ background: D.page, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 500, padding: '0 20px', textAlign: 'center' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🔐</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, marginBottom: 10 }}>Sign In to View Orders</h2>
          <button onClick={() => navigate('/shop/login?redirect=/shop/my-orders')} style={{ padding: '11px 24px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer' }}>Sign In</button>
        </div>
      </div>
    );
  }

  const filtered = mockStoreOrders.filter(o => {
    const ms = !search || o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.items.some(i => i.productName.toLowerCase().includes(search.toLowerCase()));
    return ms && (statusFilter === 'all' || o.status === statusFilter);
  });

  const getBadge = (status: StoreOrderStatus) => {
    const v = STATUS_BADGE_VARIANT[status] || 'neutral';
    const c = STATUS_COLORS[v] || STATUS_COLORS.neutral;
    return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 20, fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, background: c.bg, color: c.color }}>{STATUS_LABELS[status]}</span>;
  };

  return (
    <div style={{ background: D.page, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 20px' }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: D.text, margin: 0 }}>My Orders</h1>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, margin: '5px 0 0' }}>Welcome back, {customer?.name}</p>
        </div>

        {/* Filters */}
        <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12, padding: '14px 16px', marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders or products…"
              style={{ width: '100%', padding: '7px 12px 7px 30px', border: `1px solid ${D.border}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: D.hover, color: D.text, outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => { e.currentTarget.style.borderColor = D.accent; }}
              onBlur={e => { e.currentTarget.style.borderColor = D.border; }}
            />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as typeof statusFilter)}
            style={{ padding: '7px 10px', border: `1px solid ${D.border}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: D.hover, outline: 'none', color: D.text }}>
            <option value="all">All Orders</option>
            {(Object.keys(STATUS_LABELS) as StoreOrderStatus[]).map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 20px', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 14 }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>📦</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: D.text, marginBottom: 8 }}>No orders found</h3>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.muted, marginBottom: 20 }}>You haven't placed any orders yet.</p>
            <button onClick={() => navigate('/shop/products')} style={{ padding: '10px 24px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#FFFAF0', cursor: 'pointer' }}>Start Shopping</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filtered.map(order => {
              const isExpanded = expandedId === order.id;
              const currentStepIdx = TRACK_STEPS.indexOf(order.status as StoreOrderStatus);
              return (
                <div key={order.id} style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, overflow: 'hidden', transition: 'border-color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = D.accent}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = D.border}
                >
                  <div onClick={() => setExpandedId(isExpanded ? null : order.id)}
                    style={{ cursor: 'pointer', padding: '16px 20px', borderBottom: isExpanded ? `1px solid ${D.border}` : 'none', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(229,160,43,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Package size={20} style={{ color: D.accent }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: D.accent }}>{order.orderNumber}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted, marginTop: 2 }}>{order.items.length} items · Placed {formatDate(order.createdAt)}</div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 800, color: D.text }}>{formatCurrency(order.total)}</div>
                      <div style={{ marginTop: 5 }}>{getBadge(order.status)}</div>
                    </div>
                    <ChevronRight size={16} style={{ color: D.muted, transition: 'transform 0.2s', transform: isExpanded ? 'rotate(90deg)' : 'rotate(0)' }} />
                  </div>

                  {isExpanded && (
                    <div style={{ padding: '20px' }}>
                      {/* Tracking */}
                      {!['cancelled', 'payment_pending', 'payment_failed', 'return_requested', 'returned'].includes(order.status) && (
                        <div style={{ marginBottom: 20 }}>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: D.muted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Order Tracking</div>
                          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                            {TRACK_STEPS.map((s, i) => {
                              const done = currentStepIdx >= i;
                              return (
                                <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: done ? D.accent : D.border, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 6, transition: 'all 0.3s' }}>
                                    {done && <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>✓</span>}
                                  </div>
                                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, color: done ? D.accent : D.muted, fontWeight: done ? 600 : 400, textAlign: 'center', lineHeight: 1.3 }}>{STATUS_LABELS[s]}</span>
                                  {i < TRACK_STEPS.length - 1 && (
                                    <div style={{ position: 'absolute', top: 13, left: '50%', width: '100%', height: 2, background: currentStepIdx > i ? D.accent : D.border, zIndex: 0 }} />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Items */}
                      <div style={{ marginBottom: 16 }}>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: D.muted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Items Ordered</div>
                        {order.items.map(item => (
                          <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: `1px solid ${D.border}` }}>
                            <div style={{ width: 40, height: 40, borderRadius: 8, background: 'linear-gradient(135deg, #1A3033, #233A3D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{item.imageEmoji}</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, color: D.text }}>{item.productName}</div>
                              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: D.muted }}>{item.quantity} × {formatCurrency(item.unitPrice)}</div>
                            </div>
                            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: D.text, flexShrink: 0 }}>{formatCurrency(item.total)}</div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted }}>Payment: <strong style={{ color: order.paymentStatus === 'paid' ? '#4ade80' : '#f87171' }}>{order.paymentStatus.toUpperCase()}</strong> · {order.paymentMethod.toUpperCase()}</div>
                          {order.estimatedDelivery && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted }}>Est. Delivery: <strong style={{ color: D.body }}>{formatDate(order.estimatedDelivery)}</strong></div>}
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button onClick={() => showToast.info('Invoice download coming soon.')} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '8px 14px', background: D.hover, border: `1px solid ${D.border}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.body, fontWeight: 500, cursor: 'pointer', transition: 'border-color 0.15s' }} onMouseEnter={e => (e.currentTarget.style.borderColor = D.accent)} onMouseLeave={e => (e.currentTarget.style.borderColor = D.border)}>
                            <Download size={13} /> Invoice
                          </button>
                          {['pending', 'payment_pending'].includes(order.status) && (
                            <button onClick={() => showToast.info('Cancellation submitted.')} style={{ padding: '8px 14px', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#f87171', fontWeight: 500, cursor: 'pointer' }}>Cancel</button>
                          )}
                          <button onClick={() => navigate('/shop/products')} style={{ padding: '8px 14px', background: D.accent, border: 'none', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#FFFAF0', fontWeight: 600, cursor: 'pointer', transition: 'background 0.15s' }} onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)} onMouseLeave={e => (e.currentTarget.style.background = D.accent)}>
                            Reorder
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrdersPage;
