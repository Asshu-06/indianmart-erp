import React, { useState } from 'react';
import { Plus, AlertTriangle, Clock, TrendingDown, TrendingUp, Package, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import SearchInput from '../../components/common/SearchInput';
import { products as initialProducts, stockMovements as initialMovements } from '../../data/mockData';
import { formatCurrency, formatDate, formatDateTime, daysUntilExpiry } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Product, StockMovement, MovementType } from '../../types';

const TH = ({ children, right }: { children: React.ReactNode; right?: boolean }) => (
  <th style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: right ? 'right' : 'left', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3', whiteSpace: 'nowrap' }}>{children}</th>
);
const TD = ({ children, right }: { children: React.ReactNode; right?: boolean }) => (
  <td style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', textAlign: right ? 'right' : 'left', borderBottom: '1px solid #FFFAF0', verticalAlign: 'middle' }}>{children}</td>
);

const InventoryPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [movements, setMovements] = useState<StockMovement[]>(initialMovements);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'overview' | 'movements' | 'alerts' | 'expiry'>('overview');
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [adjustForm, setAdjustForm] = useState({ productId: '', type: 'stock_in' as MovementType, quantity: 0, reason: '' });

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()));
  const lowStock = products.filter(p => p.quantity > 0 && p.quantity <= p.minStockLevel);
  const outOfStock = products.filter(p => p.quantity === 0);
  const nearExpiry = products.filter(p => p.expiryDate && daysUntilExpiry(p.expiryDate) <= 60 && daysUntilExpiry(p.expiryDate) > 0);
  const expired = products.filter(p => p.expiryDate && daysUntilExpiry(p.expiryDate) <= 0);
  const totalValue = products.reduce((s, p) => s + p.quantity * p.purchasePrice, 0);

  const handleAdjust = () => {
    if (!adjustForm.productId || adjustForm.quantity === 0 || !adjustForm.reason) {
      showToast.error('Please fill all fields.');
      return;
    }
    const prod = products.find(p => p.id === adjustForm.productId);
    if (!prod) return;
    const delta = adjustForm.type === 'stock_in' ? adjustForm.quantity : adjustForm.type === 'stock_out' ? -adjustForm.quantity : adjustForm.quantity;
    const newQty = Math.max(0, prod.quantity + delta);
    setProducts(ps => ps.map(p => p.id === adjustForm.productId ? { ...p, quantity: newQty, updatedAt: new Date().toISOString() } : p));
    const mv: StockMovement = {
      id: `sm-${Date.now()}`, productId: adjustForm.productId, productName: prod.name,
      type: adjustForm.type, quantity: Math.abs(adjustForm.quantity),
      reason: adjustForm.reason, createdAt: new Date().toISOString(), createdBy: 'Admin',
    };
    setMovements(ms => [mv, ...ms]);
    showToast.success('Stock adjusted successfully.');
    setShowAdjustModal(false);
    setAdjustForm({ productId: '', type: 'stock_in', quantity: 0, reason: '' });
  };

  const movementIcon = (type: MovementType) => {
    if (type === 'stock_in') return <ArrowUpRight size={14} style={{ color: '#78845A' }} />;
    if (type === 'stock_out') return <ArrowDownRight size={14} style={{ color: '#dc2626' }} />;
    return <RefreshCw size={14} style={{ color: '#E5A02B' }} />;
  };

  const movementBadge = (type: MovementType) => {
    if (type === 'stock_in') return <Badge variant="success" size="sm">Stock In</Badge>;
    if (type === 'stock_out') return <Badge variant="danger" size="sm">Stock Out</Badge>;
    if (type === 'adjustment') return <Badge variant="saffron" size="sm">Adjustment</Badge>;
    return <Badge variant="info" size="sm">Return</Badge>;
  };

  const tabs = [
    { key: 'overview', label: 'Stock Overview' },
    { key: 'movements', label: `Movements (${movements.length})` },
    { key: 'alerts', label: `Low Stock (${lowStock.length + outOfStock.length})` },
    { key: 'expiry', label: `Expiry (${nearExpiry.length + expired.length})` },
  ];

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Inventory Management"
        subtitle="Track stock levels, movements and expiry dates"
        actions={<Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowAdjustModal(true)}>Adjust Stock</Button>}
      />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total SKUs', value: String(products.length), icon: <Package size={18} />, bg: '#FFF4DC', color: '#E5A02B' },
          { label: 'In Stock', value: String(products.filter(p => p.quantity > p.minStockLevel).length), icon: <TrendingUp size={18} />, bg: '#e9f0da', color: '#78845A' },
          { label: 'Low Stock', value: String(lowStock.length), icon: <TrendingDown size={18} />, bg: '#fff3cd', color: '#856404' },
          { label: 'Out of Stock', value: String(outOfStock.length), icon: <AlertTriangle size={18} />, bg: '#fee2e2', color: '#dc2626' },
          { label: 'Near Expiry', value: String(nearExpiry.length), icon: <Clock size={18} />, bg: '#fff3cd', color: '#856404' },
          { label: 'Stock Value', value: `₹${(totalValue / 100000).toFixed(1)}L`, icon: <Package size={18} />, bg: '#FFF4DC', color: '#E5A02B' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color: '#302A24' }}>{s.value}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid #E9DCC3', paddingBottom: 0 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key as typeof tab)}
            style={{ padding: '9px 18px', background: 'none', border: 'none', borderBottom: tab === t.key ? '2px solid #E5A02B' : '2px solid transparent', marginBottom: -2, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: tab === t.key ? 600 : 400, color: tab === t.key ? '#E5A02B' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'color 0.15s' }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <>
          <div style={{ marginBottom: 14 }}>
            <SearchInput value={search} onChange={setSearch} placeholder="Search products…" width={300} />
          </div>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <TH>Product</TH>
                    <TH>Category</TH>
                    <TH right>Current Stock</TH>
                    <TH right>Min Level</TH>
                    <TH right>Stock Value</TH>
                    <TH>Status</TH>
                    <TH>Expiry</TH>
                    <TH>Batch</TH>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => {
                    const days = p.expiryDate ? daysUntilExpiry(p.expiryDate) : null;
                    const stockPct = Math.min(100, (p.quantity / (p.minStockLevel * 2)) * 100);
                    return (
                      <tr key={p.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                        <TD>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: '#9d8f7e' }}>{p.brand} · {p.sku}</div>
                        </TD>
                        <TD><Badge variant="saffron" size="sm">{p.category}</Badge></TD>
                        <TD right>
                          <div style={{ fontWeight: 700, color: p.quantity === 0 ? '#dc2626' : p.quantity <= p.minStockLevel ? '#E5A02B' : '#302A24', fontSize: 14 }}>{p.quantity} {p.unit}</div>
                          <div style={{ marginTop: 4, height: 4, background: '#E9DCC3', borderRadius: 2, width: 70, marginLeft: 'auto' }}>
                            <div style={{ height: '100%', borderRadius: 2, width: `${stockPct}%`, background: p.quantity === 0 ? '#dc2626' : p.quantity <= p.minStockLevel ? '#E5A02B' : '#78845A', transition: 'width 0.3s' }} />
                          </div>
                        </TD>
                        <TD right><span style={{ color: '#78845A' }}>{p.minStockLevel} {p.unit}</span></TD>
                        <TD right><span style={{ fontWeight: 600 }}>{formatCurrency(p.quantity * p.purchasePrice)}</span></TD>
                        <TD>
                          {p.quantity === 0 ? <Badge variant="danger" size="sm">Out of Stock</Badge>
                            : p.quantity <= p.minStockLevel ? <Badge variant="warning" size="sm">Low Stock</Badge>
                            : <Badge variant="success" size="sm">In Stock</Badge>}
                        </TD>
                        <TD>
                          {days !== null ? (
                            days <= 0 ? <Badge variant="danger" size="sm">Expired</Badge>
                              : days <= 30 ? <Badge variant="danger" size="sm">{days}d left</Badge>
                              : days <= 90 ? <Badge variant="warning" size="sm">{days}d left</Badge>
                              : <span style={{ fontSize: 12, color: '#78845A' }}>{formatDate(p.expiryDate!)}</span>
                          ) : <span style={{ color: '#9d8f7e', fontSize: 12 }}>—</span>}
                        </TD>
                        <TD><code style={{ fontSize: 11, background: '#FFFAF0', padding: '2px 6px', borderRadius: 4, color: '#78845A' }}>{p.batchNumber || '—'}</code></TD>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Movements Tab */}
      {tab === 'movements' && (
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr><TH>Product</TH><TH>Type</TH><TH right>Quantity</TH><TH>Reason</TH><TH>Reference</TH><TH>By</TH><TH>Date & Time</TH></tr>
              </thead>
              <tbody>
                {movements.map(m => (
                  <tr key={m.id} onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <TD><div style={{ fontWeight: 500 }}>{m.productName}</div></TD>
                    <TD>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {movementIcon(m.type)}
                        {movementBadge(m.type)}
                      </div>
                    </TD>
                    <TD right>
                      <span style={{ fontWeight: 700, color: m.type === 'stock_in' ? '#78845A' : m.type === 'stock_out' ? '#dc2626' : '#E5A02B' }}>
                        {m.type === 'stock_in' ? '+' : m.type === 'stock_out' ? '-' : '±'}{Math.abs(m.quantity)}
                      </span>
                    </TD>
                    <TD><span style={{ fontSize: 12.5, color: '#513B28' }}>{m.reason}</span></TD>
                    <TD><code style={{ fontSize: 11, background: '#FFFAF0', padding: '2px 6px', borderRadius: 4, color: '#78845A' }}>{m.referenceId || '—'}</code></TD>
                    <TD><span style={{ fontSize: 12, color: '#78845A' }}>{m.createdBy}</span></TD>
                    <TD><span style={{ fontSize: 12, color: '#9d8f7e' }}>{formatDateTime(m.createdAt)}</span></TD>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Alerts Tab */}
      {tab === 'alerts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {outOfStock.length > 0 && (
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#dc2626', marginBottom: 10 }}>⛔ Out of Stock ({outOfStock.length})</h3>
              <div style={{ background: '#fff', border: '1.5px solid #fca5a5', borderRadius: 12, overflow: 'hidden' }}>
                {outOfStock.map(p => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid #FFFAF0' }}>
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{p.name}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{p.sku} · {p.brand}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ textAlign: 'right' }}>
                        <Badge variant="danger">Out of Stock</Badge>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e', marginTop: 3 }}>Min: {p.minStockLevel} {p.unit}</div>
                      </div>
                      <Button variant="primary" size="sm" onClick={() => { setAdjustForm(f => ({ ...f, productId: p.id, type: 'stock_in' })); setShowAdjustModal(true); }}>Restock</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {lowStock.length > 0 && (
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#856404', marginBottom: 10 }}>⚠️ Low Stock ({lowStock.length})</h3>
              <div style={{ background: '#fff', border: '1.5px solid #fcd34d', borderRadius: 12, overflow: 'hidden' }}>
                {lowStock.map(p => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid #FFFAF0' }}>
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{p.name}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{p.sku} · {p.category}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: '#E5A02B' }}>{p.quantity} {p.unit}</span>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>Min: {p.minStockLevel} {p.unit}</div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => { setAdjustForm(f => ({ ...f, productId: p.id, type: 'stock_in' })); setShowAdjustModal(true); }}>Restock</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {outOfStock.length === 0 && lowStock.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: '#302A24' }}>All stocks are healthy!</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A', marginTop: 6 }}>No low stock or out-of-stock items.</div>
            </div>
          )}
        </div>
      )}

      {/* Expiry Tab */}
      {tab === 'expiry' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {expired.length > 0 && (
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#dc2626', marginBottom: 10 }}>🚨 Expired Products ({expired.length})</h3>
              <div style={{ background: '#fff', border: '1.5px solid #fca5a5', borderRadius: 12, overflow: 'hidden' }}>
                {expired.map(p => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid #FFFAF0' }}>
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{p.name}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>Batch: {p.batchNumber} · Qty: {p.quantity} {p.unit}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <Badge variant="danger">Expired</Badge>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e', marginTop: 3 }}>Expired: {formatDate(p.expiryDate!)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {nearExpiry.length > 0 && (
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#856404', marginBottom: 10 }}>⏰ Expiring Soon ({nearExpiry.length})</h3>
              <div style={{ background: '#fff', border: '1.5px solid #fcd34d', borderRadius: 12, overflow: 'hidden' }}>
                {nearExpiry.map(p => {
                  const days = daysUntilExpiry(p.expiryDate!);
                  return (
                    <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid #FFFAF0' }}>
                      <div>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{p.name}</div>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>Batch: {p.batchNumber} · Stock: {p.quantity} {p.unit}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: days <= 30 ? '#dc2626' : '#E5A02B' }}>{days} days left</div>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>{formatDate(p.expiryDate!)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {expired.length === 0 && nearExpiry.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: '#302A24' }}>All products are within expiry!</div>
            </div>
          )}
        </div>
      )}

      {/* Stock Adjust Modal */}
      <Modal isOpen={showAdjustModal} onClose={() => setShowAdjustModal(false)} title="Adjust Stock" subtitle="Update stock levels for a product" size="sm"
        footer={<><Button variant="secondary" onClick={() => setShowAdjustModal(false)}>Cancel</Button><Button variant="primary" onClick={handleAdjust}>Apply Adjustment</Button></>}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Product</label>
            <select value={adjustForm.productId} onChange={e => setAdjustForm(f => ({ ...f, productId: e.target.value }))}
              style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }}>
              <option value="">Select product…</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name} (Current: {p.quantity} {p.unit})</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Movement Type</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {(['stock_in', 'stock_out', 'adjustment'] as MovementType[]).map(t => (
                <button key={t} onClick={() => setAdjustForm(f => ({ ...f, type: t }))}
                  style={{ flex: 1, padding: '8px 6px', border: `1.5px solid ${adjustForm.type === t ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 8, background: adjustForm.type === t ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: adjustForm.type === t ? 600 : 400, color: adjustForm.type === t ? '#C98219' : '#78845A', cursor: 'pointer' }}>
                  {t === 'stock_in' ? '📥 Stock In' : t === 'stock_out' ? '📤 Stock Out' : '🔄 Adjust'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Quantity</label>
            <input type="number" value={adjustForm.quantity} onChange={e => setAdjustForm(f => ({ ...f, quantity: parseInt(e.target.value) || 0 }))} min={1}
              style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>Reason</label>
            <input value={adjustForm.reason} onChange={e => setAdjustForm(f => ({ ...f, reason: e.target.value }))} placeholder="e.g. Purchase order received, damaged goods…"
              style={{ width: '100%', padding: '8px 11px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }} />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default InventoryPage;
