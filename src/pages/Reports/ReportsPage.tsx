import React, { useState } from 'react';
import { Download, BarChart3, TrendingUp, Package, Users, Truck, Clock } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import {
  monthlySalesData, categoryRevenueData, weeklyOrdersData,
  products, suppliers, customers, purchases, recentSales,
} from '../../data/mockData';
import { formatCurrency, formatCurrencyShort, daysUntilExpiry } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

type ReportTab = 'sales' | 'inventory' | 'purchases' | 'customers' | 'suppliers' | 'expiry' | 'finance';

const TABS: { key: ReportTab; label: string; icon: React.ReactNode }[] = [
  { key: 'sales', label: 'Sales Report', icon: <TrendingUp size={14} /> },
  { key: 'inventory', label: 'Inventory', icon: <Package size={14} /> },
  { key: 'purchases', label: 'Purchases', icon: <Truck size={14} /> },
  { key: 'customers', label: 'Customers', icon: <Users size={14} /> },
  { key: 'suppliers', label: 'Suppliers', icon: <Truck size={14} /> },
  { key: 'expiry', label: 'Expiry Report', icon: <Clock size={14} /> },
  { key: 'finance', label: 'Financial', icon: <BarChart3 size={14} /> },
];

const PIE_COLORS = ['#E5A02B', '#C98219', '#78845A', '#9aaa70', '#F1C66A', '#513B28', '#302A24'];

const CT = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 8, padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 12 }}>
      <p style={{ fontWeight: 600, color: '#302A24', marginBottom: 4 }}>{label}</p>
      {payload.map((e: any, i: number) => (
        <p key={i} style={{ color: e.color, margin: '2px 0' }}>{e.name}: {typeof e.value === 'number' && e.value > 999 ? formatCurrencyShort(e.value) : e.value}</p>
      ))}
    </div>
  );
};

const TH = ({ c, right }: { c: React.ReactNode; right?: boolean }) => (
  <th style={{ padding: '9px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: right ? 'right' : 'left', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3', whiteSpace: 'nowrap' }}>{c}</th>
);
const TD = ({ c, right, bold }: { c: React.ReactNode; right?: boolean; bold?: boolean }) => (
  <td style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', textAlign: right ? 'right' : 'left', borderBottom: '1px solid #FFFAF0', fontWeight: bold ? 700 : 400 }}>{c}</td>
);

