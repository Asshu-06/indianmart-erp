import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Phone, Mail, MapPin } from 'lucide-react';

const D = {
  bg:      '#0A1A1C',
  border:  '#233A3D',
  text:    '#F5F0E8',
  muted:   '#8A9EA0',
  accent:  '#E5A02B',
};

const ShopFooter: React.FC = () => (
  <footer style={{ background: D.bg, borderTop: `1px solid ${D.border}`, marginTop: 0 }}>
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 20px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 36, marginBottom: 36 }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShoppingCart size={18} color="#FFFAF0" strokeWidth={2.2} />
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 800, color: D.text }}>
              Indian<span style={{ color: D.accent }}>Mart</span>
            </div>
          </div>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, lineHeight: 1.7, color: D.muted }}>
            Your neighbourhood grocery, delivered fresh to your door. Premium Indian staples and daily essentials.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: D.text, marginBottom: 16 }}>Quick Links</h4>
          {[{ label: 'Home', path: '/shop' }, { label: 'All Products', path: '/shop/products' }, { label: 'My Orders', path: '/shop/my-orders' }, { label: 'My Account', path: '/shop/profile' }].map(l => (
            <Link key={l.path} to={l.path} style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, textDecoration: 'none', marginBottom: 8, transition: 'color 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = D.accent)}
              onMouseLeave={e => (e.currentTarget.style.color = D.muted)}
            >{l.label}</Link>
          ))}
        </div>

        {/* Categories */}
        <div>
          <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: D.text, marginBottom: 16 }}>Shop by Category</h4>
          {['Rice & Grains', 'Pulses & Dals', 'Spices & Masala', 'Cooking Oil', 'Snacks & Namkeen'].map(c => (
            <Link key={c} to="/shop/products" style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, textDecoration: 'none', marginBottom: 8, transition: 'color 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = D.accent)}
              onMouseLeave={e => (e.currentTarget.style.color = D.muted)}
            >{c}</Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: D.text, marginBottom: 16 }}>Contact Us</h4>
          {[{ icon: <Phone size={13} />, text: '+91 98765 43210' }, { icon: <Mail size={13} />, text: 'orders@indianmart.in' }, { icon: <MapPin size={13} />, text: '123, Market Road, New Delhi' }].map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 10, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted }}>
              <span style={{ marginTop: 2, flexShrink: 0, color: D.accent }}>{c.icon}</span>{c.text}
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: `1px solid ${D.border}`, paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted }}>© 2024 IndianMart. All rights reserved. Smart Retail. Smarter Business.</p>
        <div style={{ display: 'flex', gap: 16 }}>
          {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(l => (
            <span key={l} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted, cursor: 'pointer', transition: 'color 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = D.accent)}
              onMouseLeave={e => (e.currentTarget.style.color = D.muted)}
            >{l}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default ShopFooter;
