import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Search, Filter, Globe, Clock, CheckCircle, XCircle, RefreshCw, IndianRupee } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import { ALL_ADMIN_STORE_ORDERS } from '../../data/shopData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { STATUS_LABELS, STATUS_BADGE_VARIANT, VALID_TRANSITIONS } from '../../types/shop';
import type { StoreOrder, StoreOrderStatus } from '../../types/shop';
import { showToast } from '../../components/common/Toast';

const BADGE_MAP: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'saffron' | 'olive' | 'neutral'> = {
  success: 'success', warning: 'warning', danger: 'danger', info: 'info',
  saffron: 'saffron', olive: 'olive', neutral: 'neutral',
};

const TH = ({ c, right }: { c: React.ReactNode; right?: boolean }) => (
  <th style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: right ? 'right' : 'left', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3', whiteSpace: 'nowrap' }}>{c}</th>
);

const AdminOnlineOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<StoreOrder[]>(ALL_ADMIN_STORE_ORDERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StoreOrderStatus | 'all'>('all');
  const [dateFilter, setDateFilter] = useState('');

  const updateStatus = (orderId: string, newStatus: StoreOrderStatus, note?: string) => {
    setOrders(os => os.map(o => {
      if (o.id !== orderId) return o;
      const entry = { status: newStatus, timestamp: new Date().toISOString(), changedBy: 'admin' as const, note };
      return { ...o, status: newStatus, updatedAt: new Date().toISOString(), statusHistory: [...o.statusHistory, entry] };
    }));
    showToast.success(`Order status updated to ${STATUS_LABELS[newStatus]}`);
  };

  const filtered = orders.filter(o => {
    const ms = !search || o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.customerName.toLowerCase().includes(search.toLowerCase());
    const mst = statusFilter === 'all' || o.status === statusFilter;
    const md = !dateFilter || o.createdAt.startsWith(dateFilter);
    return ms && mst && md;
  });

  // KPI calculations
  const kpis = {
    total: orders.length,
    pending: orders.filter(o => ['pending', 'payment_pending'].includes(o.status)).length,
    processing: orders.filter(o => ['confirmed', 'processing', 'ready_for_delivery', 'out_for_delivery'].includes(o.status)).length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
    revenue: orders.filter(o => o.paymentStatus === 'paid').reduce((s, o) => s + o.total, 0),
  };

  const statusCounts = (Object.keys(STATUS_LABELS) as StoreOrderStatus[]).reduce((acc, s) => {
    acc[s] = orders.filter(o => o.status === s).length;
    return acc;
  }, {} as Record<StoreOrderStatus, number>);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Online Store Orders"
        subtitle={`${orders.length} customer orders from IndianMart Online Store`}
        breadcrumb="Admin Dashboard → Online Orders"
      />

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Orders', value: kpis.total, icon: <Globe size={18} />, bg: '#FFF4DC', color: '#E5A02B' },
          { label: 'Pending', value: kpis.pending, icon: <Clock size={18} />, bg: '#fff3cd', color: '#856404' },
          { label: 'In Progress', value: kpis.processing, icon: <RefreshCw size={18} />, bg: '#dbeafe', color: '#1e40af' },
          { label: 'Delivered', value: kpis.delivered, icon: <CheckCircle size={18} />, bg: '#d4edda', color: '#1a6335' },
          { label: 'Cancelled', value: kpis.cancelled, icon: <XCircle size={18} />, bg: '#fee2e2', color: '#dc2626' },
          { label: 'Online Revenue', value: formatCurrency(kpis.revenue), icon: <IndianRupee size={18} />, bg: '#FFF4DC', color: '#E5A02B' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: typeof s.value === 'string' ? 15 : 20, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Status filter chips */}
      <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 16 }}>
        <button onClick={() => setStatusFilter('all')}
          style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${statusFilter === 'all' ? '#E5A02B' : '#E9DCC3'}`, background: statusFilter === 'all' ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: statusFilter === 'all' ? 600 : 400, color: statusFilter === 'all' ? '#C98219' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>
          All ({orders.length})
        </button>
        {(['pending', 'confirmed', 'processing', 'ready_for_delivery', 'out_for_delivery', 'delivered', 'cancelled', 'payment_pending', 'return_requested'] as StoreOrderStatus[]).filter(s => statusCounts[s] > 0).map(s => (
          <button key={s} onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}
            style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${statusFilter === s ? '#E5A02B' : '#E9DCC3'}`, background: statusFilter === s ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: statusFilter === s ? 600 : 400, color: statusFilter === s ? '#C98219' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>
            {STATUS_LABELS[s]} ({statusCounts[s]})
          </button>
        ))}
      </div>

      {/* Search + Date filter */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '12px 16px', marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9d8f7e' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search order # or customer name…"
            style={{ width: '100%', padding: '7px 12px 7px 30px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
            onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Filter size={13} style={{ color: '#78845A' }} />
          <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)}
            style={{ padding: '7px 10px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }} />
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
                <TH c="Order #" />
                <TH c="Customer" />
                <TH c="Items" />
                <TH c="Total" right />
                <TH c="Payment" />
                <TH c="Status" />
                <TH c="Date" />
                <TH c="Actions" />
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => {
                const variant = STATUS_BADGE_VARIANT[order.status] || 'neutral';
                const nextStatuses = VALID_TRANSITIONS[order.status] || [];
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
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</div>
                      <div style={{ fontSize: 11, color: '#9d8f7e' }}>{order.items[0]?.productName}{order.items.length > 1 ? ` +${order.items.length - 1}` : ''}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0', textAlign: 'right' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(order.total)}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <Badge variant={order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'failed' ? 'danger' : 'warning'} size="sm">
                        {order.paymentStatus.toUpperCase()}
                      </Badge>
                      <div style={{ fontSize: 10.5, color: '#9d8f7e', marginTop: 2 }}>{order.paymentMethod.toUpperCase()}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <Badge variant={BADGE_MAP[variant] || 'neutral'} size="sm" dot>{STATUS_LABELS[order.status]}</Badge>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#302A24' }}>{formatDate(order.createdAt)}</div>
                      <div style={{ fontSize: 10.5, color: '#9d8f7e' }}>{new Date(order.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ display: 'flex', gap: 5, flexWrap: 'nowrap' }}>
                        <button onClick={() => navigate(`/admin/online-orders/${order.id}`)}
                          style={{ padding: '5px 9px', border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', transition: 'all 0.15s' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.background = '#FFF4DC'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = '#E9DCC3'; e.currentTarget.style.background = '#fff'; }}
                        >
                          <Eye size={12} /> View
                        </button>
                        {nextStatuses.slice(0, 1).map(ns => (
                          <button key={ns} onClick={() => updateStatus(order.id, ns)}
                            style={{ padding: '5px 9px', border: '1px solid #E5A02B', borderRadius: 6, background: '#FFF4DC', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#C98219', fontWeight: 600, whiteSpace: 'nowrap', transition: 'all 0.15s' }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#E5A02B'; e.currentTarget.style.color = '#fff'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = '#FFF4DC'; e.currentTarget.style.color = '#C98219'; }}
                          >
                            → {STATUS_LABELS[ns]}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A' }}>
              No orders found for the selected filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOnlineOrdersPage;