const ReportsPage: React.FC = () => {
  const [tab, setTab] = useState<ReportTab>('sales');
  const [dateRange, setDateRange] = useState('this_month');

  const handleExport = () => showToast.success('Report exported as CSV successfully.');

  const salesTotal = recentSales.reduce((s, r) => s + r.total, 0);
  const avgOrderValue = salesTotal / recentSales.length;
  const totalRevenue = monthlySalesData.reduce((s, d) => s + d.revenue, 0);
  const topProducts = [...products].sort((a, b) => b.sellingPrice * b.quantity - a.sellingPrice * a.quantity).slice(0, 8);
  const nearExpiry = products.filter(p => p.expiryDate && daysUntilExpiry(p.expiryDate) <= 90 && daysUntilExpiry(p.expiryDate) > 0).sort((a, b) => daysUntilExpiry(a.expiryDate!) - daysUntilExpiry(b.expiryDate!));
  const expiredProds = products.filter(p => p.expiryDate && daysUntilExpiry(p.expiryDate) <= 0);

  const KPI = ({ label, value, sub, color = '#302A24' }: { label: string; value: string; sub?: string; color?: string }) => (
    <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, padding: '14px 16px' }}>
      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A', marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e', marginTop: 2 }}>{sub}</div>}
    </div>
  );

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Comprehensive business intelligence and performance reports"
        actions={
          <div style={{ display: 'flex', gap: 10 }}>
            <select value={dateRange} onChange={e => setDateRange(e.target.value)}
              style={{ padding: '7px 12px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', color: '#302A24' }}>
              <option value="today">Today</option>
              <option value="this_week">This Week</option>
              <option value="this_month">This Month</option>
              <option value="last_3_months">Last 3 Months</option>
              <option value="this_year">This Year</option>
            </select>
            <Button variant="secondary" icon={<Download size={14} />} onClick={handleExport}>Export CSV</Button>
          </div>
        }
      />

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid #E9DCC3', overflowX: 'auto', paddingBottom: 0 }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', background: 'none', border: 'none', borderBottom: tab === t.key ? '2px solid #E5A02B' : '2px solid transparent', marginBottom: -2, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: tab === t.key ? 600 : 400, color: tab === t.key ? '#E5A02B' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'color 0.15s' }}>
            {t.icon}{t.label}
          </button>
        ))}
      </div>

      {/* ── Sales Report ── */}
      {tab === 'sales' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Total Revenue" value={formatCurrencyShort(totalRevenue)} sub="6-month total" color="#E5A02B" />
            <KPI label="Total Orders" value={String(recentSales.length + 15)} sub="All channels" />
            <KPI label="Avg. Order Value" value={formatCurrency(avgOrderValue)} sub="Per transaction" color="#78845A" />
            <KPI label="Best Month" value="November" sub="+12.4% growth" color="#78845A" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>Monthly Revenue Trend</h3>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={monthlySalesData}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#E5A02B" stopOpacity={0.3} /><stop offset="95%" stopColor="#E5A02B" stopOpacity={0} /></linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#78845A" stopOpacity={0.2} /><stop offset="95%" stopColor="#78845A" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" />
                  <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                  <Tooltip content={<CT />} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, paddingTop: 8 }} />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#E5A02B" strokeWidth={2.5} fill="url(#g1)" dot={{ fill: '#E5A02B', r: 4 }} />
                  <Area type="monotone" dataKey="sales" name="Sales" stroke="#78845A" strokeWidth={2} fill="url(#g2)" dot={{ fill: '#78845A', r: 3 }} />
                  <Area type="monotone" dataKey="purchases" name="Purchases" stroke="#C98219" strokeWidth={1.5} fill="none" strokeDasharray="4 2" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 14px' }}>Sales by Channel</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={[{ name: 'POS', value: 48 }, { name: 'Retail', value: 32 }, { name: 'Online', value: 20 }]} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={4} dataKey="value">
                    {['#E5A02B', '#78845A', '#C98219'].map((c, i) => <Cell key={i} fill={c} />)}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}%`, 'Share']} contentStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, border: '1px solid #E9DCC3', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[{ label: 'POS Billing', value: '48%', color: '#E5A02B' }, { label: 'Retail Sales', value: '32%', color: '#78845A' }, { label: 'Online Orders', value: '20%', color: '#C98219' }].map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color }} />
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#513B28' }}>{r.label}</span>
                    </div>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 700, color: '#302A24' }}>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Weekly Orders */}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Weekly Order Volume by Channel</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyOrdersData} barSize={12} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" vertical={false} />
                <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CT />} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 11 }} />
                <Bar dataKey="pos" name="POS" fill="#E5A02B" radius={[3, 3, 0, 0]} />
                <Bar dataKey="retail" name="Retail" fill="#78845A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="online" name="Online" fill="#F1C66A" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── Inventory Report ── */}
      {tab === 'inventory' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Total SKUs" value={String(products.length)} sub="Unique products" />
            <KPI label="In Stock" value={String(products.filter(p => p.quantity > p.minStockLevel).length)} color="#78845A" />
            <KPI label="Total Stock Value" value={formatCurrencyShort(products.reduce((s, p) => s + p.quantity * p.purchasePrice, 0))} color="#E5A02B" />
            <KPI label="Low / Out of Stock" value={String(products.filter(p => p.quantity <= p.minStockLevel).length)} color="#dc2626" />
          </div>
          {/* Category distribution */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Stock by Category (Revenue Value)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={categoryRevenueData} layout="vertical" barSize={14}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" horizontal={false} />
                  <XAxis type="number" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                  <YAxis type="category" dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#513B28' }} axisLine={false} tickLine={false} width={100} />
                  <Tooltip content={<CT />} />
                  <Bar dataKey="value" name="Revenue" fill="#E5A02B" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 14px' }}>Stock Health</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={[{ name: 'Healthy', value: 12 }, { name: 'Low Stock', value: 3 }, { name: 'Out of Stock', value: 1 }]} cx="50%" cy="50%" outerRadius={65} paddingAngle={3} dataKey="value">
                    {['#78845A', '#E5A02B', '#dc2626'].map((c, i) => <Cell key={i} fill={c} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, border: '1px solid #E9DCC3', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                {[{ l: 'Healthy Stock', v: 12, c: '#78845A' }, { l: 'Low Stock', v: 3, c: '#E5A02B' }, { l: 'Out of Stock', v: 1, c: '#dc2626' }].map((r, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: r.c }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#513B28' }}>{r.l}</span></div>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 700, color: '#302A24' }}>{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Product performance table */}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #E9DCC3' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>Product Performance</h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr><TH c="Product" /><TH c="Category" /><TH c="Stock" right /><TH c="Purchase Price" right /><TH c="Selling Price" right /><TH c="Margin" right /><TH c="Stock Value" right /></tr></thead>
                <tbody>
                  {topProducts.map(p => (
                    <tr key={p.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                      <TD c={<><div style={{ fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 11, color: '#9d8f7e' }}>{p.brand}</div></>} />
                      <TD c={<Badge variant="saffron" size="sm">{p.category}</Badge>} />
                      <TD c={`${p.quantity} ${p.unit}`} right bold={p.quantity <= p.minStockLevel} />
                      <TD c={formatCurrency(p.purchasePrice)} right />
                      <TD c={formatCurrency(p.sellingPrice)} right />
                      <TD c={<span style={{ color: '#78845A', fontWeight: 600 }}>{((p.sellingPrice - p.purchasePrice) / p.purchasePrice * 100).toFixed(1)}%</span>} right />
                      <TD c={<span style={{ fontWeight: 600 }}>{formatCurrency(p.quantity * p.purchasePrice)}</span>} right />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Purchase Report ── */}
      {tab === 'purchases' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Total POs" value={String(purchases.length)} />
            <KPI label="Total Value" value={formatCurrencyShort(purchases.reduce((s, p) => s + p.total, 0))} color="#E5A02B" />
            <KPI label="Received" value={String(purchases.filter(p => p.status === 'received').length)} color="#78845A" />
            <KPI label="Pending" value={String(purchases.filter(p => ['pending', 'approved'].includes(p.status)).length)} color="#E5A02B" />
          </div>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #E9DCC3' }}><h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>Purchase Orders Summary</h3></div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><TH c="PO Number" /><TH c="Supplier" /><TH c="Items" right /><TH c="Total" right /><TH c="Status" /><TH c="Date" /></tr></thead>
              <tbody>
                {purchases.map(po => (
                  <tr key={po.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <TD c={<span style={{ fontWeight: 700, color: '#E5A02B' }}>{po.purchaseOrderNumber}</span>} />
                    <TD c={po.supplierName} />
                    <TD c={`${po.items.length} items`} right />
                    <TD c={<span style={{ fontWeight: 700 }}>{formatCurrency(po.total)}</span>} right />
                    <TD c={<Badge variant={po.status === 'received' ? 'success' : po.status === 'cancelled' ? 'danger' : po.status === 'approved' ? 'info' : po.status === 'pending' ? 'warning' : 'neutral'} size="sm">{po.status}</Badge>} />
                    <TD c={new Date(po.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Customer Report ── */}
      {tab === 'customers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Total Customers" value={String(customers.length)} />
            <KPI label="Total Revenue" value={formatCurrencyShort(customers.reduce((s, c) => s + c.totalSpending, 0))} color="#E5A02B" />
            <KPI label="Avg. Spending" value={formatCurrency(customers.reduce((s, c) => s + c.totalSpending, 0) / customers.length)} color="#78845A" />
            <KPI label="Outstanding" value={formatCurrencyShort(customers.reduce((s, c) => s + c.outstandingBalance, 0))} color="#dc2626" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 14px' }}>Top Customers by Spending</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={customers.map(c => ({ name: c.name.split(' ')[0], spending: c.totalSpending, outstanding: c.outstandingBalance })).sort((a, b) => b.spending - a.spending)} layout="vertical" barSize={14}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" horizontal={false} />
                  <XAxis type="number" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                  <YAxis type="category" dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#513B28' }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip content={<CT />} />
                  <Bar dataKey="spending" name="Total Spending" fill="#E5A02B" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 14px' }}>By Segment</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={['wholesale', 'premium', 'regular', 'new'].map(s => ({ name: s, value: customers.filter(c => c.segment === s).length }))} cx="50%" cy="50%" outerRadius={65} paddingAngle={4} dataKey="value">
                    {PIE_COLORS.map((c, i) => <Cell key={i} fill={c} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, border: '1px solid #E9DCC3', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              {['wholesale', 'premium', 'regular', 'new'].map((s, i) => (
                <div key={s} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: PIE_COLORS[i] }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#513B28', textTransform: 'capitalize' }}>{s}</span></div>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 700, color: '#302A24' }}>{customers.filter(c => c.segment === s).length}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Supplier Report ── */}
      {tab === 'suppliers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Total Suppliers" value={String(suppliers.length)} />
            <KPI label="Total Purchases" value={formatCurrencyShort(suppliers.reduce((s, x) => s + x.totalPurchaseValue, 0))} color="#E5A02B" />
            <KPI label="Outstanding" value={formatCurrencyShort(suppliers.reduce((s, x) => s + x.outstandingPayment, 0))} color="#dc2626" />
            <KPI label="Cleared" value={String(suppliers.filter(s => s.outstandingPayment === 0).length)} color="#78845A" />
          </div>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Supplier Purchase Value Comparison</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={suppliers.map(s => ({ name: s.name.split(' ')[0], purchases: s.totalPurchaseValue, outstanding: s.outstandingPayment }))} barSize={22} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" vertical={false} />
                <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip content={<CT />} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 11 }} />
                <Bar dataKey="purchases" name="Total Purchases" fill="#E5A02B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="outstanding" name="Outstanding" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><TH c="Supplier" /><TH c="City" /><TH c="Total Purchases" right /><TH c="Outstanding" right /><TH c="Status" /></tr></thead>
              <tbody>
                {suppliers.map(s => (
                  <tr key={s.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <TD c={<><div style={{ fontWeight: 600 }}>{s.name}</div><div style={{ fontSize: 11, color: '#9d8f7e' }}>{s.contactPerson}</div></>} />
                    <TD c={`${s.city}, ${s.state}`} />
                    <TD c={<span style={{ fontWeight: 700 }}>{formatCurrency(s.totalPurchaseValue)}</span>} right />
                    <TD c={<span style={{ color: s.outstandingPayment > 0 ? '#dc2626' : '#78845A', fontWeight: 700 }}>{s.outstandingPayment > 0 ? formatCurrency(s.outstandingPayment) : 'Cleared'}</span>} right />
                    <TD c={<Badge variant={s.outstandingPayment === 0 ? 'success' : s.outstandingPayment > 50000 ? 'danger' : 'warning'} size="sm">{s.outstandingPayment === 0 ? 'Cleared' : s.outstandingPayment > 50000 ? 'High Balance' : 'Pending'}</Badge>} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Expiry Report ── */}
      {tab === 'expiry' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Near Expiry (90d)" value={String(nearExpiry.length)} color="#E5A02B" />
            <KPI label="Expired" value={String(expiredProds.length)} color="#dc2626" />
            <KPI label="At-Risk Stock Value" value={formatCurrencyShort(nearExpiry.reduce((s, p) => s + p.quantity * p.sellingPrice, 0))} color="#856404" />
            <KPI label="Safe Products" value={String(products.filter(p => !p.expiryDate || daysUntilExpiry(p.expiryDate) > 90).length)} color="#78845A" />
          </div>
          {expiredProds.length > 0 && (
            <div style={{ background: '#fff', border: '1.5px solid #fca5a5', borderRadius: 14, overflow: 'hidden' }}>
              <div style={{ padding: '14px 20px', background: '#fee2e2', borderBottom: '1px solid #fca5a5' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#dc2626', margin: 0 }}>🚨 Expired Products — Immediate Action Required</h3>
              </div>
              {expiredProds.map(p => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #FFFAF0' }}>
                  <div><div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{p.name}</div><div style={{ fontSize: 11.5, color: '#78845A' }}>Batch: {p.batchNumber}</div></div>
                  <div style={{ textAlign: 'right' }}><Badge variant="danger">Expired</Badge><div style={{ fontSize: 11, color: '#9d8f7e', marginTop: 3 }}>{p.quantity} {p.unit} · {new Date(p.expiryDate!).toLocaleDateString('en-IN')}</div></div>
                </div>
              ))}
            </div>
          )}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid #E9DCC3' }}><h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: 0 }}>⏰ Near Expiry (within 90 days)</h3></div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><TH c="Product" /><TH c="Batch" /><TH c="Stock" right /><TH c="Stock Value" right /><TH c="Expiry Date" /><TH c="Days Left" right /></tr></thead>
              <tbody>
                {nearExpiry.map(p => {
                  const days = daysUntilExpiry(p.expiryDate!);
                  return (
                    <tr key={p.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                      <TD c={<><div style={{ fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 11, color: '#9d8f7e' }}>{p.brand}</div></>} />
                      <TD c={<code style={{ fontSize: 11, background: '#FFFAF0', padding: '2px 6px', borderRadius: 4 }}>{p.batchNumber}</code>} />
                      <TD c={`${p.quantity} ${p.unit}`} right />
                      <TD c={<span style={{ fontWeight: 600 }}>{formatCurrency(p.quantity * p.sellingPrice)}</span>} right />
                      <TD c={new Date(p.expiryDate!).toLocaleDateString('en-IN')} />
                      <TD c={<span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, color: days <= 30 ? '#dc2626' : days <= 60 ? '#E5A02B' : '#78845A' }}>{days}d</span>} right />
                    </tr>
                  );
                })}
                {nearExpiry.length === 0 && <tr><td colSpan={6} style={{ padding: '32px', textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A' }}>✅ No products nearing expiry in the next 90 days.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Finance Report ── */}
      {tab === 'finance' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Total Revenue" value={formatCurrencyShort(totalRevenue)} color="#78845A" />
            <KPI label="Total Expenses" value={formatCurrencyShort(monthlySalesData.reduce((s, d) => s + d.purchases, 0) + 93500 * 6)} color="#dc2626" />
            <KPI label="Gross Profit" value={formatCurrencyShort(totalRevenue * 0.24)} color="#E5A02B" />
            <KPI label="Profit Margin" value="24.2%" color="#78845A" sub="Gross margin" />
          </div>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Revenue vs Expense (6 Months)</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={monthlySalesData.map(d => ({ name: d.name, Revenue: d.revenue, Expenses: d.purchases + 93500, Profit: d.revenue - d.purchases - 93500 }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" />
                <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CT />} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, paddingTop: 8 }} />
                <Line type="monotone" dataKey="Revenue" stroke="#E5A02B" strokeWidth={2.5} dot={{ fill: '#E5A02B', r: 4 }} />
                <Line type="monotone" dataKey="Expenses" stroke="#dc2626" strokeWidth={2} dot={{ fill: '#dc2626', r: 3 }} strokeDasharray="4 2" />
                <Line type="monotone" dataKey="Profit" stroke="#78845A" strokeWidth={2} dot={{ fill: '#78845A', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;
