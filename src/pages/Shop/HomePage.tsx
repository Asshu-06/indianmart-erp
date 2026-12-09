import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Star, Zap, Shield, Truck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { products, PROMO_BANNERS, CATEGORY_BANNERS, PRODUCT_EMOJI } from '../../data/shopData';
import { formatCurrency } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

// Dark store tokens
const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219' };

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { addItem, getQty, isInCart } = useCart();
  const [bannerIdx, setBannerIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true);
      setTimeout(() => { setBannerIdx(i => (i + 1) % PROMO_BANNERS.length); setAnimating(false); }, 300);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const changeBanner = (dir: 1 | -1) => { setAnimating(true); setTimeout(() => { setBannerIdx(i => (i + dir + PROMO_BANNERS.length) % PROMO_BANNERS.length); setAnimating(false); }, 200); };
  const banner = PROMO_BANNERS[bannerIdx];

  const featuredProducts = products.filter(p => p.quantity > 0).slice(0, 8);
  const bestSellers = [...products].filter(p => p.quantity > 0).sort((a, b) => b.sellingPrice - a.sellingPrice).slice(0, 4);
  const specialOffers = products.filter(p => p.quantity > 0 && (p.sellingPrice - p.purchasePrice) / p.purchasePrice > 0.3).slice(0, 4);

  const addToCart = (p: typeof products[0]) => {
    if (p.quantity === 0) return;
    addItem(p);
    showToast.success(`${p.name} added to cart!`);
  };

  const ProductCard = ({ p }: { p: typeof products[0] }) => (
    <div
      style={{ background: D.surface, border: `1.5px solid ${isInCart(p.id) ? D.accent : D.border}`, borderRadius: 14, overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column', transition: 'all 0.2s' }}
      onClick={() => navigate(`/shop/product/${p.id}`)}
      onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.accent; d.style.boxShadow = '0 6px 24px rgba(0,0,0,0.3)'; d.style.transform = 'translateY(-3px)'; }}
      onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = isInCart(p.id) ? D.accent : D.border; d.style.boxShadow = 'none'; d.style.transform = 'translateY(0)'; }}
    >
      <div style={{ height: 120, background: 'linear-gradient(135deg, #1A3033 0%, #233A3D 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, position: 'relative' }}>
        {PRODUCT_EMOJI[p.categoryId] || '📦'}
        {isInCart(p.id) && (
          <div style={{ position: 'absolute', top: 8, right: 8, background: D.accent, color: '#fff', borderRadius: 10, fontSize: 10, fontWeight: 700, padding: '2px 7px', fontFamily: "'Poppins', sans-serif" }}>In Cart ✓</div>
        )}
      </div>
      <div style={{ padding: '12px 14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.accent, fontWeight: 600, marginBottom: 3 }}>{p.brand}</div>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 600, color: D.text, lineHeight: 1.3, marginBottom: 4, flex: 1 }}>{p.name}</div>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: p.quantity > 0 ? '#4ade80' : '#f87171', marginBottom: 10 }}>
          {p.quantity > 10 ? '✓ In Stock' : p.quantity > 0 ? `Only ${p.quantity} ${p.unit} left` : 'Out of Stock'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 800, color: D.text }}>{formatCurrency(p.sellingPrice)}</div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: D.muted }}>per {p.unit}</div>
          </div>
          <button onClick={e => { e.stopPropagation(); addToCart(p); }} disabled={p.quantity === 0}
            style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 12px', background: p.quantity === 0 ? D.border : isInCart(p.id) ? '#1a5a4a' : D.accent, border: 'none', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#FFFAF0', cursor: p.quantity === 0 ? 'not-allowed' : 'pointer', transition: 'background 0.15s', flexShrink: 0 }}
            onMouseEnter={e => { if (p.quantity > 0 && !isInCart(p.id)) e.currentTarget.style.background = D.accentDeep; }}
            onMouseLeave={e => { if (p.quantity > 0 && !isInCart(p.id)) e.currentTarget.style.background = D.accent; }}
          >
            <ShoppingCart size={13} />
            {p.quantity === 0 ? 'Out' : isInCart(p.id) ? `${getQty(p.id)} in cart` : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: D.page }}>
      {/* Hero Banner */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 20px 0' }}>
        <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', background: banner.bg, minHeight: 240, display: 'flex', alignItems: 'center', transition: 'opacity 0.3s', opacity: animating ? 0 : 1 }}>
          <div style={{ flex: 1, padding: '40px 48px', zIndex: 1 }}>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: banner.accentColor, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>🎉 Special Offer</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: banner.textColor, marginBottom: 10, lineHeight: 1.2 }}>{banner.title}</h1>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 'clamp(13px, 2vw, 15px)', color: banner.textColor, opacity: 0.85, marginBottom: 24, maxWidth: 380 }}>{banner.subtitle}</p>
            <button onClick={() => navigate(`/shop/products?category=${banner.categoryId}`)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 24px', background: banner.accentColor, color: banner.bg.includes('513B28') ? '#302A24' : '#FFFAF0', border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', transition: 'opacity 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >{banner.cta} <ArrowRight size={16} /></button>
          </div>
          <div style={{ fontSize: 'clamp(80px, 12vw, 140px)', padding: '0 48px', opacity: 0.35, flexShrink: 0 }}>{banner.emoji}</div>
          {[{ dir: -1 as const, side: 'left' }, { dir: 1 as const, side: 'right' }].map(({ dir, side }) => (
            <button key={side} onClick={() => changeBanner(dir)} style={{ position: 'absolute', [side]: 14, top: '50%', transform: 'translateY(-50%)', width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              {dir === -1 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          ))}
          <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 7 }}>
            {PROMO_BANNERS.map((_, i) => <div key={i} onClick={() => setBannerIdx(i)} style={{ width: i === bannerIdx ? 20 : 7, height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.8)', cursor: 'pointer', transition: 'width 0.3s', opacity: i === bannerIdx ? 1 : 0.5 }} />)}
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div style={{ maxWidth: 1280, margin: '20px auto', padding: '0 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          {[{ icon: <Truck size={20} />, title: 'Free Delivery', sub: 'On orders above ₹500' }, { icon: <Shield size={20} />, title: 'Fresh & Quality', sub: '100% genuine products' }, { icon: <Zap size={20} />, title: 'Fast Dispatch', sub: 'Same day processing' }, { icon: <Star size={20} />, title: 'Premium Brands', sub: 'India Gate, Amul & more' }].map((b, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(229,160,43,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.accent, flexShrink: 0 }}>{b.icon}</div>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text }}>{b.title}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, margin: 0 }}>Shop by Category</h2>
          <button onClick={() => navigate('/shop/products')} style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.accent, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 10 }}>
          {CATEGORY_BANNERS.map(cat => (
            <button key={cat.id} onClick={() => navigate(`/shop/products?category=${cat.id}`)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '16px 8px', background: D.surface, border: `1.5px solid ${D.border}`, borderRadius: 14, cursor: 'pointer', transition: 'all 0.15s' }}
              onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.borderColor = D.accent; b.style.background = D.hover; b.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)'; }}
              onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.borderColor = D.border; b.style.background = D.surface; b.style.boxShadow = 'none'; }}
            >
              <span style={{ fontSize: 28 }}>{cat.emoji}</span>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 600, color: D.body, textAlign: 'center', lineHeight: 1.3 }}>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '36px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, margin: 0 }}>Featured Products</h2>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, margin: '4px 0 0' }}>Handpicked fresh arrivals</p>
          </div>
          <button onClick={() => navigate('/shop/products')} style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.accent, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
          {featuredProducts.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>

      {/* Bestsellers strip */}
      <div style={{ background: '#0A1A1C', margin: '48px 0 0', borderTop: `1px solid ${D.border}`, borderBottom: `1px solid ${D.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 20px' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, margin: '0 0 20px' }}>🏆 Bestsellers</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {bestSellers.map((p, i) => (
              <div key={p.id} onClick={() => navigate(`/shop/product/${p.id}`)}
                style={{ display: 'flex', gap: 12, padding: '14px', background: D.surface, borderRadius: 12, border: `1px solid ${D.border}`, cursor: 'pointer', transition: 'all 0.15s', alignItems: 'center' }}
                onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.accent; d.style.background = D.hover; }}
                onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.border; d.style.background = D.surface; }}
              >
                <div style={{ width: 50, height: 50, borderRadius: 10, background: 'rgba(229,160,43,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                  {PRODUCT_EMOJI[p.categoryId] || '📦'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
                    <span style={{ background: D.accent, color: '#fff', fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 4, fontFamily: "'Poppins', sans-serif" }}>#{i + 1}</span>
                  </div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text, lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 800, color: '#F1C66A', marginTop: 3 }}>{formatCurrency(p.sellingPrice)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Special Offers */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '36px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, margin: 0 }}>⚡ Great Value</h2>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, margin: '4px 0 0' }}>Products with the best margins</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
          {specialOffers.map(p => (
            <div key={p.id} style={{ background: D.surface, border: `1.5px solid ${D.border}`, borderRadius: 14, overflow: 'hidden', display: 'flex', cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={() => navigate(`/shop/product/${p.id}`)}
              onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.accent; d.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)'; }}
              onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.border; d.style.boxShadow = 'none'; }}
            >
              <div style={{ width: 80, background: 'linear-gradient(135deg, #1A3033, #233A3D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0 }}>
                {PRODUCT_EMOJI[p.categoryId] || '📦'}
              </div>
              <div style={{ padding: '12px 14px', flex: 1 }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.accent, fontWeight: 600, marginBottom: 2 }}>{p.brand}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text, lineHeight: 1.3, marginBottom: 8 }}>{p.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 800, color: D.text }}>{formatCurrency(p.sellingPrice)}</span>
                  <span style={{ background: 'rgba(120,132,90,0.2)', color: '#9aaa70', borderRadius: 5, fontSize: 10, fontWeight: 700, padding: '2px 6px', fontFamily: "'Poppins', sans-serif" }}>
                    {Math.round((p.sellingPrice - p.purchasePrice) / p.purchasePrice * 100)}% margin
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div style={{ background: D.surface, borderTop: `1px solid ${D.border}`, padding: '48px 20px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: D.text, marginBottom: 10 }}>Ready to stock your kitchen?</h2>
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.muted, marginBottom: 28 }}>Fresh produce, premium staples, daily essentials — all from IndianMart.</p>
        <button onClick={() => navigate('/shop/products')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 32px', background: D.accent, border: 'none', borderRadius: 12, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#FFFAF0', cursor: 'pointer', boxShadow: '0 4px 20px rgba(229,160,43,0.4)', transition: 'background 0.15s' }}
          onMouseEnter={e => (e.currentTarget.style.background = D.accentDeep)}
          onMouseLeave={e => (e.currentTarget.style.background = D.accent)}
        >
          <ShoppingCart size={18} /> Shop Now
        </button>
      </div>
    </div>
  );
};

export default HomePage;
