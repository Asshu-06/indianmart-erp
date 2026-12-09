import React, { useState } from 'react';
import { Plus, Eye, Edit2, Trash2, Phone, Mail, MapPin, Star, Crown, Users } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import SearchInput from '../../components/common/SearchInput';
import { customers as initialCustomers, recentSales } from '../../data/mockData';
import { formatCurrency, formatDate, getInitials } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Customer } from '../../types';

const SEGMENT_CFG = {
  regular: { label: 'Regular', badge: 'neutral' as const, icon: '👤' },
  wholesale: { label: 'Wholesale', badge: 'info' as const, icon: '🏪' },
  premium: { label: 'Premium', badge: 'saffron' as const, icon: '👑' },
  new: { label: 'New', badge: 'olive' as const, icon: '🌟' },
};

const AVATAR_COLORS = ['#E5A02B', '#78845A', '#513B28', '#C98219', '#9aaa70', '#302A24'];

const emptyCustomer: Omit<Customer, 'id' | 'createdAt' | 'totalSpending' | 'outstandingBalance' | 'loyaltyPoints'> = {
  name: '', phone: '', email: '', address: '', city: '', segment: 'regular',
};

// Stable form helpers
const CField = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>{label}</label>
    {children}
  </div>
);
const CInput = ({ value, onChange, placeholder = '' }: { value: string; onChange: (v: string) => void; placeholder?: string }) => (
  <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
    style={{ width: '100%', padding: '8px 11px', border: '1px solid #E2DDD4', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', background: '#F8F6F1', outline: 'none', boxSizing: 'border-box' }}
    onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.12)'; }}
    onBlur={e => { e.currentTarget.style.borderColor = '#E2DDD4'; e.currentTarget.style.boxShadow = 'none'; }}
  />
);

const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [search, setSearch] = useState('');
  const [segmentFilter, setSegmentFilter] = useState<Customer['segment'] | 'all'>('all');
  const [view, setView] = useState<Customer | null>(null);
  const [editModal, setEditModal] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState<Omit<Customer, 'id' | 'createdAt' | 'totalSpending' | 'outstandingBalance' | 'loyaltyPoints'>>(emptyCustomer);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = customers.filter(c => {
    const ms = c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search) || c.city.toLowerCase().includes(search.toLowerCase());
    const mseg = segmentFilter === 'all' || c.segment === segmentFilter;
    return ms && mseg;
  });

  const openAdd = () => { setEditing(null); setForm(emptyCustomer); setEditModal(true); };
  const openEdit = (c: Customer) => { setEditing(c); setForm({ name: c.name, phone: c.phone, email: c.email || '', address: c.address || '', city: c.city, segment: c.segment }); setEditModal(true); };

  const handleSave = () => {
    if (!form.name || !form.phone) { showToast.error('Name and phone are required.'); return; }
    if (editing) {
      setCustomers(cs => cs.map(c => c.id === editing.id ? { ...c, ...form } : c));
      showToast.success('Customer updated.');
    } else {
      const newC: Customer = { ...form, id: `cust-${Date.now()}`, totalSpending: 0, outstandingBalance: 0, loyaltyPoints: 0, createdAt: new Date().toISOString() };
      setCustomers(cs => [newC, ...cs]);
      showToast.success('Customer added.');
    }
    setEditModal(false);
  };

  const customerSales = (id: string) => recentSales.filter(s => s.customerId === id);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Customer Management"
        subtitle={`${customers.length} registered customers`}
        actions={<Button variant="primary" icon={<Plus size={15} />} onClick={openAdd}>Add Customer</Button>}
      />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Total Customers', value: String(customers.length), icon: <Users size={18} />, bg: '#FFF4DC', color: '#E5A02B' },
          { label: 'Total Revenue', value: formatCurrency(customers.reduce((s, c) => s + c.totalSpending, 0)), icon: <Star size={18} />, bg: '#e9f0da', color: '#78845A' },
          { label: 'Outstanding', value: formatCurrency(customers.reduce((s, c) => s + c.outstandingBalance, 0)), icon: <Crown size={18} />, bg: '#fee2e2', color: '#dc2626' },
          { label: 'Premium Customers', value: String(customers.filter(c => c.segment === 'premium').length), icon: <Crown size={18} />, bg: '#FFF4DC', color: '#E5A02B' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 700, color: '#302A24' }}>{s.value}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name, phone, city…" width={300} />
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => setSegmentFilter('all')} style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${segmentFilter === 'all' ? '#E5A02B' : '#E9DCC3'}`, background: segmentFilter === 'all' ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: segmentFilter === 'all' ? 600 : 400, color: segmentFilter === 'all' ? '#C98219' : '#78845A', cursor: 'pointer' }}>All</button>
          {(Object.keys(SEGMENT_CFG) as Customer['segment'][]).map(seg => (
            <button key={seg} onClick={() => setSegmentFilter(segmentFilter === seg ? 'all' : seg)}
              style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${segmentFilter === seg ? '#E5A02B' : '#E9DCC3'}`, background: segmentFilter === seg ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: segmentFilter === seg ? 600 : 400, color: segmentFilter === seg ? '#C98219' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              {SEGMENT_CFG[seg].icon} {SEGMENT_CFG[seg].label}
            </button>
          ))}
        </div>
      </div>

      {/* Customer Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.map((c, ci) => (
          <div key={c.id} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '20px', transition: 'box-shadow 0.2s' }}
            onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 14px rgba(0,0,0,0.08)'}
            onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: AVATAR_COLORS[ci % AVATAR_COLORS.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, flexShrink: 0 }}>
                  {getInitials(c.name)}
                </div>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{c.name}</div>
                  <div style={{ marginTop: 2 }}><Badge variant={SEGMENT_CFG[c.segment].badge} size="sm">{SEGMENT_CFG[c.segment].icon} {SEGMENT_CFG[c.segment].label}</Badge></div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                <button onClick={() => setView(c)} style={{ width: 28, height: 28, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A' }} onMouseEnter={e => { e.currentTarget.style.background = '#FFF4DC'; e.currentTarget.style.borderColor = '#E5A02B'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                  <Eye size={12} />
                </button>
                <button onClick={() => openEdit(c)} style={{ width: 28, height: 28, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A' }} onMouseEnter={e => { e.currentTarget.style.background = '#e9f0da'; e.currentTarget.style.borderColor = '#78845A'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                  <Edit2 size={12} />
                </button>
                <button onClick={() => setDeleteId(c.id)} style={{ width: 28, height: 28, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#dc2626' }} onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.borderColor = '#fca5a5'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><Phone size={12} style={{ color: '#E5A02B', flexShrink: 0 }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{c.phone}</span></div>
              {c.email && <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><Mail size={12} style={{ color: '#E5A02B', flexShrink: 0 }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{c.email}</span></div>}
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><MapPin size={12} style={{ color: '#E5A02B', flexShrink: 0 }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{c.city}</span></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div style={{ background: '#e9f0da', borderRadius: 8, padding: '10px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#4a5a30', marginBottom: 2 }}>Total Spending</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#78845A' }}>{formatCurrency(c.totalSpending)}</div>
              </div>
              <div style={{ background: c.outstandingBalance > 0 ? '#fee2e2' : '#d4edda', borderRadius: 8, padding: '10px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: c.outstandingBalance > 0 ? '#991b1b' : '#1a6335', marginBottom: 2 }}>Outstanding</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: c.outstandingBalance > 0 ? '#dc2626' : '#78845A' }}>
                  {c.outstandingBalance > 0 ? formatCurrency(c.outstandingBalance) : 'Cleared'}
                </div>
              </div>
            </div>
            <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 5 }}>
              <Star size={12} style={{ color: '#E5A02B' }} />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{c.loyaltyPoints} loyalty points · Member since {formatDate(c.createdAt)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* View Modal */}
      {view && (
        <Modal isOpen={!!view} onClose={() => setView(null)} title={view.name} subtitle={`${SEGMENT_CFG[view.segment].label} Customer · ${view.city}`} size="md"
          footer={<><Button variant="secondary" onClick={() => setView(null)}>Close</Button><Button variant="primary" onClick={() => { setView(null); openEdit(view); }}>Edit Customer</Button></>}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            {[
              { label: 'Phone', value: view.phone },
              { label: 'Email', value: view.email || '—' },
              { label: 'City', value: view.city },
              { label: 'Segment', value: SEGMENT_CFG[view.segment].label },
              { label: 'Total Spending', value: formatCurrency(view.totalSpending) },
              { label: 'Outstanding Balance', value: view.outstandingBalance > 0 ? formatCurrency(view.outstandingBalance) : 'Cleared' },
              { label: 'Loyalty Points', value: `${view.loyaltyPoints} pts` },
              { label: 'Member Since', value: formatDate(view.createdAt) },
            ].map(r => (
              <div key={r.label} style={{ background: '#FFFAF0', borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 2 }}>{r.label}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: '#302A24' }}>{r.value}</div>
              </div>
            ))}
          </div>
          {customerSales(view.id).length > 0 && (
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Recent Purchases</div>
              {customerSales(view.id).map(sale => (
                <div key={sale.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', background: '#FFFAF0', borderRadius: 8, marginBottom: 6 }}>
                  <div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#302A24' }}>{sale.invoiceNumber}</div>
                    <div style={{ fontSize: 11, color: '#78845A' }}>{sale.items.length} items · {sale.saleType.toUpperCase()}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(sale.total)}</div>
                    <Badge variant={sale.paymentMethod === 'upi' ? 'olive' : 'saffron'} size="sm">{sale.paymentMethod.toUpperCase()}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Modal>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title={editing ? 'Edit Customer' : 'Add Customer'} size="md"
        footer={<><Button variant="secondary" onClick={() => setEditModal(false)}>Cancel</Button><Button variant="primary" onClick={handleSave}>{editing ? 'Save Changes' : 'Add Customer'}</Button></>}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ gridColumn: '1/-1' }}><CField label="Full Name *"><CInput value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="e.g. Rajesh Kumar" /></CField></div>
          <CField label="Phone *"><CInput value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} placeholder="10-digit mobile" /></CField>
          <CField label="Email"><CInput value={form.email || ''} onChange={v => setForm(f => ({ ...f, email: v }))} /></CField>
          <CField label="City"><CInput value={form.city} onChange={v => setForm(f => ({ ...f, city: v }))} /></CField>
          <CField label="Customer Segment">
            <select value={form.segment} onChange={e => setForm(f => ({ ...f, segment: e.target.value as Customer['segment'] }))}
              style={{ width: '100%', padding: '8px 11px', border: '1px solid #E2DDD4', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#F8F6F1', outline: 'none' }}>
              {(Object.keys(SEGMENT_CFG) as Customer['segment'][]).map(s => <option key={s} value={s}>{SEGMENT_CFG[s].label}</option>)}
            </select>
          </CField>
          <div style={{ gridColumn: '1/-1' }}><CField label="Address"><CInput value={form.address || ''} onChange={v => setForm(f => ({ ...f, address: v }))} /></CField></div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Customer" size="sm"
        footer={<><Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button><Button variant="danger" onClick={() => { setCustomers(cs => cs.filter(c => c.id !== deleteId)); showToast.success('Customer deleted.'); setDeleteId(null); }}>Delete</Button></>}
      >
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#513B28' }}>Delete <strong>{customers.find(c => c.id === deleteId)?.name}</strong>? This cannot be undone.</p>
      </Modal>
    </div>
  );
};

export default CustomersPage;
