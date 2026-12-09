import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Tag, User, CreditCard, CheckCircle, Search } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { products, categories, customers } from '../../data/mockData';
import { formatCurrency, generateInvoiceNumber } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Product, SaleItem, PaymentMethod } from '../../types';

interface CartItem extends SaleItem { product: Product; }

const RetailPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastInvoice, setLastInvoice] = useState('');

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || p.categoryId === categoryFilter;
    return matchSearch && matchCat && p.quantity > 0;
  });

  const addToCart = (prod: Product) => {
    setCart(c => {
      const existing = c.find(i => i.productId === prod.id);
      if (existing) {
        return c.map(i => i.productId === prod.id ? { ...i, quantity: i.quantity + 1, total: (i.quantity + 1) * i.unitPrice * (1 + i.gstPercent / 100) } : i);
      }
      const item: CartItem = {
        id: `ci-${Date.now()}`, productId: prod.id, productName: prod.name,
        quantity: 1, unit: prod.unit, unitPrice: prod.sellingPrice,
        discount: 0, gstPercent: prod.gstPercent,
        total: prod.sellingPrice * (1 + prod.gstPercent / 100),
        product: prod,
      };
      return [...c, item];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart(c => c.map(i => {
      if (i.id !== id) return i;
      const newQty = Math.max(0, i.quantity + delta);
      if (newQty === 0) return { ...i, quantity: 0 };
      return { ...i, quantity: newQty, total: newQty * i.unitPrice * (1 + i.gstPercent / 100) };
    }).filter(i => i.quantity > 0));
  };

  const removeItem = (id: string) => setCart(c => c.filter(i => i.id !== id));

  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const gstTotal = cart.reduce((s, i) => s + (i.unitPrice * i.quantity * i.gstPercent / 100), 0);
  const total = subtotal + gstTotal - discount;

  const handleCheckout = () => {
    if (cart.length === 0) { showToast.error('Cart is empty.'); return; }
    setShowCheckout(true);
  };

  const handleConfirmPayment = () => {
    const inv = generateInvoiceNumber();
    setLastInvoice(inv);
    setShowCheckout(false);
    setShowSuccess(true);
    setCart([]);
    setDiscount(0);
    setSelectedCustomer('');
    showToast.success(`Invoice ${inv} generated!`);
  };

  const PayMethodBtn = ({ method, label, icon }: { method: PaymentMethod; label: string; icon: string }) => (
    <button onClick={() => setPaymentMethod(method)}
      style={{ flex: 1, padding: '10px 8px', border: `1.5px solid ${paymentMethod === method ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 8, background: paymentMethod === method ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: paymentMethod === method ? 600 : 400, color: paymentMethod === method ? '#C98219' : '#78845A', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <span style={{ fontSize: 20 }}>{icon}</span>
      {label}
    </button>
  );

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader title="Retail & Sales" subtitle="Browse products and create sales orders" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20, alignItems: 'start' }}>
        {/* Product Catalogue */}
        <div>
          {/* Search & Filter */}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '14px 16px', marginBottom: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
              <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9d8f7e' }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
                style={{ width: '100%', padding: '7px 12px 7px 32px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
                onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; }}
              />
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button onClick={() => setCategoryFilter('all')} style={{ padding: '5px 12px', borderRadius: 20, border: `1.5px solid ${categoryFilter === 'all' ? '#E5A02B' : '#E9DCC3'}`, background: categoryFilter === 'all' ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: categoryFilter === 'all' ? 600 : 400, color: categoryFilter === 'all' ? '#C98219' : '#78845A', cursor: 'pointer' }}>All</button>
              {categories.slice(0, 6).map(c => (
                <button key={c.id} onClick={() => setCategoryFilter(c.id)} style={{ padding: '5px 12px', borderRadius: 20, border: `1.5px solid ${categoryFilter === c.id ? '#E5A02B' : '#E9DCC3'}`, background: categoryFilter === c.id ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: categoryFilter === c.id ? 600 : 400, color: categoryFilter === c.id ? '#C98219' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>{c.name}</button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 14 }}>
            {filtered.map(p => {
              const inCart = cart.find(i => i.productId === p.id);
              return (
                <div key={p.id} style={{ background: '#fff', border: `1.5px solid ${inCart ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 12, overflow: 'hidden', transition: 'all 0.2s', cursor: 'pointer' }}
                  onClick={() => addToCart(p)}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 14px rgba(0,0,0,0.1)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
                >
                  <div style={{ height: 80, background: 'linear-gradient(135deg, #FFF4DC, #E9DCC3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <span style={{ fontSize: 32 }}>
                      {p.categoryId === 'cat-1' ? '🌾' : p.categoryId === 'cat-2' ? '🌾' : p.categoryId === 'cat-3' ? '🫘' : p.categoryId === 'cat-4' ? '🌶️' : p.categoryId === 'cat-5' ? '🫙' : p.categoryId === 'cat-6' ? '📦' : p.categoryId === 'cat-7' ? '🍪' : p.categoryId === 'cat-8' ? '🥛' : p.categoryId === 'cat-9' ? '🧴' : '🥜'}
                    </span>
                    {inCart && (
                      <div style={{ position: 'absolute', top: 6, right: 6, width: 20, height: 20, borderRadius: '50%', background: '#E5A02B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 700 }}>
                        {inCart.quantity}
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '10px 12px' }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#302A24', marginBottom: 2, lineHeight: 1.3 }}>{p.name}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e', marginBottom: 8 }}>{p.brand}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#302A24' }}>{formatCurrency(p.sellingPrice)}</div>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#9d8f7e' }}>per {p.unit}</div>
                      </div>
                      <div style={{ width: 28, height: 28, borderRadius: 7, background: inCart ? '#E5A02B' : '#FFF4DC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Plus size={14} style={{ color: inCart ? '#fff' : '#E5A02B' }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, color: '#78845A', fontFamily: "'Poppins', sans-serif" }}>
              No products found for your search.
            </div>
          )}
        </div>

        {/* Cart */}
        <div style={{ position: 'sticky', top: 80 }}>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
            {/* Cart Header */}
            <div style={{ padding: '16px 18px', background: 'linear-gradient(135deg, #513B28, #302A24)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShoppingCart size={18} style={{ color: '#E5A02B' }} />
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#FFFAF0' }}>Shopping Cart</span>
              </div>
              {cart.length > 0 && (
                <span style={{ background: '#E5A02B', color: '#FFFAF0', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>{cart.length}</span>
              )}
            </div>

            {/* Customer */}
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #E9DCC3' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
                <User size={13} style={{ color: '#78845A' }} />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28' }}>Customer</span>
              </div>
              <select value={selectedCustomer} onChange={e => setSelectedCustomer(e.target.value)}
                style={{ width: '100%', padding: '7px 10px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#FFFAF0', outline: 'none' }}>
                <option value="">Walk-in Customer</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
              </select>
            </div>

            {/* Cart Items */}
            <div style={{ maxHeight: 300, overflowY: 'auto', padding: '8px 0' }}>
              {cart.length === 0 ? (
                <div style={{ padding: '32px', textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#9d8f7e' }}>
                  <ShoppingCart size={36} style={{ color: '#E9DCC3', marginBottom: 8, display: 'block', margin: '0 auto 8px' }} />
                  Click products to add them to cart
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderBottom: '1px solid #FFFAF0' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#302A24', lineHeight: 1.3 }}>{item.productName}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A' }}>{formatCurrency(item.unitPrice)}/{item.unit}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid #E9DCC3', background: '#FFFAF0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#513B28' }}><Minus size={11} /></button>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#302A24', minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)} style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid #E5A02B', background: '#FFF4DC', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E5A02B' }}><Plus size={11} /></button>
                    </div>
                    <div style={{ textAlign: 'right', minWidth: 70 }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#302A24' }}>{formatCurrency(item.unitPrice * item.quantity)}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#9d8f7e' }}>+{item.gstPercent}% GST</div>
                    </div>
                    <button onClick={() => removeItem(item.id)} style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: 2 }}><Trash2 size={13} /></button>
                  </div>
                ))
              )}
            </div>

            {/* Summary */}
            {cart.length > 0 && (
              <div style={{ padding: '12px 16px', borderTop: '1px solid #E9DCC3' }}>
                {/* Discount */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <Tag size={13} style={{ color: '#78845A' }} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28' }}>Discount (₹)</span>
                  <input type="number" value={discount} onChange={e => setDiscount(parseFloat(e.target.value) || 0)} min={0}
                    style={{ width: 80, marginLeft: 'auto', padding: '5px 8px', border: '1px solid #E9DCC3', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 13, textAlign: 'right', background: '#FFFAF0', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 12 }}>
                  {[
                    { label: 'Subtotal', value: formatCurrency(subtotal) },
                    { label: `GST`, value: formatCurrency(gstTotal) },
                    { label: 'Discount', value: `-${formatCurrency(discount)}` },
                  ].map(r => (
                    <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>{r.label}</span>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#302A24', fontWeight: 500 }}>{r.value}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1.5px solid #E9DCC3' }}>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Total</span>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 17, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(total)}</span>
                  </div>
                </div>
                <button onClick={handleCheckout}
                  style={{ width: '100%', padding: '12px', background: '#E5A02B', color: '#FFFAF0', border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#C98219')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#E5A02B')}
                >
                  <CreditCard size={16} /> Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <Modal isOpen={showCheckout} onClose={() => setShowCheckout(false)} title="Confirm Payment" subtitle={`${cart.length} items · ${formatCurrency(total)}`} size="sm"
        footer={<><Button variant="secondary" onClick={() => setShowCheckout(false)}>Back</Button><Button variant="primary" onClick={handleConfirmPayment}>Confirm & Generate Invoice</Button></>}
      >
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#513B28', marginBottom: 10 }}>Select Payment Method</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <PayMethodBtn method="cash" label="Cash" icon="💵" />
            <PayMethodBtn method="upi" label="UPI" icon="📱" />
            <PayMethodBtn method="card" label="Card" icon="💳" />
            <PayMethodBtn method="other" label="Other" icon="🏦" />
          </div>
        </div>
        <div style={{ background: '#FFFAF0', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 7 }}>
          {[
            { label: 'Items', value: `${cart.length} products` },
            { label: 'Subtotal', value: formatCurrency(subtotal) },
            { label: 'GST', value: formatCurrency(gstTotal) },
            { label: 'Discount', value: `-${formatCurrency(discount)}` },
          ].map(r => (
            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A' }}>{r.label}</span>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', fontWeight: 500 }}>{r.value}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1.5px solid #E9DCC3' }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24' }}>Grand Total</span>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 800, color: '#E5A02B' }}>{formatCurrency(total)}</span>
          </div>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)} title="" size="sm">
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#e9f0da', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <CheckCircle size={36} style={{ color: '#78845A' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#302A24', marginBottom: 6 }}>Payment Successful!</h2>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#78845A', marginBottom: 16 }}>Invoice generated successfully.</p>
          <div style={{ background: '#FFF4DC', borderRadius: 10, padding: '12px 20px', marginBottom: 20 }}>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 3 }}>Invoice Number</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#E5A02B' }}>{lastInvoice}</div>
          </div>
          <Button variant="primary" onClick={() => setShowSuccess(false)}>Start New Sale</Button>
        </div>
      </Modal>
    </div>
  );
};

export default RetailPage;
