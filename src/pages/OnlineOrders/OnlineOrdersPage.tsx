import React, { useState } from 'react';
import { Eye, Package, Truck, CheckCircle, XCircle, Clock, RefreshCw, Search, Filter } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { onlineOrders as initialOrders } from '../../data/mockData';
import { formatCurrency, formatDateTime, formatDate } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { OnlineOrder, OrderStatus } from '../../types';

const STATUS_CONFIG: Record<OrderStatus, { label: string; badge: string; color: string; icon: React.ReactNode }> = {
  pending: { label: 'Pending', badge: 'warning', color: '#856404', icon: <Clock size={13} /> },
  confirmed: { label: 'Confirmed', badge: 'info', color: '#1e40af', icon: <CheckCircle size={13} /> },
  processing: { label: 'Processing', badge: 'saffron', color: '#C98219', icon: <RefreshCw size={13} /> },
  shipped: { label: 'Shipped', badge: 'purple', color: '#6b21a8', icon: <Truck size={13} /> },
  delivered: { label: 'Delivered', badge: 'success', color: '#1a6335', icon: <CheckCircle size={13} /> },
  cancelled: { label: 'Cancelled', badge: 'danger', color: '#991b1b', icon: <XCircle size={13} /> },
};

const STATUS_FLOW: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

const TH = ({ children }: { children: React.ReactNode }) => (
  <th style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'left', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3', whiteSpace: 'nowrap' }}>{children}</th>
);

const OnlineOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<OnlineOrder[]>(initialOrders);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [viewOrder, setViewOrder] = useState<OnlineOrder | null>(null);

  const filtered = orders.filter(o => {
    const ms = o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.customerName.toLowerCase().includes(search.toLowerCase());
    const mst = statusFilter === 'all' || o.status === statusFilter;
    return ms && mst;
  });

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(os => os.map(o => o.id === orderId ? { ...o, status: newStatus, updatedAt: new Date().toISOString() } : o));
    if (viewOrder?.id === orderId) setViewOrder(v => v ? { ...v, status: newStatus } : v);
    showToast.success(`Order status updated to ${STATUS_CONFIG[newStatus].label}`);
  };

  const cancelOrder = (orderId: string) => {
    updateStatus(orderId, 'cancelled');
  };

  const nextStatus = (status: OrderStatus): OrderStatus | null => {
    const idx = STATUS_FLOW.indexOf(status);
    if (idx === -1 || idx === STATUS_FLOW.length - 1) return null;
    return STATUS_FLOW[idx + 1];
  };

  const statusCounts = Object.keys(STATUS_CONFIG).reduce((acc, s) => {
    acc[s as OrderStatus] = orders.filter(o => o.status === s).length;
    return acc;
  }, {} as Record<OrderStatus, number>);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader title="Online Orders" subtitle={`${orders.length} total orders · ${orders.filter(o => ['pending','confirmed','processing'].includes(o.status)).length} active`} />

      {/* Status Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10, marginBottom: 20 }}>
        {(Object.keys(STATUS_CONFIG) as OrderStatus[]).map(s => {
          const cfg = STATUS_CONFIG[s];
          return (
            <button key={s} onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}
              style={{ background: statusFilter === s ? '#FFF4DC' : '#fff', border: `1.5px solid ${statusFilter === s ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 10, padding: '12px 10px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.15s' }}>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color: statusFilter === s ? '#C98219' : '#302A24' }}>{statusCounts[s]}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: statusFilter === s ? '#C98219' : '#78845A', marginTop: 2 }}>{cfg.label}</div>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '12px 16px', marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9d8f7e' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search order # or customer…"
            style={{ width: '100%', padding: '7px 12px 7px 30px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
            onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Filter size={13} style={{ color: '#78845A' }} />
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as typeof statusFilter)}
            style={{ padding: '7px 10px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }}>
            <option value="all">All Statuses</option>
            {(Object.keys(STATUS_CONFIG) as OrderStatus[]).map(s => <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>)}
          </select>
        </div>
        <div style={{ marginLeft: 'auto', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>
          <strong style={{ color: '#302A24' }}>{filtered.length}</strong> orders
        </div>
      </div>

      {/* Orders Table */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <TH>Order #</TH>
                <TH>Customer</TH>
                <TH>Items</TH>
                <TH>Amount</TH>
                <TH>Payment</TH>
                <TH>Status</TH>
                <TH>Date</TH>
                <TH>Actions</TH>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => {
                const cfg = STATUS_CONFIG[order.status];
                const next = nextStatus(order.status);
                return (
                  <tr key={order.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#E5A02B' }}>{order.orderNumber}</div>
                      {order.trackingId && <div style={{ fontSize: 10.5, color: '#9d8f7e' }}>Track: {order.trackingId}</div>}
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, color: '#302A24' }}>{order.customerName}</div>
                      <div style={{ fontSize: 11.5, color: '#78845A' }}>{order.customerPhone}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{order.items.length} item{order.items.length > 1 ? 's' : ''}</div>
                      <div style={{ fontSize: 11, color: '#9d8f7e' }}>{order.items[0].productName}{order.items.length > 1 ? ` +${order.items.length - 1} more` : ''}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(order.total)}</div>
                      {order.deliveryFee > 0 && <div style={{ fontSize: 10.5, color: '#9d8f7e' }}>+₹{order.deliveryFee} delivery</div>}
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <Badge variant={order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'pending' ? 'warning' : 'danger'} size="sm">
                        {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                      </Badge>
                      <div style={{ fontSize: 10.5, color: '#9d8f7e', marginTop: 2 }}>{order.paymentMethod.toUpperCase()}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <Badge variant={cfg.badge as any} size="sm" dot>{cfg.label}</Badge>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#302A24' }}>{formatDate(order.createdAt)}</div>
                      {order.estimatedDelivery && <div style={{ fontSize: 10.5, color: '#78845A' }}>Est: {formatDate(order.estimatedDelivery)}</div>}
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ display: 'flex', gap: 5, flexWrap: 'nowrap' }}>
                        <button onClick={() => setViewOrder(order)} style={{ padding: '5px 8px', border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', transition: 'all 0.15s' }} onMouseEnter={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.background = '#FFF4DC'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = '#E9DCC3'; e.currentTarget.style.background = '#fff'; }}>
                          <Eye size={12} /> View
                        </button>
                        {next && order.status !== 'cancelled' && (
                          <button onClick={() => updateStatus(order.id, next)} style={{ padding: '5px 8px', border: '1px solid #E5A02B', borderRadius: 6, background: '#FFF4DC', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#C98219', fontWeight: 600, whiteSpace: 'nowrap', transition: 'background 0.15s' }} onMouseEnter={e => (e.currentTarget.style.background = '#E5A02B') && void (e.currentTarget.style.color = '#fff')} onMouseLeave={e => (e.currentTarget.style.background = '#FFF4DC') && void (e.currentTarget.style.color = '#C98219')}>
                            → {STATUS_CONFIG[next].label}
                          </button>
                        )}
                        {!['delivered', 'cancelled'].includes(order.status) && (
                          <button onClick={() => cancelOrder(order.id)} style={{ padding: '5px 8px', border: '1px solid #fca5a5', borderRadius: 6, background: '#fee2e2', cursor: 'pointer', display: 'flex', alignItems: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#dc2626', transition: 'background 0.15s' }}>
                            <XCircle size={12} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A' }}>No orders found.</div>
          )}
        </div>
      </div>

      {/* Order Detail Drawer/Modal */}
      {viewOrder && (
        <Modal isOpen={!!viewOrder} onClose={() => setViewOrder(null)} title={`Order ${viewOrder.orderNumber}`} subtitle={`Placed on ${formatDateTime(viewOrder.createdAt)}`} size="lg"
          footer={
            <>
              <Button variant="secondary" onClick={() => setViewOrder(null)}>Close</Button>
              {nextStatus(viewOrder.status) && viewOrder.status !== 'cancelled' && (
                <Button variant="primary" onClick={() => { updateStatus(viewOrder.id, nextStatus(viewOrder.status)!); }}>
                  Move to {STATUS_CONFIG[nextStatus(viewOrder.status)!].label}
                </Button>
              )}
            </>
          }
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Customer Info */}
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Customer Details</div>
              <div style={{ background: '#FFFAF0', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                {[
                  { label: 'Name', value: viewOrder.customerName },
                  { label: 'Phone', value: viewOrder.customerPhone },
                  { label: 'Email', value: viewOrder.customerEmail || '—' },
                ].map(r => (
                  <div key={r.label}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A' }}>{r.label}: </span>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, color: '#302A24' }}>{r.value}</span>
                  </div>
                ))}
                <div style={{ marginTop: 4 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 2 }}>Delivery Address</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24', lineHeight: 1.4 }}>{viewOrder.deliveryAddress}</div>
                </div>
              </div>
            </div>
            {/* Order Status */}
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Order Status</div>
              <div style={{ background: '#FFFAF0', borderRadius: 10, padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <Badge variant={STATUS_CONFIG[viewOrder.status].badge as any} size="md" dot>{STATUS_CONFIG[viewOrder.status].label}</Badge>
                </div>
                <div style={{ display: 'flex', gap: 0, position: 'relative' }}>
                  {STATUS_FLOW.map((s, i) => {
                    const done = STATUS_FLOW.indexOf(viewOrder.status) >= i;
                    return (
                      <div key={s} style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: done ? '#E5A02B' : '#E9DCC3', margin: '0 auto 4px', zIndex: 1, position: 'relative' }} />
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 9, color: done ? '#C98219' : '#9d8f7e', fontWeight: done ? 600 : 400 }}>{STATUS_CONFIG[s].label}</div>
                        {i < STATUS_FLOW.length - 1 && (
                          <div style={{ position: 'absolute', top: 4, left: '50%', width: '100%', height: 2, background: STATUS_FLOW.indexOf(viewOrder.status) > i ? '#E5A02B' : '#E9DCC3' }} />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>Payment: <strong style={{ color: viewOrder.paymentStatus === 'paid' ? '#78845A' : '#dc2626' }}>{viewOrder.paymentStatus.toUpperCase()}</strong> · {viewOrder.paymentMethod.toUpperCase()}</div>
                  {viewOrder.trackingId && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>Tracking: <strong style={{ color: '#302A24' }}>{viewOrder.trackingId}</strong></div>}
                  {viewOrder.estimatedDelivery && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>Est. Delivery: <strong style={{ color: '#302A24' }}>{formatDate(viewOrder.estimatedDelivery)}</strong></div>}
                </div>
              </div>
            </div>
          </div>
          {/* Order Items */}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Order Items</div>
            <div style={{ background: '#FFFAF0', borderRadius: 10, overflow: 'hidden' }}>
              {viewOrder.items.map((item, i) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderBottom: i < viewOrder.items.length - 1 ? '1px solid #E9DCC3' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 7, background: '#FFF4DC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Package size={15} style={{ color: '#E5A02B' }} /></div>
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, color: '#302A24' }}>{item.productName}</div>
                      <div style={{ fontSize: 11, color: '#78845A' }}>{item.quantity} {item.unit} × {formatCurrency(item.unitPrice)}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(item.total)}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Totals */}
          <div style={{ marginTop: 14, background: '#FFFAF0', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 5 }}>
            {[
              { label: 'Subtotal', value: formatCurrency(viewOrder.subtotal) },
              { label: 'Delivery Fee', value: formatCurrency(viewOrder.deliveryFee) },
              { label: 'GST', value: formatCurrency(viewOrder.gstAmount) },
              { label: 'Discount', value: `-${formatCurrency(viewOrder.discount)}` },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>{r.label}</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{r.value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 6, borderTop: '1.5px solid #E9DCC3', marginTop: 2 }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Total</span>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(viewOrder.total)}</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default OnlineOrdersPage;
