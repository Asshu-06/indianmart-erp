import React, { useState, useRef } from 'react';
import { Search, Plus, Minus, Trash2, Printer, RotateCcw, User, IndianRupee, CheckCircle } from 'lucide-react';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { products, customers, categories } from '../../data/mockData';
import { formatCurrency, generateInvoiceNumber } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Product, PaymentMethod } from '../../types';

interface BillItem { id: string; product: Product; quantity: number; discount: number; }

const PAY_METHODS: { key: PaymentMethod; label: string; icon: string }[] = [
  { key: 'cash', label: 'Cash', icon: '💵' },
  { key: 'upi', label: 'UPI', icon: '📱' },
  { key: 'card', label: 'Card', icon: '💳' },
  { key: 'other', label: 'Other', icon: '🏦' },
];

const POSPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [items, setItems] = useState<BillItem[]>([]);
  const [customerId, setCustomerId] = useState('');
  const [globalDiscount, setGlobalDiscount] = useState(0);
  const [payMethod, setPayMethod] = useState<PaymentMethod>('cash');
  const [showInvoice, setShowInvoice] = useState(false);
  const [invoiceData, setInvoiceData] = useState<{ number: string; date: string } | null>(null);
  const invoiceRef = useRef<HTMLDivElement>(null);

  const filteredProducts = products.filter(p => {
    const ms = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const mc = catFilter === 'all' || p.categoryId === catFilter;
    return ms && mc && p.quantity > 0;
  });

  const addItem = (p: Product) => {
    setItems(prev => {
      const ex = prev.find(i => i.product.id === p.id);
      if (ex) return prev.map(i => i.product.id === p.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { id: `bi-${Date.now()}`, product: p, quantity: 1, discount: 0 }];
    });
  };

  const updateQty = (id: string, q: number) => {
    if (q <= 0) { setItems(p => p.filter(i => i.id !== id)); return; }
    setItems(p => p.map(i => i.id === id ? { ...i, quantity: q } : i));
  };

  const updateItemDiscount = (id: string, d: number) => setItems(p => p.map(i => i.id === id ? { ...i, discount: d } : i));

  const getItemTotal = (item: BillItem) => {
    const base = item.product.sellingPrice * item.quantity;
    const afterDisc = base - item.discount;
    const gst = afterDisc * item.product.gstPercent / 100;
    return afterDisc + gst;
  };

  const subtotal = items.reduce((s, i) => s + i.product.sellingPrice * i.quantity - i.discount, 0);
  const gstTotal = items.reduce((s, i) => s + (i.product.sellingPrice * i.quantity - i.discount) * i.product.gstPercent / 100, 0);
  const grand = subtotal + gstTotal - globalDiscount;
  const customer = customers.find(c => c.id === customerId);

  const handleBill = () => {
    if (items.length === 0) { showToast.error('Bill is empty.'); return; }
    const inv = { number: generateInvoiceNumber(), date: new Date().toLocaleDateString('en-IN') };
    setInvoiceData(inv);
    setShowInvoice(true);
  };

  const handlePrint = () => {
    window.print();
    showToast.success('Invoice sent to printer.');
  };

  const handleNewBill = () => {
    setItems([]);
    setGlobalDiscount(0);
    setCustomerId('');
    setShowInvoice(false);
    setInvoiceData(null);
    showToast.success('Ready for new bill.');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 0, height: 'calc(100vh - 120px)', animation: 'fadeIn 0.3s ease' }}>
      {/* Left: Product selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderRight: '1px solid #E9DCC3', paddingRight: 20, overflowY: 'auto', paddingBottom: 20 }}>
        <div style={{ position: 'sticky', top: 0, background: '#FFFAF0', paddingTop: 4, paddingBottom: 12, zIndex: 2 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: '#302A24', marginBottom: 12 }}>
            🏪 Store Billing (POS)
          </h1>
          {/* Search */}
          <div style={{ position: 'relative', marginBottom: 10 }}>
            <Search size={15} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9d8f7e' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or SKU…"
              style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1.5px solid #E9DCC3', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 13.5, background: '#fff', outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; }}
            />
          </div>
          {/* Category Shortcuts */}
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4 }}>
            <button onClick={() => setCatFilter('all')} style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${catFilter === 'all' ? '#E5A02B' : '#E9DCC3'}`, background: catFilter === 'all' ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: catFilter === 'all' ? '#C98219' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>All</button>
            {categories.map(c => (
              <button key={c.id} onClick={() => setCatFilter(c.id)} style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${catFilter === c.id ? '#E5A02B' : '#E9DCC3'}`, background: catFilter === c.id ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: catFilter === c.id ? 600 : 400, color: catFilter === c.id ? '#C98219' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>{c.name}</button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
          {filteredProducts.map(p => {
            const inBill = items.find(i => i.product.id === p.id);
            return (
              <button key={p.id} onClick={() => addItem(p)}
                style={{ background: inBill ? '#FFF4DC' : '#fff', border: `1.5px solid ${inBill ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 10, padding: '12px', textAlign: 'left', cursor: 'pointer', transition: 'all 0.15s', position: 'relative' }}
                onMouseEnter={e => { if (!inBill) (e.currentTarget as HTMLButtonElement).style.borderColor = '#E5A02B'; }}
                onMouseLeave={e => { if (!inBill) (e.currentTarget as HTMLButtonElement).style.borderColor = '#E9DCC3'; }}
              >
                <div style={{ fontSize: 28, marginBottom: 6 }}>
                  {p.categoryId === 'cat-1' ? '🌾' : p.categoryId === 'cat-2' ? '🌾' : p.categoryId === 'cat-3' ? '🫘' : p.categoryId === 'cat-4' ? '🌶️' : p.categoryId === 'cat-5' ? '🫙' : p.categoryId === 'cat-6' ? '📦' : p.categoryId === 'cat-7' ? '🍪' : p.categoryId === 'cat-8' ? '🥛' : p.categoryId === 'cat-9' ? '🧴' : '🥜'}
                </div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#302A24', lineHeight: 1.3, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: inBill ? '#C98219' : '#E5A02B' }}>{formatCurrency(p.sellingPrice)}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#9d8f7e' }}>per {p.unit} · GST {p.gstPercent}%</div>
                {inBill && (
                  <div style={{ position: 'absolute', top: 7, right: 7, width: 20, height: 20, borderRadius: '50%', background: '#E5A02B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>
                    {inBill.quantity}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Bill Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: 20, overflowY: 'auto' }}>
        {/* Customer */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
            <User size={14} style={{ color: '#78845A' }} />
            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28' }}>Customer</span>
          </div>
          <select value={customerId} onChange={e => setCustomerId(e.target.value)}
            style={{ width: '100%', padding: '8px 10px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#fff', outline: 'none' }}>
            <option value="">Walk-in Customer</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name} – {c.phone}</option>)}
          </select>
        </div>

        {/* Bill Items */}
        <div style={{ flex: 1, background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, overflow: 'hidden', marginBottom: 12 }}>
          <div style={{ padding: '10px 14px', background: '#FFFAF0', borderBottom: '1px solid #E9DCC3', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28' }}>Bill Items</span>
            {items.length > 0 && <button onClick={() => setItems([])} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}>Clear All</button>}
          </div>
          <div style={{ maxHeight: 300, overflowY: 'auto' }}>
            {items.length === 0 ? (
              <div style={{ padding: '32px', textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#9d8f7e' }}>
                Select products from the left panel
              </div>
            ) : (
              items.map((item, idx) => (
                <div key={item.id} style={{ padding: '10px 14px', borderBottom: idx < items.length - 1 ? '1px solid #FFFAF0' : 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#302A24', flex: 1 }}>{item.product.name}</span>
                    <button onClick={() => setItems(p => p.filter(i => i.id !== item.id))} style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', marginLeft: 6 }}><Trash2 size={12} /></button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <button onClick={() => updateQty(item.id, item.quantity - 1)} style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid #E9DCC3', background: '#FFFAF0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={10} /></button>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)} style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid #E5A02B', background: '#FFF4DC', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={10} /></button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e' }}>Disc ₹</span>
                      <input type="number" value={item.discount} min={0} onChange={e => updateItemDiscount(item.id, parseFloat(e.target.value) || 0)}
                        style={{ width: 55, padding: '4px 6px', border: '1px solid #E9DCC3', borderRadius: 6, fontFamily: "'Poppins', sans-serif", fontSize: 12, textAlign: 'right', background: '#FFFAF0', outline: 'none' }} />
                    </div>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#302A24' }}>{formatCurrency(getItemTotal(item))}</span>
                  </div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#9d8f7e' }}>
                    {formatCurrency(item.product.sellingPrice)}/{item.product.unit} · GST {item.product.gstPercent}%
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Payment Summary */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '14px 16px', marginBottom: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 12 }}>
            {[
              { label: 'Subtotal', value: formatCurrency(subtotal) },
              { label: 'GST Total', value: formatCurrency(gstTotal) },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>{r.label}</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24' }}>{r.value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>Discount (₹)</span>
              <input type="number" value={globalDiscount} min={0} onChange={e => setGlobalDiscount(parseFloat(e.target.value) || 0)}
                style={{ width: 80, padding: '4px 8px', border: '1px solid #E9DCC3', borderRadius: 6, fontFamily: "'Poppins', sans-serif", fontSize: 13, textAlign: 'right', background: '#FFFAF0', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1.5px solid #E9DCC3' }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24' }}>Grand Total</span>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(grand)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 12 }}>
            {PAY_METHODS.map(m => (
              <button key={m.key} onClick={() => setPayMethod(m.key)}
                style={{ padding: '8px 4px', border: `1.5px solid ${payMethod === m.key ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 8, background: payMethod === m.key ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: payMethod === m.key ? 600 : 400, color: payMethod === m.key ? '#C98219' : '#78845A', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                <span style={{ fontSize: 18 }}>{m.icon}</span>
                {m.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleNewBill}
              style={{ flex: 0, padding: '10px 12px', background: '#FFFAF0', border: '1px solid #E9DCC3', borderRadius: 9, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A' }}>
              <RotateCcw size={16} />
            </button>
            <button onClick={handleBill}
              style={{ flex: 1, padding: '11px', background: '#E5A02B', color: '#FFFAF0', border: 'none', borderRadius: 9, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'background 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#C98219')}
              onMouseLeave={e => (e.currentTarget.style.background = '#E5A02B')}
            >
              <IndianRupee size={16} /> Generate Bill
            </button>
          </div>
        </div>
      </div>

      {/* Invoice Modal */}
      <Modal isOpen={showInvoice} onClose={() => setShowInvoice(false)} title="Tax Invoice" subtitle={`IndianMart · GST Ready Invoice`} size="lg"
        footer={
          <>
            <Button variant="secondary" icon={<RotateCcw size={14} />} onClick={handleNewBill}>New Bill</Button>
            <Button variant="outline" icon={<Printer size={14} />} onClick={handlePrint}>Print Invoice</Button>
          </>
        }
      >
        {invoiceData && (
          <div ref={invoiceRef} style={{ fontFamily: "'Poppins', sans-serif" }}>
            {/* Invoice Header */}
            <div style={{ textAlign: 'center', marginBottom: 20, paddingBottom: 16, borderBottom: '2px solid #E9DCC3' }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 800, color: '#302A24' }}>Indian<span style={{ color: '#E5A02B' }}>Mart</span></div>
              <div style={{ fontSize: 11, color: '#78845A', marginTop: 2 }}>Smart Retail. Smarter Business.</div>
              <div style={{ fontSize: 11, color: '#9d8f7e', marginTop: 4 }}>123, Market Road, New Delhi – 110001 · GSTIN: 07ABCDE1234F1Z5</div>
            </div>
            {/* Invoice Meta */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: '#78845A', marginBottom: 2 }}>Bill To</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#302A24' }}>{customer?.name || 'Walk-in Customer'}</div>
                {customer && <div style={{ fontSize: 11.5, color: '#78845A' }}>{customer.phone}</div>}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#E5A02B' }}>{invoiceData.number}</div>
                <div style={{ fontSize: 11, color: '#78845A', marginTop: 2 }}>Date: {invoiceData.date}</div>
                <div style={{ fontSize: 11, color: '#78845A' }}>Payment: {payMethod.toUpperCase()}</div>
              </div>
            </div>
            {/* Items Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
              <thead>
                <tr style={{ background: '#FFFAF0' }}>
                  {['#', 'Product', 'Qty', 'Rate', 'GST%', 'GST Amt', 'Total'].map(h => (
                    <th key={h} style={{ padding: '8px 10px', fontSize: 11, fontWeight: 600, color: '#78845A', textAlign: h === '#' ? 'left' : 'right', borderBottom: '1.5px solid #E9DCC3' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => {
                  const base = item.product.sellingPrice * item.quantity - item.discount;
                  const gstAmt = base * item.product.gstPercent / 100;
                  return (
                    <tr key={item.id}>
                      <td style={{ padding: '7px 10px', fontSize: 12, color: '#302A24', borderBottom: '1px solid #FFFAF0' }}>{i + 1}</td>
                      <td style={{ padding: '7px 10px', fontSize: 12, color: '#302A24', borderBottom: '1px solid #FFFAF0' }}>
                        <div style={{ fontWeight: 500 }}>{item.product.name}</div>
                        {item.discount > 0 && <div style={{ fontSize: 10.5, color: '#78845A' }}>Disc: {formatCurrency(item.discount)}</div>}
                      </td>
                      <td style={{ padding: '7px 10px', fontSize: 12, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{item.quantity} {item.product.unit}</td>
                      <td style={{ padding: '7px 10px', fontSize: 12, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{formatCurrency(item.product.sellingPrice)}</td>
                      <td style={{ padding: '7px 10px', fontSize: 12, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{item.product.gstPercent}%</td>
                      <td style={{ padding: '7px 10px', fontSize: 12, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{formatCurrency(gstAmt)}</td>
                      <td style={{ padding: '7px 10px', fontSize: 12, fontWeight: 600, color: '#302A24', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>{formatCurrency(base + gstAmt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {/* Totals */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
              <div style={{ width: 220 }}>
                {[
                  { label: 'Subtotal', value: formatCurrency(subtotal) },
                  { label: 'Total GST', value: formatCurrency(gstTotal) },
                  { label: 'Discount', value: `-${formatCurrency(globalDiscount)}` },
                ].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 12.5, color: '#78845A' }}>{r.label}</span>
                    <span style={{ fontSize: 12.5, color: '#302A24' }}>{r.value}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 6, borderTop: '1.5px solid #E9DCC3', marginTop: 4 }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Grand Total</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(grand)}</span>
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'center', paddingTop: 12, borderTop: '1px solid #E9DCC3' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#78845A' }}>
                <CheckCircle size={14} style={{ color: '#78845A' }} />
                <span style={{ fontSize: 11.5, fontWeight: 500 }}>Payment Received · {payMethod.toUpperCase()}</span>
              </div>
              <div style={{ fontSize: 10.5, color: '#9d8f7e', marginTop: 4 }}>Thank you for shopping at IndianMart! 🛒</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default POSPage;
