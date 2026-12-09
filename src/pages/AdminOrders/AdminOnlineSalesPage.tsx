import React, { useState } from 'react';
import { Download, TrendingUp, IndianRupee, Package, Users, ShoppingCart, XCircle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { ALL_ADMIN_STORE_ORDERS } from '../../data/shopData';
import { formatCurrency, formatCurrencyShort, formatDate } from '../../utils/formatters';
import { STATUS_LABELS } from '../../types/shop';
import { showToast } from '../../components/common/Toast';

const CT = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 8, padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 12 }}>
      <p style={{ fontWeight: 600, color: '#302A24', marginBottom: 4 }}>{label}</p>
      {payload.map((e: any, i: number) => (
        <p key={i} style={{ color: e.color, margin: '2px 0' }}>{e.name}: {typeof e.value === 'number' && e.value > 100 ? formatCurrencyShort(e.value) : e.value}</p>
      ))}
    </div>
  );
};

const TH = ({ c, right }: { c: React.ReactNode; right?: boolean }) => (
  <th style={{ padding: '9px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: right ? 'right' : 'left', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3', whiteSpace: 'nowrap' }}>{c}</th>
);

const AdminOnlineSalesPage: React.FC = () => {
  const [dateRange, setDateRange] = useState('this_month');
  const orders = ALL_ADMIN_STORE_ORDERS;

  const paidOrders = orders.filter(o => o.paymentStatus === 'paid');
  const totalRevenue = paidOrders.reduce((s, o) => s + o.total, 0);
  const avgOrderValue = paidOrders.length > 0 ? totalRevenue / paidOrders.length : 0;

  // Product performance aggregation
  const productMap = new Map<string, { name: string; qty: number; revenue: number }>();
  orders.forEach(order => {
    order.items.forEach(item => {
      const existing = productMap.get(item.productId) || { name: item.productName, qty: 0, revenue: 0 };
      productMap.set(item.productId, { name: item.productName, qty: existing.qty + item.quantity, revenue: existing.revenue + item.total });
    });
  });
  const topProducts = [...productMap.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 8);

  // Status distribution
  const statusDist = (Object.keys(STATUS_LABELS) as (keyof typeof STATUS_LABELS)[]).map(s => ({
    name: STATUS_LABELS[s],
    value: orders.filter(o => o.status === s).length,
  })).filter(s => s.value > 0);

  // Revenue trend (simulate daily data from orders)
  const revenueTrend = [
    { name: '5 Nov', orders: 1, revenue: 754 },
    { name: '6 Nov', orders: 0, revenue: 0 },
    { name: '7 Nov', orders: 0, revenue: 0 },
    { name: '8 Nov', orders: 1, revenue: 801.52 },
    { name: '9 Nov', orders: 1, revenue: 1206.7 },
    { name: '10 Nov', orders: 3, revenue: orders.filter(o => o.createdAt.startsWith('2024-11-10')).reduce((s, o) => s + o.total, 0) },
  ];

  // Payment method distribution
  const paymentDist = [
    { name: 'UPI', value: orders.filter(o => o.paymentMethod === 'upi').length, fill: '#E5A02B' },
    { name: 'Card', value: orders.filter(o => o.paymentMethod === 'card').length, fill: '#78845A' },
    { name: 'Cash', value: orders.filter(o => o.paymentMethod === 'cash').length, fill: '#C98219' },
    { name: 'Other', value: orders.filter(o => o.paymentMethod === 'other').length, fill: '#9d8f7e' },
  ].filter(d => d.value > 0);

  const KPI = ({ label, value, sub, icon, color = '#302A24', bg = '#FFF4DC', iconColor = '#E5A02B' }: any) => (
    <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 42, height: 42, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: iconColor, flexShrink: 0 }}>{icon}</div>
      <div>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color }}>{value}</div>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{label}</div>
        {sub && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>{sub}</div>}
      </div>
    </div>
  );

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Online Sales Report"
        subtitle="Performance analytics for IndianMart Online Store"
        breadcrumb="Admin Dashboard → Online Sales"
        actions={
          <div style={{ display: 'flex', gap: 10 }}>
            <select value={dateRange} onChange={e => setDateRange(e.target.value)}
              style={{ padding: '7px 12px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', color: '#302A24' }}>
              <option value="today">Today</option>
              <option value="this_week">This Week</option>
              <option value="this_month">This Month</option>
              <option value="last_3_months">Last 3 Months</option>
            </select>
            <Button variant="secondary" icon={<Download size={14} />} onClick={() => showToast.success('Report exported as CSV.')}>Export</Button>
          </div>
        }
      />

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14, marginBottom: 24 }}>
        <KPI label="Total Online Revenue" value={formatCurrencyShort(totalRevenue)} sub="Paid orders only" icon={<IndianRupee size={20} />} color="#E5A02B" bg="#FFF4DC" iconColor="#E5A02B" />
        <KPI label="Total Orders" value={orders.length} sub="All statuses" icon={<ShoppingCart size={20} />} bg="#dbeafe" iconColor="#1e40af" />
        <KPI label="Avg. Order Value" value={formatCurrency(avgOrderValue)} sub="Paid orders" icon={<TrendingUp size={20} />} color="#78845A" bg="#e9f0da" iconColor="#78845A" />
        <KPI label="Unique Customers" value={new Set(orders.map(o => o.customerId)).size} icon={<Users size={20} />} bg="#f3e8ff" iconColor="#6b21a8" />
        <KPI label="Products Sold" value={orders.reduce((s, o) => s + o.items.reduce((si, i) => si + i.quantity, 0), 0)} icon={<Package size={20} />} bg="#FFF4DC" iconColor="#E5A02B" />
        <KPI label="Cancelled Orders" value={orders.filter(o => o.status === 'cancelled').length} icon={<XCircle size={20} />} color="#dc2626" bg="#fee2e2" iconColor="#dc2626" />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Daily Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueTrend}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E5A02B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#E5A02B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" />
              <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CT />} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 11 }} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#E5A02B" strokeWidth={2.5} fill="url(#revGrad)" dot={{ fill: '#E5A02B', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 14px' }}>Order Status</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={statusDist} cx="50%" cy="50%" outerRadius={65} paddingAngle={3} dataKey="value">
                {statusDist.map((_, i) => <Cell key={i} fill={['#E5A02B', '#78845A', '#C98219', '#dc2626', '#1e40af', '#6b21a8'][i % 6]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, border: '1px solid #E9DCC3', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 8 }}>
            {statusDist.slice(0, 5).map((s, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: ['#E5A02B', '#78845A', '#C98219', '#dc2626', '#1e40af'][i % 5] }} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#513B28' }}>{s.name}</span>
                </div>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 700, color: '#302A24' }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Top Products */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Top Selling Products</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topProducts.map(p => ({ name: p.name.split(' ').slice(0, 2).join(' '), revenue: p.revenue, qty: p.qty }))} layout="vertical" barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" horizontal={false} />
              <XAxis type="number" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#513B28' }} axisLine={false} tickLine={false} width={100} />
              <Tooltip content={<CT />} />
              <Bar dataKey="revenue" name="Revenue" fill="#E5A02B" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payment Methods */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 14px' }}>Payment Methods</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={paymentDist} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={4} dataKey="value">
                {paymentDist.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, border: '1px solid #E9DCC3', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 10, flexWrap: 'wrap' }}>
            {paymentDist.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: d.fill }} />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#513B28' }}>{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E9DCC3', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>Recent Online Orders</h3>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A' }}>{orders.length} total</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <TH c="Order #" />
                <TH c="Customer" />
                <TH c="Items" right />
                <TH c="Total" right />
                <TH c="Payment" />
                <TH c="Status" />
                <TH c="Date" />
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#E5A02B' }}>{order.orderNumber}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24' }}>{order.customerName}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', textAlign: 'right' }}>{order.items.length}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0', textAlign: 'right' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(order.total)}</span>
                  </td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0' }}>
                    <Badge variant={order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'failed' ? 'danger' : 'warning'} size="sm">{order.paymentStatus.toUpperCase()}</Badge>
                  </td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{STATUS_LABELS[order.status]}</span>
                  </td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#9d8f7e' }}>{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOnlineSalesPage;
