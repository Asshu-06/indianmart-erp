import React, { useState } from 'react';
import { Plus, Eye, Trash2, Truck, Filter, Search } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { purchases as initialPurchases, suppliers, products } from '../../data/mockData';
import { formatCurrency, formatDate, generatePONumber } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Purchase, PurchaseItem, PurchaseStatus } from '../../types';

const STATUS_CFG: Record<PurchaseStatus, { label: string; badge: string; next?: PurchaseStatus }> = {
  draft:     { label: 'Draft',     badge: 'neutral',  next: 'pending' },
  pending:   { label: 'Pending',   badge: 'warning',  next: 'approved' },
  approved:  { label: 'Approved',  badge: 'info',     next: 'received' },
  received:  { label: 'Received',  badge: 'success' },
  cancelled: { label: 'Cancelled', badge: 'danger' },
};

const TH = ({ children, right }: { children: React.ReactNode; right?: boolean }) => (
  <th style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: right ? 'right' : 'left', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3', whiteSpace: 'nowrap' }}>{children}</th>
);

const PurchasesPage: React.FC = () => {
  const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<PurchaseStatus | 'all'>('all');
  const [viewPO, setViewPO] = useState<Purchase | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newPO, setNewPO] = useState({ supplierId: '', expectedDelivery: '', notes: '' });
  const [poItems, setPoItems] = useState<Omit<PurchaseItem, 'id'>[]>([]);
  const [addingItem, setAddingItem] = useState({ productId: '', quantity: 0, unitPrice: 0 });

  const filtered = purchases.filter(p => {
    const ms = p.purchaseOrderNumber.toLowerCase().includes(search.toLowerCase()) || p.supplierName.toLowerCase().includes(search.toLowerCase());
    const mst = statusFilter === 'all' || p.status === statusFilter;
    return ms && mst;
  });

  const statusCounts = (Object.keys(STATUS_CFG) as PurchaseStatus[]).reduce((acc, s) => {
    acc[s] = purchases.filter(p => p.status === s).length;
    return acc;
  }, {} as Record<PurchaseStatus, number>);

  const addPoItem = () => {
    if (!addingItem.productId || addingItem.quantity <= 0 || addingItem.unitPrice <= 0) {
      showToast.error('Fill product, quantity and price.'); return;
    }
    const prod = products.find(p => p.id === addingItem.productId);
    if (!prod) return;
    const item: Omit<PurchaseItem, 'id'> = {
      productId: prod.id, productName: prod.name,
      quantity: addingItem.quantity, unit: prod.unit,
      unitPrice: addingItem.unitPrice, gstPercent: prod.gstPercent,
      total: addingItem.quantity * addingItem.unitPrice * (1 + prod.gstPercent / 100),
    };
    setPoItems(p => [...p, item]);
    setAddingItem({ productId: '', quantity: 0, unitPrice: 0 });
  };

  const removePoItem = (idx: number) => setPoItems(p => p.filter((_, i) => i !== idx));

  const poSubtotal = poItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const poGst = poItems.reduce((s, i) => s + i.unitPrice * i.quantity * i.gstPercent / 100, 0);
  const poTotal = poSubtotal + poGst;

  const handleCreatePO = () => {
    if (!newPO.supplierId || poItems.length === 0) {
      showToast.error('Select a supplier and add at least one item.'); return;
    }
    const sup = suppliers.find(s => s.id === newPO.supplierId)!;
    const po: Purchase = {
      id: `pur-${Date.now()}`, purchaseOrderNumber: generatePONumber(),
      supplierId: newPO.supplierId, supplierName: sup.name,
      items: poItems.map((item, i) => ({ ...item, id: `pi-${Date.now()}-${i}` })),
      subtotal: poSubtotal, gstAmount: poGst, total: poTotal,
      status: 'draft', expectedDelivery: newPO.expectedDelivery || undefined,
      notes: newPO.notes || undefined,
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    setPurchases(p => [po, ...p]);
    showToast.success(`Purchase Order ${po.purchaseOrderNumber} created.`);
    setShowCreate(false);
    setNewPO({ supplierId: '', expectedDelivery: '', notes: '' });
    setPoItems([]);
  };

  const updateStatus = (id: string, status: PurchaseStatus) => {
    setPurchases(ps => ps.map(p => p.id === id ? { ...p, status, updatedAt: new Date().toISOString(), ...(status === 'received' ? { receivedDate: new Date().toISOString().split('T')[0] } : {}) } : p));
    if (viewPO?.id === id) setViewPO(v => v ? { ...v, status } : v);
    showToast.success(`Order status updated to ${STATUS_CFG[status].label}.`);
  };

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Purchase Management"
        subtitle={`${purchases.length} purchase orders · Total value ${formatCurrency(purchases.reduce((s, p) => s + p.total, 0))}`}
        actions={<Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowCreate(true)}>Create Purchase Order</Button>}
      />

      {/* Status Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 20 }}>
        {(Object.keys(STATUS_CFG) as PurchaseStatus[]).map(s => (
          <button key={s} onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}
            style={{ background: statusFilter === s ? '#FFF4DC' : '#fff', border: `1.5px solid ${statusFilter === s ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 10, padding: '12px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.15s' }}>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color: statusFilter === s ? '#C98219' : '#302A24' }}>{statusCounts[s]}</div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: statusFilter === s ? '#C98219' : '#78845A', marginTop: 2 }}>{STATUS_CFG[s].label}</div>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '12px 16px', marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9d8f7e' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search PO# or supplier…"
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
            {(Object.keys(STATUS_CFG) as PurchaseStatus[]).map(s => <option key={s} value={s}>{STATUS_CFG[s].label}</option>)}
          </select>
        </div>
        <div style={{ marginLeft: 'auto', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}><strong style={{ color: '#302A24' }}>{filtered.length}</strong> orders</div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <TH>PO Number</TH>
                <TH>Supplier</TH>
                <TH>Items</TH>
                <TH right>Subtotal</TH>
                <TH right>GST</TH>
                <TH right>Total</TH>
                <TH>Status</TH>
                <TH>Expected Delivery</TH>
                <TH>Actions</TH>
              </tr>
            </thead>
            <tbody>
              {filtered.map(po => {
                const cfg = STATUS_CFG[po.status];
                return (
                  <tr key={po.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#E5A02B' }}>{po.purchaseOrderNumber}</div>
                      <div style={{ fontSize: 10.5, color: '#9d8f7e' }}>{formatDate(po.createdAt)}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 8, background: '#FFF4DC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Truck size={15} style={{ color: '#E5A02B' }} /></div>
                        <div>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, color: '#302A24' }}>{po.supplierName}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{po.items.length} items</div>
                      <div style={{ fontSize: 11, color: '#9d8f7e' }}>{po.items[0].productName}{po.items.length > 1 ? ` +${po.items.length - 1}` : ''}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0', textAlign: 'right', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24' }}>{formatCurrency(po.subtotal)}</td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0', textAlign: 'right', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A' }}>{formatCurrency(po.gstAmount)}</td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0', textAlign: 'right' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(po.total)}</div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <Badge variant={cfg.badge as any} size="sm" dot>{cfg.label}</Badge>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>
                      {po.expectedDelivery ? formatDate(po.expectedDelivery) : '—'}
                      {po.receivedDate && <div style={{ fontSize: 10.5, color: '#78845A' }}>Recv: {formatDate(po.receivedDate)}</div>}
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #FFFAF0' }}>
                      <div style={{ display: 'flex', gap: 5 }}>
                        <button onClick={() => setViewPO(po)} style={{ padding: '5px 8px', border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }} onMouseEnter={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.background = '#FFF4DC'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = '#E9DCC3'; e.currentTarget.style.background = '#fff'; }}>
                          <Eye size={12} /> View
                        </button>
                        {cfg.next && po.status !== 'cancelled' && (
                          <button onClick={() => updateStatus(po.id, cfg.next!)} style={{ padding: '5px 8px', border: '1px solid #E5A02B', borderRadius: 6, background: '#FFF4DC', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#C98219', fontWeight: 600, whiteSpace: 'nowrap' }}>
                            → {STATUS_CFG[cfg.next].label}
                          </button>
                        )}
                        {!['received', 'cancelled'].includes(po.status) && (
                          <button onClick={() => updateStatus(po.id, 'cancelled')} style={{ padding: '5px 8px', border: '1px solid #fca5a5', borderRadius: 6, background: '#fee2e2', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#dc2626' }}>Cancel</button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '48px', fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A' }}>No purchase orders found.</div>}
        </div>
      </div>

      {/* View PO Modal */}
      {viewPO && (
        <Modal isOpen={!!viewPO} onClose={() => setViewPO(null)} title={`PO: ${viewPO.purchaseOrderNumber}`} subtitle={`Supplier: ${viewPO.supplierName}`} size="lg"
          footer={<><Button variant="secondary" onClick={() => setViewPO(null)}>Close</Button>{STATUS_CFG[viewPO.status].next && <Button variant="primary" onClick={() => updateStatus(viewPO.id, STATUS_CFG[viewPO.status].next!)}> Move to {STATUS_CFG[STATUS_CFG[viewPO.status].next!].label}</Button>}</>}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            {[
              { label: 'PO Number', value: viewPO.purchaseOrderNumber },
              { label: 'Supplier', value: viewPO.supplierName },
              { label: 'Status', value: STATUS_CFG[viewPO.status].label },
              { label: 'Created', value: formatDate(viewPO.createdAt) },
              { label: 'Expected Delivery', value: viewPO.expectedDelivery ? formatDate(viewPO.expectedDelivery) : '—' },
              { label: 'Received Date', value: viewPO.receivedDate ? formatDate(viewPO.receivedDate) : '—' },
            ].map(r => (
              <div key={r.label} style={{ background: '#FFFAF0', borderRadius: 8, padding: '10px 14px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 2 }}>{r.label}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{r.value}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, overflow: 'hidden', marginBottom: 14 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FFFAF0' }}>
                  {['Product', 'Qty', 'Unit Price', 'GST%', 'Total'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', fontSize: 11, fontWeight: 600, color: '#78845A', textAlign: h === 'Product' ? 'left' : 'right', borderBottom: '1px solid #E9DCC3' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {viewPO.items.map((item) => (
                  <tr key={item.id}>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', borderBottom: '1px solid #FFFAF0' }}>{item.productName}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{item.quantity} {item.unit}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{formatCurrency(item.unitPrice)}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{item.gstPercent}%</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, fontWeight: 700, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ width: 220, background: '#FFFAF0', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 5 }}>
              {[{ label: 'Subtotal', v: viewPO.subtotal }, { label: 'GST', v: viewPO.gstAmount }].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>{r.label}</span>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{formatCurrency(r.v)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 6, borderTop: '1.5px solid #E9DCC3', marginTop: 2 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Total</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(viewPO.total)}</span>
              </div>
            </div>
          </div>
          {viewPO.notes && <div style={{ marginTop: 12, background: '#FFF4DC', borderRadius: 8, padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#513B28' }}>📝 {viewPO.notes}</div>}
        </Modal>
      )}

      {/* Create PO Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Purchase Order" subtitle="Add items and assign to a supplier" size="xl"
        footer={<><Button variant="secondary" onClick={() => setShowCreate(false)}>Cancel</Button><Button variant="primary" onClick={handleCreatePO}>Create Order</Button></>}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 20 }}>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Supplier *</label>
            <select value={newPO.supplierId} onChange={e => setNewPO(f => ({ ...f, supplierId: e.target.value }))}
              style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }}>
              <option value="">Select Supplier</option>
              {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Expected Delivery</label>
            <input type="date" value={newPO.expectedDelivery} onChange={e => setNewPO(f => ({ ...f, expectedDelivery: e.target.value }))}
              style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Notes</label>
            <input value={newPO.notes} onChange={e => setNewPO(f => ({ ...f, notes: e.target.value }))} placeholder="Optional notes…"
              style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }} />
          </div>
        </div>

        {/* Add Item */}
        <div style={{ background: '#FFFAF0', borderRadius: 10, padding: '14px 16px', marginBottom: 14 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', marginBottom: 10 }}>Add Product</div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 10, alignItems: 'end' }}>
            <div>
              <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', display: 'block', marginBottom: 4 }}>Product</label>
              <select value={addingItem.productId} onChange={e => { const p = products.find(x => x.id === e.target.value); setAddingItem(f => ({ ...f, productId: e.target.value, unitPrice: p?.purchasePrice || 0 })); }}
                style={{ width: '100%', padding: '7px 10px', border: '1px solid #E9DCC3', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#fff', outline: 'none' }}>
                <option value="">Select product…</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.unit})</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', display: 'block', marginBottom: 4 }}>Quantity</label>
              <input type="number" min={1} value={addingItem.quantity || ''} onChange={e => setAddingItem(f => ({ ...f, quantity: parseInt(e.target.value) || 0 }))}
                style={{ width: '100%', padding: '7px 10px', border: '1px solid #E9DCC3', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#fff', outline: 'none', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', display: 'block', marginBottom: 4 }}>Purchase Price (₹)</label>
              <input type="number" min={0} value={addingItem.unitPrice || ''} onChange={e => setAddingItem(f => ({ ...f, unitPrice: parseFloat(e.target.value) || 0 }))}
                style={{ width: '100%', padding: '7px 10px', border: '1px solid #E9DCC3', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#fff', outline: 'none', boxSizing: 'border-box' }} />
            </div>
            <button onClick={addPoItem} style={{ padding: '7px 14px', background: '#E5A02B', color: '#fff', border: 'none', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Plus size={14} /> Add
            </button>
          </div>
        </div>

        {/* Items List */}
        {poItems.length > 0 && (
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, overflow: 'hidden', marginBottom: 14 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FFFAF0' }}>
                  {['Product', 'Qty', 'Price', 'GST', 'Total', ''].map(h => (
                    <th key={h} style={{ padding: '8px 12px', fontSize: 11, fontWeight: 600, color: '#78845A', textAlign: h === 'Product' ? 'left' : 'right', borderBottom: '1px solid #E9DCC3' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {poItems.map((item, i) => (
                  <tr key={i}>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', borderBottom: '1px solid #FFFAF0' }}>{item.productName}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{item.quantity} {item.unit}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{formatCurrency(item.unitPrice)}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{item.gstPercent}%</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, fontWeight: 700, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{formatCurrency(item.total)}</td>
                    <td style={{ padding: '8px 12px', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>
                      <button onClick={() => removePoItem(i)} style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><Trash2 size={13} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {poItems.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ background: '#FFFAF0', borderRadius: 10, padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 40 }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>Subtotal</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{formatCurrency(poSubtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>GST</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{formatCurrency(poGst)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 6, borderTop: '1.5px solid #E9DCC3', marginTop: 2 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Total</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(poTotal)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PurchasesPage;
