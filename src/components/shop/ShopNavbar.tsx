import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, LogOut, Package, ChevronDown } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';
import { categories } from '../../data/shopData';

// Customer dark-store tokens
const D = {
  nav:        '#0F2022',  // Deep Petrol Slate
  surface:    '#1D3538',  // Elevated Petrol
  border:     '#233A3D',  // Dark Spruce
  hover:      '#243E42',
  text:       '#F5F0E8',  // Warm ivory
  textMuted:  '#8A9EA0',
  accent:     '#E5A02B',
  accentDeep: '#C98219',
  topBar:     '#0A1A1C',  // slightly darker for announcement strip
};

const ShopNavbar: React.FC = () => {
  const navigate = useNavigate();
  const { summary } = useCart();
  const { customer, isLoggedIn, logout } = useCustomerAuth();
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/shop/products?search=${encodeURIComponent(search.trim())}`); setSearch(''); setMobileOpen(false); }
  };
  const handleLogout = () => { logout(); setShowUserMenu(false); navigate('/shop'); };

  return (
    <>
      {/* Announcement strip */}
      <div style={{ background: D.topBar, color: D.textMuted, textAlign: 'center', fontSize: 12, padding: '7px', fontFamily: "'Poppins', sans-serif", borderBottom: `1px solid ${D.border}` }}>
        🚚 Free delivery on orders above ₹500 &nbsp;·&nbsp; 🌟 Fresh products every day
      </div>

      {/* Main navbar */}
      <nav style={{ background: D.nav, borderBottom: `1px solid ${D.border}`, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.3)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', gap: 16, height: 64 }}>

          {/* Logo */}
          <Link to="/shop" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 9, flexShrink: 0 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(229,160,43,0.4)' }}>
              <ShoppingCart size={18} color="#FFFAF0" strokeWidth={2.2} />
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 800, color: D.text, lineHeight: 1.1 }}>
                Indian<span style={{ color: D.accent }}>Mart</span>
              </div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 9, color: D.textMuted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Online Store</div>
            </div>
          </Link>

          {/* Categories dropdown */}
          <div className="hidden-mobile" style={{ position: 'relative' }}>
            <button
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
              onClick={() => navigate('/shop/products')}
              style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '8px 14px', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.accent, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'border-color 0.15s' }}
              onFocus={() => {}} // accessible
            >
              Categories <ChevronDown size={14} />
            </button>
            {showCategories && (
              <div
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}
                style={{ position: 'absolute', top: '100%', left: 0, background: D.surface, border: `1px solid ${D.border}`, borderRadius: 10, boxShadow: '0 12px 32px rgba(0,0,0,0.5)', zIndex: 200, minWidth: 210, padding: '8px 0', marginTop: 4 }}
              >
                {categories.map(c => (
                  <button key={c.id} onClick={() => { navigate(`/shop/products?category=${c.id}`); setShowCategories(false); }}
                    style={{ display: 'block', width: '100%', textAlign: 'left', padding: '9px 16px', background: 'none', border: 'none', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.text, cursor: 'pointer', transition: 'background 0.12s, color 0.12s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = D.hover; e.currentTarget.style.color = D.accent; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = D.text; }}
                  >{c.name}</button>
                ))}
              </div>
            )}
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: 460 }} className="hidden-mobile">
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: D.textMuted }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search rice, dal, spices, oil…"
                style={{ width: '100%', padding: '9px 44px 9px 34px', border: `1.5px solid ${D.border}`, borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: D.surface, color: D.text, outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
                onFocus={e => { e.currentTarget.style.borderColor = D.accent; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.15)'; }}
                onBlur={e => { e.currentTarget.style.borderColor = D.border; e.currentTarget.style.boxShadow = 'none'; }}
              />
              <button type="submit" style={{ position: 'absolute', right: 5, top: '50%', transform: 'translateY(-50%)', background: D.accent, border: 'none', borderRadius: 7, padding: '5px 11px', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#FFFAF0', transition: 'background 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)}
                onMouseLeave={e => (e.currentTarget.style.background = D.accent)}
              >Search</button>
            </div>
          </form>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Cart */}
            <Link to="/shop/cart" style={{
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px',
              background: summary.itemCount > 0 ? D.accent : D.surface,
              border: `1.5px solid ${summary.itemCount > 0 ? D.accent : D.border}`,
              borderRadius: 9, transition: 'all 0.15s',
            }}>
              <ShoppingCart size={17} style={{ color: summary.itemCount > 0 ? '#FFFAF0' : D.text }} />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: summary.itemCount > 0 ? '#FFFAF0' : D.text }} className="hidden-mobile">Cart</span>
              {summary.itemCount > 0 && (
                <span style={{ background: '#fff', color: D.accent, borderRadius: 10, fontSize: 10, fontWeight: 800, padding: '1px 6px', fontFamily: "'Poppins', sans-serif" }}>{summary.itemCount}</span>
              )}
            </Link>

            {/* User */}
            <div style={{ position: 'relative' }}>
              {isLoggedIn ? (
                <button onClick={() => setShowUserMenu(p => !p)}
                  style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 12px', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 9, cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 13, transition: 'border-color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = D.accent)}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = D.border)}
                >
                  <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 700 }}>
                    {customer?.name[0].toUpperCase()}
                  </div>
                  <span className="hidden-mobile" style={{ fontWeight: 500, color: D.text }}>{customer?.name.split(' ')[0]}</span>
                  <ChevronDown size={12} style={{ color: D.textMuted }} />
                </button>
              ) : (
                <button onClick={() => navigate('/shop/login')}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: D.accent, border: 'none', borderRadius: 9, cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: '#FFFAF0', transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)}
                  onMouseLeave={e => (e.currentTarget.style.background = D.accent)}
                >
                  <User size={15} /> <span className="hidden-mobile">Login</span>
                </button>
              )}

              {showUserMenu && isLoggedIn && (
                <div style={{ position: 'absolute', right: 0, top: '110%', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 10, boxShadow: '0 12px 32px rgba(0,0,0,0.5)', zIndex: 200, minWidth: 185, overflow: 'hidden' }}>
                  <div style={{ padding: '12px 14px', borderBottom: `1px solid ${D.border}` }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text }}>{customer?.name}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.textMuted }}>{customer?.email}</div>
                  </div>
                  {[
                    { icon: <Package size={14} />, label: 'My Orders', path: '/shop/my-orders' },
                    { icon: <User size={14} />, label: 'My Profile', path: '/shop/profile' },
                  ].map(item => (
                    <button key={item.path} onClick={() => { navigate(item.path); setShowUserMenu(false); }}
                      style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '10px 14px', background: 'none', border: 'none', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.text, cursor: 'pointer', textAlign: 'left', transition: 'background 0.12s, color 0.12s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = D.hover; e.currentTarget.style.color = D.accent; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = D.text; }}
                    >{item.icon} {item.label}</button>
                  ))}
                  <button onClick={handleLogout}
                    style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '10px 14px', background: 'none', border: 'none', borderTop: `1px solid ${D.border}`, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#f87171', cursor: 'pointer', textAlign: 'left', transition: 'background 0.12s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(220,38,38,0.1)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile toggle */}
            <button onClick={() => setMobileOpen(p => !p)} className="mobile-only" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, background: D.surface, border: `1px solid ${D.border}`, borderRadius: 8, cursor: 'pointer', color: D.text }}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="mobile-only" style={{ padding: '8px 16px 12px', borderTop: `1px solid ${D.border}` }}>
          <form onSubmit={handleSearch}>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: D.textMuted }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
                style={{ width: '100%', padding: '8px 12px 8px 30px', border: `1px solid ${D.border}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: D.surface, color: D.text, outline: 'none', boxSizing: 'border-box' }} />
            </div>
          </form>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{ background: D.surface, borderTop: `1px solid ${D.border}`, padding: '12px 16px' }} className="mobile-only">
            {[
              { label: '🏠 Home', path: '/shop' },
              { label: '🛒 All Products', path: '/shop/products' },
              { label: '📦 My Orders', path: '/shop/my-orders' },
              { label: '👤 Profile', path: '/shop/profile' },
            ].map(item => (
              <button key={item.path} onClick={() => { navigate(item.path); setMobileOpen(false); }}
                style={{ display: 'block', width: '100%', textAlign: 'left', padding: '11px 4px', background: 'none', border: 'none', borderBottom: `1px solid ${D.border}`, fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.text, cursor: 'pointer' }}>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
};

export default ShopNavbar;
