import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Package, Shield, Truck, ChevronRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { products, PRODUCT_EMOJI } from '../../data/shopData';
import { formatCurrency, formatDate, daysUntilExpiry } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219' };

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, getQty, isInCart } = useCart();
  const [qty, setQty] = useState(1);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div style={{ background: D.page, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '40px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>😕</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: D.text, marginBottom: 10 }}>Product Not Found</h2>
        <button onClick={() => navigate('/shop/products')} style={{ padding: '10px 24px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#FFFAF0', cursor: 'pointer' }}>
          Back to Products
        </button>
      </div>
    );
  }

  const related = products.filter(p => p.categoryId === product.categoryId && p.id !== product.id && p.quantity > 0).slice(0, 4);
  const inCart = isInCart(product.id);
  const cartQty = getQty(product.id);
  const daysLeft = product.expiryDate ? daysUntilExpiry(product.expiryDate) : null;
  const margin = Math.round((product.sellingPrice - product.purchasePrice) / product.purchasePrice * 100);

  const handleAddToCart = () => { for (let i = 0; i < qty; i++) addItem(product); showToast.success(`${qty} × ${product.name} added to cart!`); };
  const handleBuyNow = () => { handleAddToCart(); navigate('/shop/cart'); };

  const InfoBadge = ({ text, color, bg }: { text: string; color: string; bg: string }) => (
    <span style={{ background: bg, border: `1px solid ${color}30`, borderRadius: 6, padding: '3px 10px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color, fontWeight: 600 }}>{text}</span>
  );

  return (
    <div style={{ background: D.page, minHeight: '100vh' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 20px' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted, flexWrap: 'wrap' }}>
          <Link to="/shop" style={{ color: D.muted, textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = D.accent)} onMouseLeave={e => (e.currentTarget.style.color = D.muted)}>Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop/products" style={{ color: D.muted, textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = D.accent)} onMouseLeave={e => (e.currentTarget.style.color = D.muted)}>Products</Link>
          <ChevronRight size={12} />
          <Link to={`/shop/products?category=${product.categoryId}`} style={{ color: D.muted, textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = D.accent)} onMouseLeave={e => (e.currentTarget.style.color = D.muted)}>{product.category}</Link>
          <ChevronRight size={12} />
          <span style={{ color: D.body, fontWeight: 500 }}>{product.name}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: 36, alignItems: 'start', marginBottom: 48 }}>
          {/* Image */}
          <div>
            <div style={{ background: 'linear-gradient(135deg, #1A3033 0%, #233A3D 100%)', borderRadius: 20, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120, border: `1px solid ${D.border}`, marginBottom: 12 }}>
              {PRODUCT_EMOJI[product.categoryId] || '📦'}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ flex: 1, height: 72, background: 'linear-gradient(135deg, #1A3033, #233A3D)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, border: `1.5px solid ${D.border}`, cursor: 'pointer' }}>
                  {PRODUCT_EMOJI[product.categoryId] || '📦'}
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
              <InfoBadge text={product.category} color={D.accent} bg="rgba(229,160,43,0.1)" />
              <InfoBadge text={product.quantity > 0 ? '✓ In Stock' : 'Out of Stock'} color={product.quantity > 0 ? '#4ade80' : '#f87171'} bg={product.quantity > 0 ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)'} />
              {daysLeft !== null && daysLeft <= 60 && daysLeft > 0 && <InfoBadge text={`⏰ ${daysLeft} days to expiry`} color="#fbbf24" bg="rgba(251,191,36,0.1)" />}
            </div>

            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.accent, fontWeight: 600, marginBottom: 6 }}>{product.brand}</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: D.text, margin: '0 0 12px', lineHeight: 1.2 }}>{product.name}</h1>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.body, lineHeight: 1.6, marginBottom: 20 }}>{product.description}</p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 32, fontWeight: 800, color: D.text }}>{formatCurrency(product.sellingPrice)}</span>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.muted }}>per {product.unit}</span>
              <span style={{ background: 'rgba(154,170,112,0.15)', borderRadius: 6, padding: '4px 10px', fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#9aaa70', fontWeight: 600 }}>{margin}% margin</span>
            </div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted, marginBottom: 24 }}>Incl. {product.gstPercent}% GST · GST: {formatCurrency(product.sellingPrice * product.gstPercent / 100)}</div>

            {/* Qty */}
            {product.quantity > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.body }}>Quantity:</span>
                <div style={{ display: 'flex', alignItems: 'center', border: `1.5px solid ${D.border}`, borderRadius: 10, overflow: 'hidden' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 38, height: 38, background: D.surface, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.text, transition: 'background 0.12s' }} onMouseEnter={e => (e.currentTarget.style.background = D.hover)} onMouseLeave={e => (e.currentTarget.style.background = D.surface)}><Minus size={14} /></button>
                  <div style={{ width: 48, textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: D.text }}>{qty}</div>
                  <button onClick={() => setQty(q => Math.min(product.quantity, q + 1))} style={{ width: 38, height: 38, background: D.surface, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.text, transition: 'background 0.12s' }} onMouseEnter={e => (e.currentTarget.style.background = D.hover)} onMouseLeave={e => (e.currentTarget.style.background = D.surface)}><Plus size={14} /></button>
                </div>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted }}>{product.quantity} {product.unit} available</span>
              </div>
            )}

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
              <button onClick={handleAddToCart} disabled={product.quantity === 0}
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px 20px', background: product.quantity === 0 ? D.border : inCart ? '#1a5a4a' : D.accent, border: 'none', borderRadius: 12, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#FFFAF0', cursor: product.quantity === 0 ? 'not-allowed' : 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => { if (product.quantity > 0) e.currentTarget.style.background = inCart ? '#16503e' : D.accentDeep; }}
                onMouseLeave={e => { if (product.quantity > 0) e.currentTarget.style.background = inCart ? '#1a5a4a' : D.accent; }}
              >
                <ShoppingCart size={18} />
                {product.quantity === 0 ? 'Out of Stock' : inCart ? `✓ In Cart (${cartQty})` : 'Add to Cart'}
              </button>
              <button onClick={handleBuyNow} disabled={product.quantity === 0}
                style={{ flex: 1, padding: '14px 20px', background: D.surface, border: `1.5px solid ${D.border}`, borderRadius: 12, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: D.text, cursor: product.quantity === 0 ? 'not-allowed' : 'pointer', transition: 'all 0.15s' }}
                onMouseEnter={e => { if (product.quantity > 0) { e.currentTarget.style.borderColor = D.accent; e.currentTarget.style.background = D.hover; } }}
                onMouseLeave={e => { if (product.quantity > 0) { e.currentTarget.style.borderColor = D.border; e.currentTarget.style.background = D.surface; } }}
              >
                Buy Now →
              </button>
            </div>

            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {[{ icon: <Truck size={14} />, text: 'Free delivery above ₹500' }, { icon: <Shield size={14} />, text: '100% genuine product' }, { icon: <Package size={14} />, text: 'Secure packaging' }].map((t, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted }}>
                  <span style={{ color: D.accent }}>{t.icon}</span>{t.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, padding: '24px', marginBottom: 36 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: D.text, marginBottom: 20 }}>Product Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { label: 'SKU', value: product.sku },
              { label: 'Brand', value: product.brand },
              { label: 'Category', value: product.category },
              { label: 'Unit', value: product.unit },
              { label: 'GST Rate', value: `${product.gstPercent}%` },
              { label: 'Batch Number', value: product.batchNumber || '—' },
              { label: 'Manufacturing Date', value: product.manufacturingDate ? formatDate(product.manufacturingDate) : '—' },
              { label: 'Expiry Date', value: product.expiryDate ? formatDate(product.expiryDate) : '—' },
            ].map(r => (
              <div key={r.label} style={{ background: D.hover, borderRadius: 8, padding: '10px 14px', border: `1px solid ${D.border}` }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted, marginBottom: 2 }}>{r.label}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text }}>{r.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: D.text, marginBottom: 20 }}>More in {product.category}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
              {related.map(p => (
                <div key={p.id} style={{ background: D.surface, border: `1.5px solid ${D.border}`, borderRadius: 14, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.2s' }}
                  onClick={() => navigate(`/shop/product/${p.id}`)}
                  onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.accent; d.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)'; }}
                  onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.border; d.style.boxShadow = 'none'; }}
                >
                  <div style={{ height: 90, background: 'linear-gradient(135deg, #1A3033, #233A3D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>{PRODUCT_EMOJI[p.categoryId] || '📦'}</div>
                  <div style={{ padding: '12px 13px' }}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.accent, fontWeight: 600, marginBottom: 2 }}>{p.brand}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text, marginBottom: 6 }}>{p.name}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 800, color: D.text }}>{formatCurrency(p.sellingPrice)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
