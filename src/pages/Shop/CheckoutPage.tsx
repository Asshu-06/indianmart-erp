import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, MapPin, CreditCard, Package, ChevronRight, Plus, AlertCircle } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';
import { mockAddresses } from '../../data/shopData';
import { formatCurrency } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
// types used by checkout state only

const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219' };

type Step = 1 | 2 | 3 | 4;

const PAY_METHODS = [
  { key: 'upi',   label: 'UPI / PhonePe / GPay', icon: '📱', note: 'Instant payment · Most preferred' },
  { key: 'card',  label: 'Debit / Credit Card',  icon: '💳', note: 'Visa, Mastercard, RuPay accepted' },
  { key: 'cash',  label: 'Cash on Delivery',     icon: '💵', note: 'Pay when your order arrives' },
  { key: 'other', label: 'Net Banking',           icon: '🏦', note: 'All major banks supported' },
];

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, summary, clearCart } = useCart();
  const { isLoggedIn, customer } = useCustomerAuth();
  const [step, setStep] = useState<Step>(1);
  const [selectedAddressId, setSelectedAddressId] = useState(mockAddresses[0].id);
  const [payMethod, setPayMethod] = useState('upi');
  const [orderNumber, setOrderNumber] = useState('');
  const [isPlacing, setIsPlacing] = useState(false);
  const [_showNewAddr, _setShowNewAddr] = useState(false);

  const selectedAddress = mockAddresses.find(a => a.id === selectedAddressId) || mockAddresses[0];

  const EmptyState = ({ title, msg, btnLabel, btnAction }: { title: string; msg: string; btnLabel: string; btnAction: () => void }) => (
    <div style={{ background: D.page, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ maxWidth: 500, padding: '0 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, marginBottom: 10 }}>{title}</h2>
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.muted, marginBottom: 24 }}>{msg}</p>
        <button onClick={btnAction} style={{ padding: '11px 24px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer' }}>{btnLabel}</button>
      </div>
    </div>
  );

  if (items.length === 0 && step !== 4) return <EmptyState title="Your cart is empty" msg="Add items to your cart before checking out." btnLabel="Browse Products" btnAction={() => navigate('/shop/products')} />;
  if (!isLoggedIn && step !== 4) return <EmptyState title="Sign in to Checkout" msg="Please sign in to place your order." btnLabel="Sign In to Continue" btnAction={() => navigate(`/shop/login?redirect=${encodeURIComponent('/shop/checkout')}`)} />;

  const handlePlaceOrder = async () => {
    setIsPlacing(true);
    await new Promise(r => setTimeout(r, 1500));
    const ord = `IM-2024-${Math.floor(Math.random() * 900000) + 100000}`;
    setOrderNumber(ord); clearCart(); setIsPlacing(false); setStep(4);
    showToast.success(`Order ${ord} placed! 🎉`);
  };

  const StepDot = ({ n, label }: { n: Step; label: string }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: step >= n ? D.accent : D.border, color: step >= n ? '#fff' : D.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, marginBottom: 5, transition: 'all 0.3s' }}>
        {step > n ? '✓' : n}
      </div>
      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: step >= n ? D.accent : D.muted, fontWeight: step >= n ? 600 : 400, textAlign: 'center' }}>{label}</span>
    </div>
  );

  const Radio = ({ selected }: { selected: boolean }) => (
    <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2.5px solid ${selected ? D.accent : D.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      {selected && <div style={{ width: 10, height: 10, borderRadius: '50%', background: D.accent }} />}
    </div>
  );

  return (
    <div style={{ background: D.page, minHeight: '100vh' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 20px' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: D.text, marginBottom: 28 }}>Checkout</h1>

        {step !== 4 && (
          <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 14, padding: '20px 32px', marginBottom: 28, display: 'flex', alignItems: 'flex-start', gap: 0 }}>
            <StepDot n={1} label="Address" />
            <div style={{ flex: 1, height: 2, background: step >= 2 ? D.accent : D.border, marginTop: 15, transition: 'background 0.3s' }} />
            <StepDot n={2} label="Payment" />
            <div style={{ flex: 1, height: 2, background: step >= 3 ? D.accent : D.border, marginTop: 15, transition: 'background 0.3s' }} />
            <StepDot n={3} label="Review" />
          </div>
        )}

        {step !== 4 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
            <div>
              {/* Step 1: Address */}
              {step === 1 && (
                <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, padding: '24px' }}>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: D.text, margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <MapPin size={18} style={{ color: D.accent }} /> Delivery Address
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {mockAddresses.map(addr => (
                      <div key={addr.id} onClick={() => setSelectedAddressId(addr.id)}
                        style={{ border: `2px solid ${selectedAddressId === addr.id ? D.accent : D.border}`, borderRadius: 12, padding: '14px 16px', cursor: 'pointer', background: selectedAddressId === addr.id ? D.hover : D.surface, transition: 'all 0.15s' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                          <Radio selected={selectedAddressId === addr.id} />
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
                              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: D.text }}>{addr.label}</span>
                              {addr.isDefault && <span style={{ background: 'rgba(154,170,112,0.15)', color: '#9aaa70', borderRadius: 5, fontSize: 10, fontWeight: 700, padding: '2px 7px', fontFamily: "'Poppins', sans-serif" }}>Default</span>}
                            </div>
                            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.text, fontWeight: 500 }}>{addr.recipientName}</div>
                            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted, marginTop: 2, lineHeight: 1.5 }}>{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}<br />{addr.city}, {addr.state} – {addr.pincode}</div>
                            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted, marginTop: 3 }}>📞 {addr.phone}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 14px', border: `1.5px dashed ${D.border}`, borderRadius: 12, background: 'transparent', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, fontWeight: 600, cursor: 'pointer', transition: 'border-color 0.15s, color 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = D.accent; e.currentTarget.style.color = D.accent; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = D.border; e.currentTarget.style.color = D.muted; }}
                    >
                      <Plus size={15} /> Add New Address
                    </button>
                  </div>
                  <button onClick={() => setStep(2)} style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', background: D.accent, border: 'none', borderRadius: 11, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer', transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)}
                    onMouseLeave={e => (e.currentTarget.style.background = D.accent)}
                  >Continue to Payment <ChevronRight size={16} /></button>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, padding: '24px' }}>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: D.text, margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <CreditCard size={18} style={{ color: D.accent }} /> Payment Method
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {PAY_METHODS.map(m => (
                      <div key={m.key} onClick={() => setPayMethod(m.key)}
                        style={{ border: `2px solid ${payMethod === m.key ? D.accent : D.border}`, borderRadius: 12, padding: '14px 16px', cursor: 'pointer', background: payMethod === m.key ? D.hover : D.surface, display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.15s' }}>
                        <Radio selected={payMethod === m.key} />
                        <span style={{ fontSize: 24 }}>{m.icon}</span>
                        <div>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: D.text }}>{m.label}</div>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: D.muted }}>{m.note}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.2)', borderRadius: 10, padding: '12px 14px', marginTop: 16, display: 'flex', gap: 8 }}>
                    <AlertCircle size={15} style={{ color: '#fbbf24', flexShrink: 0, marginTop: 1 }} />
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#fbbf24' }}>Payment processing is for demo purposes. No actual charge will be made.</span>
                  </div>
                  <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                    <button onClick={() => setStep(1)} style={{ padding: '11px 20px', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: D.text, cursor: 'pointer', transition: 'border-color 0.15s' }} onMouseEnter={e => (e.currentTarget.style.borderColor = D.accent)} onMouseLeave={e => (e.currentTarget.style.borderColor = D.border)}>← Back</button>
                    <button onClick={() => setStep(3)} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer', transition: 'background 0.15s' }} onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)} onMouseLeave={e => (e.currentTarget.style.background = D.accent)}>
                      Review Order <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div>
                  <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, padding: '24px', marginBottom: 16 }}>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: D.text, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Package size={18} style={{ color: D.accent }} /> Order Items
                    </h2>
                    {items.map(item => (
                      <div key={item.productId} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 0', borderBottom: `1px solid ${D.border}` }}>
                        <div style={{ width: 48, height: 48, borderRadius: 10, background: 'linear-gradient(135deg, #1A3033, #233A3D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{item.imageEmoji}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: D.text }}>{item.productName}</div>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: D.muted }}>{item.quantity} × {formatCurrency(item.sellingPrice)}</div>
                        </div>
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: D.text, flexShrink: 0 }}>{formatCurrency(item.sellingPrice * item.quantity * (1 + item.gstPercent / 100))}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
                    <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12, padding: '14px 16px' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Delivering To</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text }}>{selectedAddress.recipientName}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted, lineHeight: 1.5, marginTop: 2 }}>{selectedAddress.line1}, {selectedAddress.city}</div>
                    </div>
                    <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12, padding: '14px 16px' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Payment Method</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: D.text }}>
                        {PAY_METHODS.find(m => m.key === payMethod)?.icon} {PAY_METHODS.find(m => m.key === payMethod)?.label}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => setStep(2)} style={{ padding: '11px 20px', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: D.text, cursor: 'pointer' }}>← Back</button>
                    <button onClick={handlePlaceOrder} disabled={isPlacing}
                      style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '13px', background: isPlacing ? D.accentDeep : D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#FFFAF0', cursor: isPlacing ? 'not-allowed' : 'pointer', boxShadow: '0 4px 16px rgba(229,160,43,0.3)' }}>
                      {isPlacing ? (
                        <svg style={{ animation: 'spin 0.8s linear infinite' }} width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>
                      ) : (<><CheckCircle size={17} /> Place Order · {formatCurrency(summary.total)}</>)}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Sidebar */}
            <div style={{ position: 'sticky', top: 80, background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, padding: '20px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: D.text, margin: '0 0 16px' }}>Price Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                {[{ label: `Items (${summary.itemCount})`, value: formatCurrency(summary.subtotal) }, { label: 'GST', value: formatCurrency(summary.gstAmount) }, { label: 'Delivery', value: summary.deliveryFee === 0 ? 'FREE' : formatCurrency(summary.deliveryFee) }].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted }}>{r.label}</span>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: r.value === 'FREE' ? '#4ade80' : D.body, fontWeight: r.value === 'FREE' ? 700 : 400 }}>{r.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: `2px solid ${D.border}` }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: D.text }}>Total</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 800, color: D.accent }}>{formatCurrency(summary.total)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation */}
        {step === 4 && (
          <div style={{ maxWidth: 540, margin: '0 auto', textAlign: 'center', padding: '20px' }}>
            <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 20, padding: '48px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(74,222,128,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <CheckCircle size={40} style={{ color: '#4ade80' }} />
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: D.text, marginBottom: 10 }}>Order Placed! 🎉</h2>
              <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.muted, marginBottom: 24 }}>Thank you for shopping with IndianMart. Your order is being processed.</p>
              <div style={{ background: 'rgba(229,160,43,0.1)', border: '1px solid rgba(229,160,43,0.2)', borderRadius: 12, padding: '16px 20px', marginBottom: 24 }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted, marginBottom: 4 }}>Order Number</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: D.accent }}>{orderNumber}</div>
              </div>
              <div style={{ background: D.hover, borderRadius: 10, padding: '12px 16px', marginBottom: 28, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[{ icon: '📦', text: 'Your order is being confirmed' }, { icon: '🚚', text: 'Estimated delivery: 2–4 business days' }, { icon: '📧', text: `Confirmation sent to ${customer?.email}` }].map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.body }}><span>{s.icon}</span>{s.text}</div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => navigate('/shop/my-orders')} style={{ flex: 1, padding: '12px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer', transition: 'background 0.15s' }} onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)} onMouseLeave={e => (e.currentTarget.style.background = D.accent)}>Track Order</button>
                <button onClick={() => navigate('/shop/products')} style={{ flex: 1, padding: '12px', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: D.text, cursor: 'pointer', transition: 'border-color 0.15s' }} onMouseEnter={e => (e.currentTarget.style.borderColor = D.accent)} onMouseLeave={e => (e.currentTarget.style.borderColor = D.border)}>Continue Shopping</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
