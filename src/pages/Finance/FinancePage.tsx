import React, { useState } from 'react';
import { TrendingUp, TrendingDown, IndianRupee, ArrowUpRight, ArrowDownRight, Plus } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { transactions as initialTxns, monthlySalesData, suppliers, customers } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Transaction } from '../../types';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 8, padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 12 }}>
        <p style={{ fontWeight: 600, color: '#302A24', marginBottom: 4 }}>{label}</p>
        {payload.map((e: any, i: number) => (
          <p key={i} style={{ color: e.color, margin: '2px 0' }}>{e.name}: {formatCurrency(e.value)}</p>
        ))}
      </div>
    );
  }
  return null;
};

const FinancePage: React.FC = () => {
  const [txns, setTxns] = useState<Transaction[]>(initialTxns);
  const [tab, setTab] = useState<'overview' | 'income' | 'expenses' | 'payables' | 'receivables'>('overview');
  const [showAdd, setShowAdd] = useState(false);
  const [newTxn, setNewTxn] = useState({ type: 'income' as Transaction['type'], category: '', description: '', amount: 0, date: new Date().toISOString().split('T')[0] });

  const totalIncome = txns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = txns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const grossProfit = totalIncome - totalExpenses;
  const totalReceivables = customers.reduce((s, c) => s + c.outstandingBalance, 0);
  const totalPayables = suppliers.reduce((s, s2) => s + s2.outstandingPayment, 0);

  const chartData = monthlySalesData.map(d => ({
    name: d.name,
    Revenue: d.revenue,
    Expenses: d.purchases + 93500,
    Profit: d.revenue - (d.purchases + 93500),
  }));

  const handleAddTxn = () => {
    if (!newTxn.category || !newTxn.description || newTxn.amount <= 0) {
      showToast.error('Please fill all fields with valid values.'); return;
    }
    const t: Transaction = { ...newTxn, id: `txn-${Date.now()}`, createdAt: new Date().toISOString() };
    setTxns(ts => [t, ...ts]);
    showToast.success('Transaction recorded.');
    setShowAdd(false);
    setNewTxn({ type: 'income', category: '', description: '', amount: 0, date: new Date().toISOString().split('T')[0] });
  };

  const INCOME_CATS = ['Sales', 'Online Sales', 'Wholesale', 'Other Income'];
  const EXPENSE_CATS = ['Purchase', 'Operations', 'Salaries', 'Rent', 'Utilities', 'Logistics', 'Marketing', 'Other'];

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'income', label: `Income (${txns.filter(t => t.type === 'income').length})` },
    { key: 'expenses', label: `Expenses (${txns.filter(t => t.type === 'expense').length})` },
    { key: 'payables', label: 'Payables' },
    { key: 'receivables', label: 'Receivables' },
  ];

  const KPI = ({ label, value, sub, color, bg, icon }: { label: string; value: string; sub?: string; color: string; bg: string; icon: React.ReactNode }) => (
    <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '18px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
      </div>
      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 22, fontWeight: 700, color: '#302A24' }}>{value}</div>
      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A', marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: color, marginTop: 3 }}>{sub}</div>}
    </div>
  );

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Finance Overview"
        subtitle="Revenue, expenses, profit and payment tracking"
        actions={<Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowAdd(true)}>Record Transaction</Button>}
      />

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        <KPI label="Total Revenue" value={formatCurrency(totalIncome)} sub="All income recorded" color="#78845A" bg="#e9f0da" icon={<TrendingUp size={20} />} />
        <KPI label="Total Expenses" value={formatCurrency(totalExpenses)} sub="All expenses recorded" color="#dc2626" bg="#fee2e2" icon={<TrendingDown size={20} />} />
        <KPI label="Gross Profit" value={formatCurrency(grossProfit)} sub={grossProfit >= 0 ? '✅ Profitable' : '⚠️ Loss'} color={grossProfit >= 0 ? '#78845A' : '#dc2626'} bg={grossProfit >= 0 ? '#d4edda' : '#fee2e2'} icon={<IndianRupee size={20} />} />
        <KPI label="Profit Margin" value={`${totalIncome > 0 ? ((grossProfit / totalIncome) * 100).toFixed(1) : 0}%`} sub="Revenue basis" color="#E5A02B" bg="#FFF4DC" icon={<ArrowUpRight size={20} />} />
        <KPI label="Pending Receivables" value={formatCurrency(totalReceivables)} sub="From customers" color="#E5A02B" bg="#FFF4DC" icon={<ArrowUpRight size={20} />} />
        <KPI label="Pending Payables" value={formatCurrency(totalPayables)} sub="To suppliers" color="#dc2626" bg="#fee2e2" icon={<ArrowDownRight size={20} />} />
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid #E9DCC3' }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key as typeof tab)}
            style={{ padding: '9px 18px', background: 'none', border: 'none', borderBottom: tab === t.key ? '2px solid #E5A02B' : '2px solid transparent', marginBottom: -2, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: tab === t.key ? 600 : 400, color: tab === t.key ? '#E5A02B' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Revenue vs Expenses */}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Revenue vs Expenses</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }} barSize={14} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" vertical={false} />
                <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, paddingTop: 8 }} />
                <Bar dataKey="Revenue" fill="#78845A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Expenses" fill="#E5A02B" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Profit" fill="#d4edda" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Profit Trend */}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlySalesData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E5A02B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#E5A02B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" />
                <XAxis dataKey="name" tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fill: '#9d8f7e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, fill: '#9d8f7e' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#E5A02B" strokeWidth={2.5} fill="url(#rev2)" dot={{ fill: '#E5A02B', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Summary Breakdown */}
          <div style={{ gridColumn: '1/-1', background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 16px' }}>Financial Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { title: 'Income Breakdown', items: [{ label: 'Sales Income', value: totalIncome * 0.72 }, { label: 'Wholesale Income', value: totalIncome * 0.22 }, { label: 'Other Income', value: totalIncome * 0.06 }], total: totalIncome, color: '#78845A' },
                { title: 'Expense Breakdown', items: [{ label: 'Purchase Costs', value: totalExpenses * 0.65 }, { label: 'Staff Salaries', value: totalExpenses * 0.22 }, { label: 'Operations', value: totalExpenses * 0.13 }], total: totalExpenses, color: '#E5A02B' },
                { title: 'Profit Summary', items: [{ label: 'Gross Profit', value: grossProfit }, { label: 'Operating Expenses', value: -totalExpenses * 0.35 }, { label: 'Net Profit (est.)', value: grossProfit - totalExpenses * 0.35 }], total: grossProfit - totalExpenses * 0.35, color: grossProfit >= 0 ? '#78845A' : '#dc2626' },
              ].map(section => (
                <div key={section.title} style={{ background: '#FFFAF0', borderRadius: 10, padding: '14px 16px' }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', marginBottom: 10 }}>{section.title}</div>
                  {section.items.map(item => (
                    <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A' }}>{item.label}</span>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#302A24' }}>{formatCurrency(Math.abs(item.value))}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1.5px solid #E9DCC3', marginTop: 4 }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#302A24' }}>Total</span>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 800, color: section.color }}>{formatCurrency(Math.abs(section.total))}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Income / Expenses Tab */}
      {(tab === 'income' || tab === 'expenses') && (
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FFFAF0' }}>
                  {['Date', 'Category', 'Description', 'Amount', 'Type'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#78845A', textAlign: h === 'Amount' ? 'right' : 'left', borderBottom: '1px solid #E9DCC3', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {txns.filter(t => t.type === tab).map(txn => (
                  <tr key={txn.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '11px 14px', borderBottom: '1px solid #FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{formatDate(txn.date)}</td>
                    <td style={{ padding: '11px 14px', borderBottom: '1px solid #FFFAF0' }}><Badge variant="saffron" size="sm">{txn.category}</Badge></td>
                    <td style={{ padding: '11px 14px', borderBottom: '1px solid #FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24' }}>{txn.description}</td>
                    <td style={{ padding: '11px 14px', borderBottom: '1px solid #FFFAF0', textAlign: 'right' }}>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: txn.type === 'income' ? '#78845A' : '#dc2626' }}>
                        {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                      </span>
                    </td>
                    <td style={{ padding: '11px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        {txn.type === 'income' ? <ArrowUpRight size={14} style={{ color: '#78845A' }} /> : <ArrowDownRight size={14} style={{ color: '#dc2626' }} />}
                        <Badge variant={txn.type === 'income' ? 'success' : 'danger'} size="sm">{txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}</Badge>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payables Tab */}
      {tab === 'payables' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid #E9DCC3', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24' }}>Supplier Payables</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A' }}>Payments due to suppliers</div>
              </div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: '#dc2626' }}>Total: {formatCurrency(totalPayables)}</div>
            </div>
            {suppliers.filter(s => s.outstandingPayment > 0).map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid #FFFAF0' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{s.name}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{s.contactPerson} · {s.phone}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: '#dc2626' }}>{formatCurrency(s.outstandingPayment)}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>Outstanding</div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => showToast.info(`Payment of ${formatCurrency(s.outstandingPayment)} to ${s.name} marked as paid.`)}>Mark Paid</Button>
                </div>
              </div>
            ))}
            {suppliers.filter(s => s.outstandingPayment === 0).length > 0 && (
              <div style={{ padding: '12px 18px', background: '#d4edda', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16 }}>✅</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#1a6335' }}>{suppliers.filter(s => s.outstandingPayment === 0).length} suppliers have cleared all payments</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Receivables Tab */}
      {tab === 'receivables' && (
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid #E9DCC3', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24' }}>Customer Receivables</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A' }}>Payments due from customers</div>
            </div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: '#E5A02B' }}>Total: {formatCurrency(totalReceivables)}</div>
          </div>
          {customers.filter(c => c.outstandingBalance > 0).map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid #FFFAF0' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{c.name}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{c.phone} · {c.city}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: '#E5A02B' }}>{formatCurrency(c.outstandingBalance)}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>Outstanding</div>
                </div>
                <Button variant="primary" size="sm" onClick={() => showToast.success(`Reminder sent to ${c.name}`)}>Send Reminder</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Transaction Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Record Transaction" size="sm"
        footer={<><Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button><Button variant="primary" onClick={handleAddTxn}>Record</Button></>}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 6 }}>Transaction Type</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {(['income', 'expense'] as Transaction['type'][]).map(t => (
                <button key={t} onClick={() => setNewTxn(f => ({ ...f, type: t }))}
                  style={{ flex: 1, padding: '10px', border: `1.5px solid ${newTxn.type === t ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 8, background: newTxn.type === t ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: newTxn.type === t ? 600 : 400, color: newTxn.type === t ? '#C98219' : '#78845A', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  {t === 'income' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          {[
            { label: 'Category', key: 'category', type: 'select', options: newTxn.type === 'income' ? INCOME_CATS : EXPENSE_CATS },
            { label: 'Description', key: 'description', type: 'text', placeholder: 'Brief description…' },
            { label: 'Amount (₹)', key: 'amount', type: 'number' },
            { label: 'Date', key: 'date', type: 'date' },
          ].map(field => (
            <div key={field.key}>
              <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>{field.label}</label>
              {field.type === 'select' ? (
                <select value={(newTxn as any)[field.key]} onChange={e => setNewTxn(f => ({ ...f, [field.key]: e.target.value }))}
                  style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }}>
                  <option value="">Select category</option>
                  {(field.options || []).map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input type={field.type} value={(newTxn as any)[field.key]} onChange={e => setNewTxn(f => ({ ...f, [field.key]: field.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value }))}
                  placeholder={(field as any).placeholder || ''}
                  style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
                  onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; }}
                />
              )}
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};

export default FinancePage;
