import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, CreditCard, Clock, CheckCircle, XCircle, AlertTriangle, Printer } from 'lucide-react';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { ALL_ADMIN_STORE_ORDERS } from '../../data/shopData';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/formatters';
import { STATUS_LABELS, STATUS_BADGE_VARIANT, VALID_TRANSITIONS } from '../../types/shop';
import type { StoreOrder, StoreOrderStatus } from '../../types/shop';
import { showToast } from '../../components/common/Toast';

const BADGE_MAP: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'saffron' | 'olive' | 'neutral'> = {
  success: 'success', warning: 'warning', danger: 'danger', info: 'info',
  saffron: 'saffron', olive: 'olive', neutral: 'neutral',
};

const TIMELINE_ICONS: Record<string, React.ReactNode> = {
  pending: <Clock size={14} />,
  confirmed: <CheckCircle size={14} />,
  processing: <Package size={14} />,
  ready_for_delivery: <Package size={14} />,
  out_for_delivery: <Package size={14} />,
  delivered: <CheckCircle size={14} />,
  cancelled: <XCircle size={14} />,
  payment_pending: <CreditCard size={14} />,
  payment_failed: <XCircle size={14} />,
  return_requested: <AlertTriangle size={14} />,
  returned: <CheckCircle size={14} />,
};

const AdminOrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<StoreOrder[]>(ALL_ADMIN_STORE_ORDERS);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<StoreOrderStatus | ''>('');
  const [statusNote, setStatusNote] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <div style={{ textAlign: 'center', padding: '64px 20px' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>😕</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#302A24', marginBottom: 10 }}>Order Not Found</h2>
        <Button variant="primary" onClick={() => navigate('/admin/online-orders')}>← Back to Orders</Button>
      </div>
    );
  }

  const updateStatus = (newStatus: StoreOrderStatus, note?: string) => {
    setOrders(os => os.map(o => {
      if (o.id !== id) return o;
      const entry = { status: newStatus, timestamp: new Date().toISOString(), changedBy: 'admin' as const, note };
      return { ...o, status: newStatus, updatedAt: new Date().toISOString(), statusHistory: [...o.statusHistory, entry], ...(note ? { rejectionReason: note } : {}) };
    }));
    showToast.success(`Order status updated to ${STATUS_LABELS[newStatus]}`);
    setShowStatusModal(false);
    setSelectedStatus('');
    setStatusNote('');
  };

  const handleReject = () => {
    if (!rejectReason.trim()) { showToast.error('Please provide a reason for cancellation.'); return; }
    updateStatus('cancelled', rejectReason);
    setShowRejectModal(false);
    setRejectReason('');
  };

  const nextStatuses = VALID_TRANSITIONS[order.status] || [];
  const variant = STATUS_BADGE_VARIANT[order.status] || 'neutral';

  const InfoCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '20px' }}>
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24', margin: '0 0 14px' }}>{title}</h3>
      {children}
    </div>
  );

  const Row = ({ label, value, strong }: { label: string; value: React.ReactNode; strong?: boolean }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '6px 0', borderBottom: '1px solid #FFFAF0', gap: 12 }}>
      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A', flexShrink: 0 }}>{label}</span>
      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: strong ? 700 : 500, color: '#302A24', textAlign: 'right' }}>{value}</span>
    </div>
  );

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate('/admin/online-orders')}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: '#FFFAF0', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#513B28', cursor: 'pointer' }}>
            <ArrowLeft size={14} /> Back
          </button>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#302A24', margin: 0 }}>{order.orderNumber}</h1>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A', margin: '3px 0 0' }}>Placed {formatDateTime(order.createdAt)}</p>
          </div>
          <Badge variant={BADGE_MAP[variant] || 'neutral'} size="md" dot>{STATUS_LABELS[order.status]}</Badge>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {nextStatuses.length > 0 && nextStatuses[0] !== 'cancelled' && (
            <Button variant="primary" size="sm" icon={<CheckCircle size={13} />} onClick={() => { setSelectedStatus(nextStatuses[0]); setShowStatusModal(true); }}>
              Move to {STATUS_LABELS[nextStatuses[0]]}
            </Button>
          )}
          {!['cancelled', 'delivered', 'returned'].includes(order.status) && (
            <Button variant="danger" size="sm" icon={<XCircle size={13} />} onClick={() => setShowRejectModal(true)}>Cancel Order</Button>
          )}
          <Button variant="secondary" size="sm" icon={<Printer size={13} />} onClick={() => { window.print(); showToast.info('Printing order…'); }}>Print</Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Items */}
          <InfoCard title="📦 Order Items">
            <div style={{ marginBottom: 12 }}>
              {order.items.map(item => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 0', borderBottom: '1px solid #FFFAF0' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: 'linear-gradient(135deg, #FFF4DC, #E9DCC3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                    {item.imageEmoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#302A24' }}>{item.productName}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{item.brand} · {item.quantity} {item.unit} × {formatCurrency(item.unitPrice)}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>GST {item.gstPercent}% = {formatCurrency(item.gstAmount)}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>{formatCurrency(item.total)}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Totals */}
            <div style={{ background: '#FFFAF0', borderRadius: 10, padding: '12px 14px' }}>
              {[
                { label: 'Subtotal', value: formatCurrency(order.subtotal) },
                { label: 'GST Total', value: formatCurrency(order.gstAmount) },
                { label: 'Delivery Fee', value: order.deliveryFee === 0 ? 'FREE' : formatCurrency(order.deliveryFee) },
                { label: 'Discount', value: order.discount > 0 ? `-${formatCurrency(order.discount)}` : '—' },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>{r.label}</span>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{r.value}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1.5px solid #E9DCC3', marginTop: 4 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Grand Total</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(order.total)}</span>
              </div>
            </div>
          </InfoCard>

          {/* Status Timeline */}
          <InfoCard title="📋 Order Timeline">
            <div style={{ position: 'relative' }}>
              {order.statusHistory.map((entry, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, paddingBottom: i < order.statusHistory.length - 1 ? 20 : 0, position: 'relative' }}>
                  {/* Line */}
                  {i < order.statusHistory.length - 1 && (
                    <div style={{ position: 'absolute', left: 15, top: 32, bottom: 0, width: 2, background: '#E9DCC3' }} />
                  )}
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: i === order.statusHistory.length - 1 ? '#E5A02B' : '#e9f0da', color: i === order.statusHistory.length - 1 ? '#fff' : '#78845A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
                    {TIMELINE_ICONS[entry.status] || <Clock size={14} />}
                  </div>
                  <div style={{ flex: 1, paddingTop: 5 }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{STATUS_LABELS[entry.status]}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', marginTop: 2 }}>
                      {formatDateTime(entry.timestamp)} · by {entry.changedBy}
                    </div>
                    {entry.note && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#513B28', marginTop: 4, background: '#FFFAF0', borderRadius: 6, padding: '5px 10px' }}>📝 {entry.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          </InfoCard>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Customer */}
          <InfoCard title="👤 Customer">
            <Row label="Name" value={order.customerName} strong />
            <Row label="Email" value={order.customerEmail} />
            <Row label="Phone" value={order.customerPhone} />
          </InfoCard>

          {/* Delivery Address */}
          <InfoCard title="📍 Delivery Address">
            <div style={{ background: '#FFFAF0', borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24', marginBottom: 4 }}>{order.deliveryAddress.recipientName}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#513B28', lineHeight: 1.6 }}>
                {order.deliveryAddress.line1}
                {order.deliveryAddress.line2 ? `, ${order.deliveryAddress.line2}` : ''}<br />
                {order.deliveryAddress.city}, {order.deliveryAddress.state}<br />
                PIN: {order.deliveryAddress.pincode}
              </div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A', marginTop: 6 }}>📞 {order.deliveryAddress.phone}</div>
            </div>
          </InfoCard>

          {/* Payment */}
          <InfoCard title="💳 Payment">
            <Row label="Method" value={order.paymentMethod.toUpperCase()} />
            <Row label="Status" value={
              <Badge variant={order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'failed' ? 'danger' : 'warning'} size="sm">
                {order.paymentStatus.toUpperCase()}
              </Badge>
            } />
            <Row label="Amount" value={formatCurrency(order.total)} strong />
            {order.estimatedDelivery && <Row label="Est. Delivery" value={formatDate(order.estimatedDelivery)} />}
            {order.trackingId && <Row label="Tracking ID" value={order.trackingId} />}
          </InfoCard>

          {/* Quick Actions */}
          {nextStatuses.filter(s => s !== 'cancelled').length > 0 && (
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '16px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24', margin: '0 0 12px' }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {nextStatuses.filter(s => s !== 'cancelled').map(ns => (
                  <button key={ns} onClick={() => updateStatus(ns)}
                    style={{ width: '100%', padding: '10px 14px', background: '#FFF4DC', border: '1.5px solid #E5A02B', borderRadius: 9, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: '#C98219', cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#E5A02B'; e.currentTarget.style.color = '#FFFAF0'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#FFF4DC'; e.currentTarget.style.color = '#C98219'; }}
                  >
                    ✓ Move to {STATUS_LABELS[ns]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Update Modal */}
      <Modal isOpen={showStatusModal} onClose={() => setShowStatusModal(false)} title="Update Order Status" size="sm"
        footer={<><Button variant="secondary" onClick={() => setShowStatusModal(false)}>Cancel</Button><Button variant="primary" onClick={() => selectedStatus && updateStatus(selectedStatus as StoreOrderStatus, statusNote || undefined)}>Confirm Update</Button></>}
      >
        {selectedStatus && (
          <div>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#302A24', marginBottom: 14 }}>
              Update order <strong>{order.orderNumber}</strong> to <strong>{STATUS_LABELS[selectedStatus as StoreOrderStatus]}</strong>?
            </p>
            <div>
              <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Note (optional)</label>
              <textarea value={statusNote} onChange={e => setStatusNote(e.target.value)} placeholder="Add a note for this status change…" rows={3}
                style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
            </div>
          </div>
        )}
      </Modal>

      {/* Reject / Cancel Modal */}
      <Modal isOpen={showRejectModal} onClose={() => setShowRejectModal(false)} title="Cancel Order" subtitle="This will cancel the order and notify the customer." size="sm"
        footer={<><Button variant="secondary" onClick={() => setShowRejectModal(false)}>Back</Button><Button variant="danger" onClick={handleReject}>Cancel Order</Button></>}
      >
        <div>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#302A24', marginBottom: 14 }}>
            Please provide a reason for cancelling order <strong>{order.orderNumber}</strong>.
          </p>
          <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Cancellation Reason *</label>
          <textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)} placeholder="e.g. Out of stock, customer request, payment issue…" rows={3}
            style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
        </div>
      </Modal>
    </div>
  );
};

export default AdminOrderDetailPage;
