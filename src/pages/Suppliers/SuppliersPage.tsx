import React, { useState } from 'react';
import { Plus, Eye, Edit2, Trash2, Phone, Mail, MapPin } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import SearchInput from '../../components/common/SearchInput';
import { suppliers as initialSuppliers, purchases } from '../../data/mockData';
import { formatCurrency, formatDate, getInitials } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Supplier } from '../../types';

const emptySupplier: Omit<Supplier, 'id' | 'createdAt' | 'totalPurchaseValue' | 'outstandingPayment'> = {
  name: '', contactPerson: '', phone: '', email: '', address: '', city: '', state: '', gstin: '',
};

// Stable form helpers — defined outside component
const SField = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>{label}</label>
    {children}
  </div>
);
const SInput = ({ value, onChange, placeholder = '' }: { value: string; onChange: (v: string) => void; placeholder?: string }) => (
  <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
    style={{ width: '100%', padding: '8px 11px', border: '1px solid #E2DDD4', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', background: '#F8F6F1', outline: 'none', boxSizing: 'border-box' }}
    onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.12)'; }}
    onBlur={e => { e.currentTarget.style.borderColor = '#E2DDD4'; e.currentTarget.style.boxShadow = 'none'; }}
  />
);

const SuppliersPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<Supplier | null>(null);
  const [editModal, setEditModal] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);
  const [form, setForm] = useState<Omit<Supplier, 'id' | 'createdAt' | 'totalPurchaseValue' | 'outstandingPayment'>>(emptySupplier);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.contactPerson.toLowerCase().includes(search.toLowerCase()) ||
    s.city.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setEditing(null); setForm(emptySupplier); setEditModal(true); };
  const openEdit = (s: Supplier) => { setEditing(s); setForm({ name: s.name, contactPerson: s.contactPerson, phone: s.phone, email: s.email, address: s.address, city: s.city, state: s.state, gstin: s.gstin || '' }); setEditModal(true); };

  const handleSave = () => {
    if (!form.name || !form.phone) { showToast.error('Name and phone are required.'); return; }
    if (editing) {
      setSuppliers(ss => ss.map(s => s.id === editing.id ? { ...s, ...form } : s));
      showToast.success('Supplier updated.');
    } else {
      const newS: Supplier = { ...form, id: `sup-${Date.now()}`, totalPurchaseValue: 0, outstandingPayment: 0, createdAt: new Date().toISOString() };
      setSuppliers(ss => [newS, ...ss]);
      showToast.success('Supplier added.');
    }
    setEditModal(false);
  };

  const supplierPOs = (id: string) => purchases.filter(p => p.supplierId === id);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Supplier Management"
        subtitle={`${suppliers.length} registered suppliers`}
        actions={<Button variant="primary" icon={<Plus size={15} />} onClick={openAdd}>Add Supplier</Button>}
      />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Total Suppliers', value: suppliers.length, color: '#E5A02B', bg: '#FFF4DC' },
          { label: 'Total Purchase Value', value: formatCurrency(suppliers.reduce((s, x) => s + x.totalPurchaseValue, 0)), color: '#78845A', bg: '#e9f0da' },
          { label: 'Outstanding Payments', value: formatCurrency(suppliers.reduce((s, x) => s + x.outstandingPayment, 0)), color: '#dc2626', bg: '#fee2e2' },
          { label: 'Cleared Payments', value: String(suppliers.filter(s => s.outstandingPayment === 0).length), color: '#1a6335', bg: '#d4edda' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, padding: '14px 16px' }}>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 14 }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search suppliers by name, city…" width={340} />
      </div>

      {/* Supplier Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {filtered.map(s => (
          <div key={s.id} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '20px', transition: 'box-shadow 0.2s' }}
            onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 14px rgba(0,0,0,0.08)'}
            onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700 }}>
                  {getInitials(s.name)}
                </div>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{s.name}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{s.contactPerson}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                <button onClick={() => setView(s)} style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A' }} onMouseEnter={e => { e.currentTarget.style.background = '#FFF4DC'; e.currentTarget.style.borderColor = '#E5A02B'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                  <Eye size={13} />
                </button>
                <button onClick={() => openEdit(s)} style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A' }} onMouseEnter={e => { e.currentTarget.style.background = '#e9f0da'; e.currentTarget.style.borderColor = '#78845A'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                  <Edit2 size={13} />
                </button>
                <button onClick={() => setDeleteId(s.id)} style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#dc2626' }} onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.borderColor = '#fca5a5'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><Phone size={12} style={{ color: '#E5A02B', flexShrink: 0 }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{s.phone}</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><Mail size={12} style={{ color: '#E5A02B', flexShrink: 0 }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{s.email}</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><MapPin size={12} style={{ color: '#E5A02B', flexShrink: 0 }} /><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{s.city}, {s.state}</span></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div style={{ background: '#e9f0da', borderRadius: 8, padding: '10px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#4a5a30', marginBottom: 2 }}>Total Purchases</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#78845A' }}>{formatCurrency(s.totalPurchaseValue)}</div>
              </div>
              <div style={{ background: s.outstandingPayment > 0 ? '#fee2e2' : '#d4edda', borderRadius: 8, padding: '10px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: s.outstandingPayment > 0 ? '#991b1b' : '#1a6335', marginBottom: 2 }}>Outstanding</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: s.outstandingPayment > 0 ? '#dc2626' : '#78845A' }}>
                  {s.outstandingPayment > 0 ? formatCurrency(s.outstandingPayment) : 'Cleared'}
                </div>
              </div>
            </div>
            {s.gstin && (
              <div style={{ marginTop: 10, fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>
                GSTIN: <code style={{ background: '#FFFAF0', padding: '1px 5px', borderRadius: 4 }}>{s.gstin}</code>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* View Modal */}
      {view && (
        <Modal isOpen={!!view} onClose={() => setView(null)} title={view.name} subtitle={`${view.city}, ${view.state}`} size="lg"
          footer={<><Button variant="secondary" onClick={() => setView(null)}>Close</Button><Button variant="primary" onClick={() => { setView(null); openEdit(view); }}>Edit Supplier</Button></>}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
            {[
              { label: 'Contact Person', value: view.contactPerson },
              { label: 'Phone', value: view.phone },
              { label: 'Email', value: view.email },
              { label: 'Address', value: `${view.address}, ${view.city}` },
              { label: 'State', value: view.state },
              { label: 'GSTIN', value: view.gstin || '—' },
              { label: 'Total Purchases', value: formatCurrency(view.totalPurchaseValue) },
              { label: 'Outstanding Payment', value: view.outstandingPayment > 0 ? formatCurrency(view.outstandingPayment) : 'Cleared' },
            ].map(r => (
              <div key={r.label} style={{ background: '#FFFAF0', borderRadius: 8, padding: '10px 14px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 2 }}>{r.label}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{r.value}</div>
              </div>
            ))}
          </div>
          {supplierPOs(view.id).length > 0 && (
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Purchase Orders</div>
              {supplierPOs(view.id).map(po => (
                <div key={po.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: '#FFFAF0', borderRadius: 8, marginBottom: 6 }}>
                  <div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: '#E5A02B' }}>{po.purchaseOrderNumber}</div>
                    <div style={{ fontSize: 11.5, color: '#78845A' }}>{po.items.length} items · {formatDate(po.createdAt)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(po.total)}</div>
                    <Badge variant={po.status === 'received' ? 'success' : po.status === 'cancelled' ? 'danger' : 'saffron'} size="sm">{po.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Modal>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title={editing ? 'Edit Supplier' : 'Add Supplier'} size="md"
        footer={<><Button variant="secondary" onClick={() => setEditModal(false)}>Cancel</Button><Button variant="primary" onClick={handleSave}>{editing ? 'Save Changes' : 'Add Supplier'}</Button></>}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ gridColumn: '1/-1' }}><SField label="Company Name *"><SInput value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="e.g. Agro Fresh Traders" /></SField></div>
          <SField label="Contact Person"><SInput value={form.contactPerson} onChange={v => setForm(f => ({ ...f, contactPerson: v }))} /></SField>
          <SField label="Phone *"><SInput value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} placeholder="10-digit mobile" /></SField>
          <SField label="Email"><SInput value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} /></SField>
          <SField label="GSTIN"><SInput value={form.gstin || ''} onChange={v => setForm(f => ({ ...f, gstin: v }))} placeholder="27ABCDE1234F1Z5" /></SField>
          <div style={{ gridColumn: '1/-1' }}><SField label="Address"><SInput value={form.address} onChange={v => setForm(f => ({ ...f, address: v }))} /></SField></div>
          <SField label="City"><SInput value={form.city} onChange={v => setForm(f => ({ ...f, city: v }))} /></SField>
          <SField label="State"><SInput value={form.state} onChange={v => setForm(f => ({ ...f, state: v }))} /></SField>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Supplier" size="sm"
        footer={<><Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button><Button variant="danger" onClick={() => { setSuppliers(ss => ss.filter(s => s.id !== deleteId)); showToast.success('Supplier deleted.'); setDeleteId(null); }}>Delete</Button></>}
      >
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#513B28' }}>Are you sure you want to delete <strong>{suppliers.find(s => s.id === deleteId)?.name}</strong>?</p>
      </Modal>
    </div>
  );
};

export default SuppliersPage;
