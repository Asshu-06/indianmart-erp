import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Eye, Package, Grid3X3, List, Filter } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import SearchInput from '../../components/common/SearchInput';
import { products as initialProducts, categories } from '../../data/mockData';
import { formatCurrency, formatDate, daysUntilExpiry } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Product } from '../../types';

const emptyProduct: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> = {
  name: '', sku: '', category: '', categoryId: '', brand: '', description: '',
  purchasePrice: 0, sellingPrice: 0, gstPercent: 5, quantity: 0,
  unit: 'pcs', minStockLevel: 10, batchNumber: '', manufacturingDate: '', expiryDate: '',
};

const UNITS = ['pcs', 'kg', 'g', 'ltr', 'ml', 'dozen', 'box', 'bag', 'case'];
const GST_RATES = [0, 5, 12, 18, 28];

// ── Stable form helpers (defined outside component to prevent remount on every render) ──

const PField = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>{label}</label>
    {children}
  </div>
);

const PInput = ({ value, onChange, type = 'text', placeholder = '' }: { value: string | number; onChange: (v: string) => void; type?: string; placeholder?: string }) => (
  <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
    style={{ width: '100%', padding: '8px 11px', border: '1px solid #E2DDD4', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', background: '#F8F6F1', outline: 'none', boxSizing: 'border-box' }}
    onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.12)'; }}
    onBlur={e => { e.currentTarget.style.borderColor = '#E2DDD4'; e.currentTarget.style.boxShadow = 'none'; }}
  />
);

const PSelect = ({ value, onChange, options }: { value: string | number; onChange: (v: string) => void; options: { value: string | number; label: string }[] }) => (
  <select value={value} onChange={e => onChange(e.target.value)}
    style={{ width: '100%', padding: '8px 11px', border: '1px solid #E2DDD4', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', background: '#F8F6F1', outline: 'none', boxSizing: 'border-box' }}
  >
    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
  </select>
);

const TH = ({ children, right }: { children: React.ReactNode; right?: boolean }) => (
  <th style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#78845A', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: right ? 'right' : 'left', whiteSpace: 'nowrap', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3' }}>
    {children}
  </th>
);

const TD = ({ children, right }: { children: React.ReactNode; right?: boolean }) => (
  <td style={{ padding: '11px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', textAlign: right ? 'right' : 'left', borderBottom: '1px solid #FFFAF0', verticalAlign: 'middle' }}>
    {children}
  </td>
);

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [view, setView] = useState<'table' | 'grid'>('table');
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>(emptyProduct);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || p.categoryId === categoryFilter;
    return matchSearch && matchCat;
  });

  const openAdd = () => {
    setEditingProduct(null);
    setForm(emptyProduct);
    setShowModal(true);
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setForm({ name: p.name, sku: p.sku, category: p.category, categoryId: p.categoryId, brand: p.brand, description: p.description, purchasePrice: p.purchasePrice, sellingPrice: p.sellingPrice, gstPercent: p.gstPercent, quantity: p.quantity, unit: p.unit, minStockLevel: p.minStockLevel, batchNumber: p.batchNumber || '', manufacturingDate: p.manufacturingDate || '', expiryDate: p.expiryDate || '' });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.sku) { showToast.error('Name and SKU are required.'); return; }
    if (editingProduct) {
      setProducts(ps => ps.map(p => p.id === editingProduct.id ? { ...p, ...form, updatedAt: new Date().toISOString() } : p));
      showToast.success('Product updated successfully.');
    } else {
      const newProd: Product = { ...form, id: `prod-${Date.now()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      setProducts(ps => [newProd, ...ps]);
      showToast.success('Product added successfully.');
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setProducts(ps => ps.filter(p => p.id !== id));
    showToast.success('Product deleted.');
    setDeleteId(null);
  };

  const getStockBadge = (p: Product) => {
    if (p.quantity === 0) return <Badge variant="danger" size="sm">Out of Stock</Badge>;
    if (p.quantity <= p.minStockLevel) return <Badge variant="warning" size="sm">Low Stock</Badge>;
    return <Badge variant="success" size="sm">In Stock</Badge>;
  };

  const getExpiryBadge = (p: Product) => {
    if (!p.expiryDate) return null;
    const days = daysUntilExpiry(p.expiryDate);
    if (days <= 0) return <Badge variant="danger" size="sm">Expired</Badge>;
    if (days <= 30) return <Badge variant="danger" size="sm">{days}d left</Badge>;
    if (days <= 90) return <Badge variant="warning" size="sm">{days}d left</Badge>;
    return null;
  };

  const profit = (p: Product) => (((p.sellingPrice - p.purchasePrice) / p.purchasePrice) * 100).toFixed(1);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Products"
        subtitle={`${products.length} products across ${categories.length} categories`}
        actions={
          <>
            <div style={{ display: 'flex', border: '1px solid #E9DCC3', borderRadius: 8, overflow: 'hidden' }}>
              <button onClick={() => setView('table')} style={{ padding: '7px 11px', background: view === 'table' ? '#FFF4DC' : '#fff', border: 'none', cursor: 'pointer', color: view === 'table' ? '#E5A02B' : '#78845A', display: 'flex', alignItems: 'center' }}><List size={15} /></button>
              <button onClick={() => setView('grid')} style={{ padding: '7px 11px', background: view === 'grid' ? '#FFF4DC' : '#fff', border: 'none', cursor: 'pointer', color: view === 'grid' ? '#E5A02B' : '#78845A', display: 'flex', alignItems: 'center' }}><Grid3X3 size={15} /></button>
            </div>
            <Button variant="primary" icon={<Plus size={15} />} onClick={openAdd}>Add Product</Button>
          </>
        }
      />

      {/* Filters */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name, SKU, brand…" width={300} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Filter size={14} style={{ color: '#78845A' }} />
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
            style={{ padding: '7px 10px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', background: '#FFFAF0', outline: 'none' }}>
            <option value="all">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div style={{ marginLeft: 'auto', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>
          Showing <strong style={{ color: '#302A24' }}>{filtered.length}</strong> of {products.length} products
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Total Products', value: products.length, color: '#E5A02B', bg: '#FFF4DC' },
          { label: 'In Stock', value: products.filter(p => p.quantity > p.minStockLevel).length, color: '#78845A', bg: '#e9f0da' },
          { label: 'Low Stock', value: products.filter(p => p.quantity > 0 && p.quantity <= p.minStockLevel).length, color: '#E5A02B', bg: '#fff3cd' },
          { label: 'Out of Stock', value: products.filter(p => p.quantity === 0).length, color: '#dc2626', bg: '#fee2e2' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={18} style={{ color: s.color }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color: '#302A24' }}>{s.value}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table View */}
      {view === 'table' && (
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <TH>Product</TH>
                  <TH>SKU</TH>
                  <TH>Category</TH>
                  <TH right>Purchase Price</TH>
                  <TH right>Selling Price</TH>
                  <TH right>GST</TH>
                  <TH right>Stock</TH>
                  <TH>Status</TH>
                  <TH>Expiry</TH>
                  <TH right>Actions</TH>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id} style={{ transition: 'background 0.12s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#FFFDF8')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <TD>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 38, height: 38, borderRadius: 8, background: '#FFF4DC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Package size={18} style={{ color: '#E5A02B' }} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13, color: '#302A24' }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: '#9d8f7e' }}>{p.brand}</div>
                        </div>
                      </div>
                    </TD>
                    <TD><code style={{ fontSize: 11.5, background: '#FFFAF0', padding: '2px 6px', borderRadius: 4, color: '#78845A' }}>{p.sku}</code></TD>
                    <TD><Badge variant="saffron" size="sm">{p.category}</Badge></TD>
                    <TD right>{formatCurrency(p.purchasePrice)}/{p.unit}</TD>
                    <TD right>
                      <div style={{ fontWeight: 600 }}>{formatCurrency(p.sellingPrice)}/{p.unit}</div>
                      <div style={{ fontSize: 11, color: '#78845A' }}>+{profit(p)}% margin</div>
                    </TD>
                    <TD right><Badge variant="neutral" size="sm">{p.gstPercent}%</Badge></TD>
                    <TD right>
                      <div style={{ fontWeight: 600, color: p.quantity <= p.minStockLevel ? '#dc2626' : '#302A24' }}>{p.quantity} {p.unit}</div>
                      <div style={{ fontSize: 11, color: '#9d8f7e' }}>Min: {p.minStockLevel}</div>
                    </TD>
                    <TD>{getStockBadge(p)}</TD>
                    <TD>{getExpiryBadge(p) ?? <span style={{ fontSize: 11.5, color: '#9d8f7e' }}>{p.expiryDate ? formatDate(p.expiryDate) : '—'}</span>}</TD>
                    <TD right>
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                        <button onClick={() => { setViewingProduct(p); setShowViewModal(true); }} style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A', transition: 'all 0.15s' }} onMouseEnter={e => { e.currentTarget.style.background = '#FFF4DC'; e.currentTarget.style.borderColor = '#E5A02B'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                          <Eye size={13} />
                        </button>
                        <button onClick={() => openEdit(p)} style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A', transition: 'all 0.15s' }} onMouseEnter={e => { e.currentTarget.style.background = '#e9f0da'; e.currentTarget.style.borderColor = '#78845A'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => setDeleteId(p.id)} style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#dc2626', transition: 'all 0.15s' }} onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.borderColor = '#fca5a5'; }} onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </TD>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A' }}>
              No products found. <button onClick={openAdd} style={{ color: '#E5A02B', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Add one?</button>
            </div>
          )}
        </div>
      )}

      {/* Grid View */}
      {view === 'grid' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {filtered.map(p => (
            <div key={p.id} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden', transition: 'box-shadow 0.2s, transform 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ height: 100, background: 'linear-gradient(135deg, #FFF4DC, #E9DCC3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Package size={36} style={{ color: '#E5A02B', opacity: 0.7 }} />
              </div>
              <div style={{ padding: '14px 16px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24', marginBottom: 2 }}>{p.name}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', marginBottom: 10 }}>{p.brand} · {p.sku}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: '#302A24' }}>{formatCurrency(p.sellingPrice)}</div>
                  {getStockBadge(p)}
                </div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#9d8f7e', marginBottom: 12 }}>
                  Stock: {p.quantity} {p.unit} · GST: {p.gstPercent}%
                </div>
                <div style={{ display: 'flex', gap: 7 }}>
                  <button onClick={() => openEdit(p)} style={{ flex: 1, padding: '7px', background: '#FFF4DC', border: '1px solid #E5A02B', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#C98219', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => setDeleteId(p.id)} style={{ padding: '7px 10px', background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 7, cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Trash2 size={12} style={{ color: '#dc2626' }} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        subtitle={editingProduct ? `Editing ${editingProduct.name}` : 'Fill in the product details below'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSave}>{editingProduct ? 'Save Changes' : 'Add Product'}</Button>
          </>
        }
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <PField label="Product Name *"><PInput value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="e.g. Basmati Rice Premium" /></PField>
          <PField label="SKU *"><PInput value={form.sku} onChange={v => setForm(f => ({ ...f, sku: v }))} placeholder="e.g. SKU-RICE-001" /></PField>
          <PField label="Category">
            <PSelect value={form.categoryId} onChange={v => { const cat = categories.find(c => c.id === v); setForm(f => ({ ...f, categoryId: v, category: cat?.name || '' })); }}
              options={[{ value: '', label: 'Select Category' }, ...categories.map(c => ({ value: c.id, label: c.name }))]} />
          </PField>
          <PField label="Brand"><PInput value={form.brand} onChange={v => setForm(f => ({ ...f, brand: v }))} placeholder="e.g. India Gate" /></PField>
          <PField label="Purchase Price (₹)"><PInput type="number" value={form.purchasePrice} onChange={v => setForm(f => ({ ...f, purchasePrice: parseFloat(v) || 0 }))} /></PField>
          <PField label="Selling Price (₹)"><PInput type="number" value={form.sellingPrice} onChange={v => setForm(f => ({ ...f, sellingPrice: parseFloat(v) || 0 }))} /></PField>
          <PField label="GST %">
            <PSelect value={form.gstPercent} onChange={v => setForm(f => ({ ...f, gstPercent: parseInt(v) }))}
              options={GST_RATES.map(r => ({ value: r, label: `${r}%` }))} />
          </PField>
          <PField label="Unit">
            <PSelect value={form.unit} onChange={v => setForm(f => ({ ...f, unit: v }))}
              options={UNITS.map(u => ({ value: u, label: u }))} />
          </PField>
          <PField label="Stock Quantity"><PInput type="number" value={form.quantity} onChange={v => setForm(f => ({ ...f, quantity: parseInt(v) || 0 }))} /></PField>
          <PField label="Min Stock Level"><PInput type="number" value={form.minStockLevel} onChange={v => setForm(f => ({ ...f, minStockLevel: parseInt(v) || 0 }))} /></PField>
          <PField label="Batch Number"><PInput value={form.batchNumber || ''} onChange={v => setForm(f => ({ ...f, batchNumber: v }))} placeholder="e.g. BTH-2024-001" /></PField>
          <PField label="Manufacturing Date"><PInput type="date" value={form.manufacturingDate || ''} onChange={v => setForm(f => ({ ...f, manufacturingDate: v }))} /></PField>
          <div style={{ gridColumn: '1/-1' }}>
            <PField label="Expiry Date"><PInput type="date" value={form.expiryDate || ''} onChange={v => setForm(f => ({ ...f, expiryDate: v }))} /></PField>
          </div>
          <div style={{ gridColumn: '1/-1' }}>
            <PField label="Description">
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="Brief product description…" rows={2}
                style={{ width: '100%', padding: '8px 11px', border: '1px solid #E2DDD4', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', background: '#F8F6F1', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
                onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
                onBlur={e => { e.currentTarget.style.borderColor = '#E2DDD4'; }}
              />
            </PField>
          </div>
          {form.purchasePrice > 0 && form.sellingPrice > 0 && (
            <div style={{ gridColumn: '1/-1', background: '#e9f0da', borderRadius: 8, padding: '10px 14px', display: 'flex', gap: 24 }}>
              <div><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#4a5a30' }}>Profit Margin: </span><strong style={{ color: '#78845A' }}>{profit({ ...form } as Product)}%</strong></div>
              <div><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#4a5a30' }}>Profit per unit: </span><strong style={{ color: '#78845A' }}>{formatCurrency(form.sellingPrice - form.purchasePrice)}</strong></div>
              <div><span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#4a5a30' }}>GST amount: </span><strong style={{ color: '#78845A' }}>{formatCurrency(form.sellingPrice * form.gstPercent / 100)}</strong></div>
            </div>
          )}
        </div>
      </Modal>

      {/* View Modal */}
      {viewingProduct && (
        <Modal isOpen={showViewModal} onClose={() => setShowViewModal(false)} title={viewingProduct.name} subtitle={`${viewingProduct.brand} · ${viewingProduct.sku}`} size="md"
          footer={<><Button variant="secondary" onClick={() => setShowViewModal(false)}>Close</Button><Button variant="primary" onClick={() => { setShowViewModal(false); openEdit(viewingProduct); }}>Edit Product</Button></>}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              { label: 'Category', value: viewingProduct.category },
              { label: 'SKU', value: viewingProduct.sku },
              { label: 'Purchase Price', value: formatCurrency(viewingProduct.purchasePrice) },
              { label: 'Selling Price', value: formatCurrency(viewingProduct.sellingPrice) },
              { label: 'GST Rate', value: `${viewingProduct.gstPercent}%` },
              { label: 'Stock', value: `${viewingProduct.quantity} ${viewingProduct.unit}` },
              { label: 'Min Stock', value: `${viewingProduct.minStockLevel} ${viewingProduct.unit}` },
              { label: 'Batch No.', value: viewingProduct.batchNumber || '—' },
              { label: 'Mfg. Date', value: viewingProduct.manufacturingDate ? formatDate(viewingProduct.manufacturingDate) : '—' },
              { label: 'Expiry Date', value: viewingProduct.expiryDate ? formatDate(viewingProduct.expiryDate) : '—' },
            ].map(item => (
              <div key={item.label} style={{ background: '#FFFAF0', borderRadius: 8, padding: '10px 14px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 3 }}>{item.label}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: '#302A24' }}>{item.value}</div>
              </div>
            ))}
          </div>
          {viewingProduct.description && (
            <div style={{ marginTop: 14, background: '#FFFAF0', borderRadius: 8, padding: '12px 14px' }}>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 4 }}>Description</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', lineHeight: 1.5 }}>{viewingProduct.description}</div>
            </div>
          )}
        </Modal>
      )}

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Product" subtitle="This action cannot be undone." size="sm"
        footer={<><Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button><Button variant="danger" onClick={() => deleteId && handleDelete(deleteId)}>Delete Product</Button></>}
      >
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#513B28' }}>
          Are you sure you want to delete <strong>{products.find(p => p.id === deleteId)?.name}</strong>? All associated data will be removed.
        </p>
      </Modal>
    </div>
  );
};

export default ProductsPage;
