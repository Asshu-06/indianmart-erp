import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IndianRupee, ShoppingCart, Package, Users, AlertTriangle,
  Clock, TrendingUp, Truck, ArrowRight, Star, Zap,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import KPICard from '../../components/common/KPICard';
import Badge from '../../components/common/Badge';
import {
  products, recentSales, onlineOrders, notifications,
  monthlySalesData, categoryRevenueData, inventoryStatusData, weeklyOrdersData,
} from '../../data/mockData';
import { formatCurrency, formatCurrencyShort, daysUntilExpiry } from '../../utils/formatters';

const PIE_COLORS_UNUSED = ['#78845A', '#E5A02B', '#dc2626', '#9d8f7e']; void PIE_COLORS_UNUSED;

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 8, padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 12 }}>
        <p style={{ fontWeight: 600, color: '#302A24', marginBottom: 4 }}>{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color, margin: '2px 0' }}>
            {entry.name}: {typeof entry.value === 'number' && entry.value > 1000 ? formatCurrencyShort(entry.value) : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  const lowStockProducts = products.filter(p => p.quantity <= p.minStockLevel);
  const nearExpiryProducts = products.filter(p => p.expiryDate && daysUntilExpiry(p.expiryDate) <= 60 && daysUntilExpiry(p.expiryDate) > 0);
  const pendingOrders = onlineOrders.filter(o => ['pending', 'confirmed', 'processing'].includes(o.status));
  const unreadNotifs = notifications.filter(n => !n.isRead).length;

  const totalRevenue = monthlySalesData.reduce((s, d) => s + d.revenue, 0);
  const totalSales = recentSales.reduce((s, r) => s + r.total, 0);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      {/* Welcome Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #513B28 0%, #302A24 100%)',
          borderRadius: 16, padding: '28px 32px', marginBottom: 28,
          position: 'relative', overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', right: -20, top: -30, width: 180, height: 180, borderRadius: '50%', background: 'rgba(229,160,43,0.15)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 60, bottom: -40, width: 120, height: 120, borderRadius: '50%', background: 'rgba(229,160,43,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 800, color: '#FFFAF0', margin: 0 }}>
            Welcome to IndianMart
          </h1>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#E9DCC3', margin: '6px 0 20px', fontWeight: 300 }}>
            Your business, connected. Your growth, simplified.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/pos')}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', background: '#E5A02B', color: '#FFFAF0', border: 'none', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'background 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#C98219')}
              onMouseLeave={e => (e.currentTarget.style.background = '#E5A02B')}
            >
              <Zap size={14} /> New Bill
            </button>
            <button
              onClick={() => navigate('/products')}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', background: 'rgba(255,255,255,0.1)', color: '#FFFAF0', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'background 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.18)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
            >
              <Package size={14} /> Add Product
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <KPICard
          title="Total Revenue" value={formatCurrencyShort(totalRevenue)}
          change="+12.4%" changeType="positive"
          icon={<IndianRupee size={22} />} iconBg="#FFF4DC" iconColor="#E5A02B"
          subtitle="Last 6 months"
          onClick={() => navigate('/finance')}
        />
        <KPICard
          title="Total Sales" value={formatCurrencyShort(totalSales)}
          change="+8.7%" changeType="positive"
          icon={<ShoppingCart size={22} />} iconBg="#e9f0da" iconColor="#78845A"
          subtitle="Today"
          onClick={() => navigate('/retail')}
        />
        <KPICard
          title="Online Orders" value={String(onlineOrders.length)}
          change={`${pendingOrders.length} pending`} changeType="neutral"
          icon={<TrendingUp size={22} />} iconBg="#dbeafe" iconColor="#1e40af"
          subtitle="Total orders"
          onClick={() => navigate('/orders')}
        />
        <KPICard
          title="Total Products" value={String(products.length)}
          change={`${lowStockProducts.length} low stock`} changeType={lowStockProducts.length > 0 ? 'negative' : 'positive'}
          icon={<Package size={22} />} iconBg="#f3e8ff" iconColor="#6b21a8"
          subtitle="Active SKUs"
          onClick={() => navigate('/products')}
        />
        <KPICard
          title="Low Stock Items" value={String(lowStockProducts.length)}
          change="Needs attention" changeType="negative"
          icon={<AlertTriangle size={22} />} iconBg="#fee2e2" iconColor="#dc2626"
          subtitle="Below minimum"
          onClick={() => navigate('/inventory')}
        />
        <KPICard
          title="Near Expiry" value={String(nearExpiryProducts.length)}
          change="Within 60 days" changeType="negative"
          icon={<Clock size={22} />} iconBg="#fff3cd" iconColor="#856404"
          subtitle="Check inventory"
          onClick={() => navigate('/inventory')}
        />
        <KPICard
          title="Total Customers" value="8"
          change="+2 this month" changeType="positive"
          icon={<Users size={22} />} iconBg="#e9f0da" iconColor="#78845A"
          subtitle="Active customers"
          onClick={() => navigate('/customers')}
        />
        <KPICard
          title="Active Suppliers" value="6"
          change="₹2.2L outstanding" changeType="negative"
          icon={<Truck size={22} />} iconBg="#FFF4DC" iconColor="#E5A02B"
          subtitle="Registered"
          onClick={() => navigate('/suppliers')}
        />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20, marginBottom: 20 }}>
        {/* Monthly Sales */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>
              Revenue & Sales Trend
            </h3>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A', margin: '3px 0 0' }}>Monthly performance overview</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthlySalesData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E5A02B" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#E5A02B" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#78845A" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#78845A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" />
              <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, paddingTop: 8 }} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#E5A02B" strokeWidth={2.5} fill="url(#revGrad)" dot={{ fill: '#E5A02B', r: 4 }} />
              <Area type="monotone" dataKey="sales" name="Sales" stroke="#78845A" strokeWidth={2} fill="url(#salesGrad)" dot={{ fill: '#78845A', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Revenue Pie */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ marginBottom: 14 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>
              Revenue by Category
            </h3>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A', margin: '3px 0 0' }}>Top selling categories</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryRevenueData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                {categoryRevenueData.map((_, index) => (
                  <Cell key={index} fill={['#E5A02B', '#C98219', '#78845A', '#9aaa70', '#F1C66A', '#513B28', '#302A24'][index % 7]} />
                ))}
              </Pie>
              <Tooltip formatter={(v: unknown) => [formatCurrencyShort(v as number), 'Revenue']} contentStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, border: '1px solid #E9DCC3', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 10 }}>
            {categoryRevenueData.slice(0, 4).map((cat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: ['#E5A02B', '#C98219', '#78845A', '#9aaa70'][i] }} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#513B28' }}>{cat.name}</span>
                </div>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#302A24' }}>{formatCurrencyShort(cat.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Weekly Orders by Channel */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>
              Orders by Channel
            </h3>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A', margin: '3px 0 0' }}>This week's order distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyOrdersData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={10} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" vertical={false} />
              <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, paddingTop: 6 }} />
              <Bar dataKey="pos" name="POS" fill="#E5A02B" radius={[3, 3, 0, 0]} />
              <Bar dataKey="online" name="Online" fill="#78845A" radius={[3, 3, 0, 0]} />
              <Bar dataKey="retail" name="Retail" fill="#F1C66A" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Inventory Status */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>
                Inventory Status
              </h3>
              <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A', margin: '3px 0 0' }}>Stock health overview</p>
            </div>
            <button onClick={() => navigate('/inventory')} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#E5A02B', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              View All <ArrowRight size={12} />
            </button>
          </div>
          <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
            {inventoryStatusData.map((item, i) => (
              <div key={i} style={{ flex: 1, background: '#FFFAF0', borderRadius: 10, padding: '12px', textAlign: 'center', border: `1.5px solid ${item.fill}30` }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 22, fontWeight: 700, color: item.fill }}>{item.value}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginTop: 2 }}>{item.name}</div>
              </div>
            ))}
          </div>
          {lowStockProducts.slice(0, 3).map(prod => (
            <div key={prod.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #FFFAF0' }}>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 500, color: '#302A24' }}>{prod.name}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>{prod.category}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: prod.quantity === 0 ? '#dc2626' : '#E5A02B' }}>{prod.quantity} {prod.unit}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#9d8f7e' }}>Min: {prod.minStockLevel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Recent Transactions */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>
              Recent Transactions
            </h3>
            <button onClick={() => navigate('/retail')} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#E5A02B', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              View All <ArrowRight size={12} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {recentSales.map(sale => (
              <div
                key={sale.id}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #FFFAF0', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#FFFAF0')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: sale.saleType === 'pos' ? '#FFF4DC' : sale.saleType === 'online' ? '#dbeafe' : '#e9f0da', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {sale.saleType === 'pos' ? <Star size={15} style={{ color: '#E5A02B' }} /> : sale.saleType === 'online' ? <TrendingUp size={15} style={{ color: '#1e40af' }} /> : <ShoppingCart size={15} style={{ color: '#78845A' }} />}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 500, color: '#302A24' }}>{sale.customerName}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>{sale.invoiceNumber} · {sale.saleType.toUpperCase()}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#302A24' }}>{formatCurrency(sale.total)}</div>
                  <Badge variant={sale.paymentMethod === 'cash' ? 'saffron' : sale.paymentMethod === 'upi' ? 'olive' : 'info'} size="sm">
                    {sale.paymentMethod.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts & Notifications */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>
              Alerts & Insights
            </h3>
            {unreadNotifs > 0 && (
              <span style={{ background: '#E5A02B', color: '#FFFAF0', borderRadius: 20, fontSize: 11, fontWeight: 700, padding: '2px 8px', fontFamily: "'Poppins', sans-serif" }}>
                {unreadNotifs} new
              </span>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {notifications.filter(n => !n.isRead).slice(0, 5).map(notif => (
              <div
                key={notif.id}
                style={{ display: 'flex', gap: 10, padding: '10px 12px', borderRadius: 10, background: '#FFFDF5', border: '1px solid #FFF4DC', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#FFF4DC')}
                onMouseLeave={e => (e.currentTarget.style.background = '#FFFDF5')}
              >
                <span style={{ fontSize: 18, flexShrink: 0 }}>
                  {notif.type === 'low_stock' ? '📦' : notif.type === 'expiry' ? '⏰' : notif.type === 'order' ? '🛒' : notif.type === 'ai_insight' ? '🤖' : '💰'}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#302A24', marginBottom: 2 }}>{notif.title}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{notif.message}</div>
                </div>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: notif.priority === 'high' ? '#dc2626' : notif.priority === 'medium' ? '#E5A02B' : '#78845A', flexShrink: 0, marginTop: 4 }} />
              </div>
            ))}
            <button
              onClick={() => navigate('/notifications')}
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#E5A02B', fontWeight: 600, background: 'none', border: '1px dashed #E5A02B', borderRadius: 8, padding: '8px', cursor: 'pointer', marginTop: 2 }}
            >
              View all notifications →
            </button>
          </div>
        </div>
      </div>

      {/* Top Products & Near Expiry */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Top Selling Products */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>Top Selling Products</h3>
            <button onClick={() => navigate('/reports')} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#E5A02B', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              Reports <ArrowRight size={12} />
            </button>
          </div>
          {products.slice(0, 5).map((prod, i) => (
            <div key={prod.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: i < 4 ? '1px solid #FFFAF0' : 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#FFF4DC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 700, color: '#E5A02B' }}>
                #{i + 1}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 500, color: '#302A24', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{prod.name}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>{prod.category} · {prod.brand}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#302A24' }}>{formatCurrency(prod.sellingPrice)}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A' }}>{prod.quantity} {prod.unit}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Near Expiry Products */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>Expiry Alerts</h3>
            <button onClick={() => navigate('/inventory')} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#E5A02B', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              Inventory <ArrowRight size={12} />
            </button>
          </div>
          {nearExpiryProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: '#78845A', fontFamily: "'Poppins', sans-serif", fontSize: 13 }}>
              ✅ No products nearing expiry
            </div>
          ) : (
            nearExpiryProducts.map((prod, i) => {
              const days = prod.expiryDate ? daysUntilExpiry(prod.expiryDate) : 999;
              return (
                <div key={prod.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 0', borderBottom: i < nearExpiryProducts.length - 1 ? '1px solid #FFFAF0' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: days <= 30 ? '#dc2626' : '#E5A02B', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 500, color: '#302A24' }}>{prod.name}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>Batch: {prod.batchNumber}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 700, color: days <= 30 ? '#dc2626' : '#E5A02B' }}>{days} days left</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>{prod.quantity} {prod.unit}</div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
