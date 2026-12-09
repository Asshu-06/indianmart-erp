import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Phone, Mail, Package, Edit2, Plus, Trash2, LogOut, Shield } from 'lucide-react';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';
import { mockAddresses, mockStoreOrders } from '../../data/shopData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { STATUS_LABELS } from '../../types/shop';
import { showToast } from '../../components/common/Toast';

const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219', footerBg: '#0A1A1C' };

const CustomerProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { customer, isLoggedIn, logout } = useCustomerAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'addresses' | 'orders'>('profile');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: customer?.name || '', phone: customer?.phone || '' });

  if (!isLoggedIn || !customer) {
    return (
      <div style={{ background: D.page, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 500, padding: '0 20px', textAlign: 'center' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🔐</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, marginBottom: 10 }}>Sign In Required</h2>
          <button onClick={() => navigate('/shop/login?redirect=/shop/profile')} style={{ padding: '11px 24px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer' }}>Sign In</button>
        </div>
      </div>
    );
  }

  const handleLogout = () => { logout(); showToast.success('Signed out successfully.'); navigate('/shop'); };

  const inp = { width: '100%', padding: '9px 12px', border: `1px solid ${D.accent}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: D.text, background: D.hover, outline: 'none', boxSizing: 'border-box' as const };

  const TABS = [
    { key: 'profile', label: '👤 Profile', icon: <User size={15} /> },
    { key: 'addresses', label: '📍 Addresses', icon: <MapPin size={15} /> },
    { key: 'orders', label: '📦 Orders', icon: <Package size={15} /> },
  ];

  return (
    <div style={{ background: D.page, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 20px' }}>
        {/* Header Card */}
        <div style={{ background: 'linear-gradient(135deg, #0A1A1C 0%, #0F2022 100%)', borderRadius: 16, padding: '28px 32px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20, position: 'relative', border: `1px solid ${D.border}` }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: '#FFFAF0', flexShrink: 0, fontFamily: "'Playfair Display', serif" }}>
            {customer.name[0].toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: D.text, margin: 0 }}>{customer.name}</h2>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, marginTop: 4 }}>{customer.email}</div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted, marginTop: 2 }}>Member since {formatDate(customer.createdAt)}</div>
          </div>
          <button onClick={handleLogout} style={{ position: 'absolute', top: 20, right: 20, display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#f87171', cursor: 'pointer', transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(248,113,113,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(248,113,113,0.1)')}
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {/* Quick Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
          {[
            { label: 'Total Orders', value: mockStoreOrders.length, icon: '📦' },
            { label: 'Total Spent', value: formatCurrency(mockStoreOrders.reduce((s, o) => s + o.total, 0)), icon: '💰' },
            { label: 'Active Orders', value: mockStoreOrders.filter(o => !['delivered', 'cancelled', 'returned'].includes(o.status)).length, icon: '🚚' },
          ].map((s, i) => (
            <div key={i} style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12, padding: '14px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 700, color: D.text }}>{s.value}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: D.muted }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: `2px solid ${D.border}` }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key as typeof activeTab)}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 18px', background: 'none', border: 'none', borderBottom: activeTab === t.key ? `2px solid ${D.accent}` : '2px solid transparent', marginBottom: -2, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: activeTab === t.key ? 600 : 400, color: activeTab === t.key ? D.accent : D.muted, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: D.text, margin: 0 }}>Personal Information</h3>
              <button onClick={() => setEditing(p => !p)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: editing ? D.hover : 'rgba(229,160,43,0.1)', border: `1px solid ${editing ? D.border : 'rgba(229,160,43,0.3)'}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: editing ? D.muted : D.accent, cursor: 'pointer' }}>
                <Edit2 size={13} /> {editing ? 'Cancel' : 'Edit'}
              </button>
            </div>
            {editing ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: D.muted, display: 'block', marginBottom: 5 }}>Full Name</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={inp} />
                </div>
                <div>
                  <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: D.muted, display: 'block', marginBottom: 5 }}>Mobile Number</label>
                  <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} style={inp} />
                </div>
                <div style={{ gridColumn: '1/-1', display: 'flex', gap: 10 }}>
                  <button onClick={() => { setEditing(false); showToast.success('Profile updated.'); }} style={{ padding: '10px 24px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer' }}>Save Changes</button>
                  <button onClick={() => setEditing(false)} style={{ padding: '10px 20px', background: D.hover, border: `1px solid ${D.border}`, borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 500, color: D.text, cursor: 'pointer' }}>Cancel</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {[{ icon: <User size={15} />, label: 'Full Name', value: customer.name }, { icon: <Mail size={15} />, label: 'Email', value: customer.email }, { icon: <Phone size={15} />, label: 'Mobile', value: customer.phone }, { icon: <Shield size={15} />, label: 'Account Type', value: 'Customer' }].map(r => (
                  <div key={r.label} style={{ background: D.hover, borderRadius: 10, padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'flex-start', border: `1px solid ${D.border}` }}>
                    <span style={{ color: D.accent, flexShrink: 0, marginTop: 2 }}>{r.icon}</span>
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted, marginBottom: 2 }}>{r.label}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: D.text }}>{r.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Addresses Tab */}
        {activeTab === 'addresses' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
            {mockAddresses.map(addr => (
              <div key={addr.id} style={{ background: D.surface, border: `1.5px solid ${addr.isDefault ? D.accent : D.border}`, borderRadius: 14, padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: D.text }}>{addr.label}</span>
                    {addr.isDefault && <span style={{ background: 'rgba(154,170,112,0.15)', color: '#9aaa70', borderRadius: 5, fontSize: 10, fontWeight: 700, padding: '2px 6px', fontFamily: "'Poppins', sans-serif" }}>Default</span>}
                  </div>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <button onClick={() => showToast.info('Edit address coming soon.')} style={{ width: 28, height: 28, border: `1px solid ${D.border}`, borderRadius: 6, background: D.hover, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted, transition: 'border-color 0.12s' }} onMouseEnter={e => (e.currentTarget.style.borderColor = D.accent)} onMouseLeave={e => (e.currentTarget.style.borderColor = D.border)}><Edit2 size={12} /></button>
                    <button onClick={() => showToast.info('Address deleted.')} style={{ width: 28, height: 28, border: '1px solid rgba(248,113,113,0.3)', borderRadius: 6, background: 'rgba(248,113,113,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f87171' }}><Trash2 size={12} /></button>
                  </div>
                </div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, color: D.text, marginBottom: 3 }}>{addr.recipientName}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted, lineHeight: 1.5 }}>{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}<br />{addr.city}, {addr.state} – {addr.pincode}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted, marginTop: 5 }}>📞 {addr.phone}</div>
              </div>
            ))}
            <button onClick={() => showToast.info('Add address form coming soon.')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '24px', border: `2px dashed ${D.border}`, borderRadius: 14, background: 'transparent', cursor: 'pointer', color: D.muted, transition: 'border-color 0.15s, color 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = D.accent; e.currentTarget.style.color = D.accent; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = D.border; e.currentTarget.style.color = D.muted; }}
            >
              <Plus size={24} />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600 }}>Add New Address</span>
            </button>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {mockStoreOrders.map(order => (
              <div key={order.id} style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', transition: 'border-color 0.15s' }}
                onClick={() => navigate('/shop/my-orders')}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = D.accent}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = D.border}
              >
                <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(229,160,43,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Package size={20} style={{ color: D.accent }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, color: D.accent }}>{order.orderNumber}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted, marginTop: 2 }}>{order.items.length} items · {formatDate(order.createdAt)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: D.text }}>{formatCurrency(order.total)}</div>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted, marginTop: 2, display: 'block' }}>{STATUS_LABELS[order.status]}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerProfilePage;
