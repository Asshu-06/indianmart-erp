import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Filter, ShoppingCart, Grid3X3, List, X } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { products, categories, PRODUCT_EMOJI } from '../../data/shopData';
import { formatCurrency } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219' };

type SortKey = 'popular' | 'price_asc' | 'price_desc' | 'name_asc';

const inp = (extra?: React.CSSProperties): React.CSSProperties => ({ width: '100%', padding: '8px 11px', border: `1px solid ${D.border}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.text, background: D.surface, outline: 'none', boxSizing: 'border-box', ...extra });

const ProductCataloguePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem, getQty, isInCart } = useCart();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState<SortKey>('popular');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [_sf, _ssf] = useState(false);

  const searchQuery = searchParams.get('search') || '';
  const activeCat = searchParams.get('category') || 'all';

  const setCategory = (id: string) => { const p = new URLSearchParams(searchParams); if (id === 'all') p.delete('category'); else p.set('category', id); setSearchParams(p); };
  const setSearch = (val: string) => { const p = new URLSearchParams(searchParams); if (val) p.set('search', val); else p.delete('search'); setSearchParams(p); };
  const clearFilters = () => { setPriceMin(''); setPriceMax(''); setInStockOnly(false); setSearch(''); setCategory('all'); };

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      const ms = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const mc = activeCat === 'all' || p.categoryId === activeCat;
      const mk = !inStockOnly || p.quantity > 0;
      const mn = !priceMin || p.sellingPrice >= parseFloat(priceMin);
      const mx = !priceMax || p.sellingPrice <= parseFloat(priceMax);
      return ms && mc && mk && mn && mx;
    });
    switch (sort) {
      case 'price_asc':  list = [...list].sort((a, b) => a.sellingPrice - b.sellingPrice); break;
      case 'price_desc': list = [...list].sort((a, b) => b.sellingPrice - a.sellingPrice); break;
      case 'name_asc':   list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return list;
  }, [searchQuery, activeCat, sort, inStockOnly, priceMin, priceMax]);

  const addToCart = (p: typeof products[0], e: React.MouseEvent) => { e.stopPropagation(); if (p.quantity === 0) return; addItem(p); showToast.success(`${p.name} added to cart!`); };
  const hasFilters = searchQuery || activeCat !== 'all' || inStockOnly || priceMin || priceMax;

  const FilterBtn = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
    <button onClick={onClick} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', marginBottom: 3, borderRadius: 7, border: 'none', background: active ? 'rgba(229,160,43,0.15)' : 'transparent', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: active ? D.accent : D.body, fontWeight: active ? 600 : 400, cursor: 'pointer', transition: 'all 0.12s' }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.background = D.hover; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
    >{label}</button>
  );

  return (
    <div style={{ background: D.page, minHeight: '100vh' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 20px' }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: D.text, margin: 0 }}>
            {activeCat !== 'all' ? categories.find(c => c.id === activeCat)?.name : searchQuery ? `Results for "${searchQuery}"` : 'All Products'}
          </h1>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted, margin: '5px 0 0' }}>{filtered.length} products found</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24, alignItems: 'start' }}>
          {/* Sidebar */}
          <div style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 14, padding: '18px', position: 'sticky', top: 80 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: D.text, margin: 0, display: 'flex', alignItems: 'center', gap: 7 }}>
                <Filter size={15} style={{ color: D.accent }} /> Filters
              </h3>
              {hasFilters && <button onClick={clearFilters} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#f87171', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Clear All</button>}
            </div>

            {/* Search */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: D.muted, marginBottom: 7 }}>Search</div>
              <div style={{ position: 'relative' }}>
                <Search size={13} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
                <input value={searchQuery} onChange={e => setSearch(e.target.value)} placeholder="Search…" style={{ ...inp({ paddingLeft: 28 }) }}
                  onFocus={e => { e.currentTarget.style.borderColor = D.accent; }}
                  onBlur={e => { e.currentTarget.style.borderColor = D.border; }}
                />
                {searchQuery && <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 7, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: D.muted, display: 'flex' }}><X size={12} /></button>}
              </div>
            </div>

            {/* Categories */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: D.muted, marginBottom: 7 }}>Category</div>
              <FilterBtn label="All Categories" active={activeCat === 'all'} onClick={() => setCategory('all')} />
              {categories.map(c => <FilterBtn key={c.id} label={c.name} active={activeCat === c.id} onClick={() => setCategory(c.id)} />)}
            </div>

            {/* Price Range */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: D.muted, marginBottom: 7 }}>Price Range (₹)</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input type="number" value={priceMin} onChange={e => setPriceMin(e.target.value)} placeholder="Min" style={{ ...inp({ flex: '1' as any }) }} />
                <input type="number" value={priceMax} onChange={e => setPriceMax(e.target.value)} placeholder="Max" style={{ ...inp({ flex: '1' as any }) }} />
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} style={{ width: 15, height: 15, accentColor: D.accent }} />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.body }}>In Stock Only</span>
            </label>
          </div>

          {/* Products */}
          <div>
            {/* Toolbar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: D.muted }}>
                Showing <strong style={{ color: D.text }}>{filtered.length}</strong> products
              </span>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <select value={sort} onChange={e => setSort(e.target.value as SortKey)} style={{ padding: '7px 10px', border: `1px solid ${D.border}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: D.surface, outline: 'none', color: D.text }}>
                  <option value="popular">Most Popular</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="name_asc">Name: A to Z</option>
                </select>
                <div style={{ display: 'flex', border: `1px solid ${D.border}`, borderRadius: 8, overflow: 'hidden' }}>
                  <button onClick={() => setView('grid')} style={{ padding: '7px 10px', background: view === 'grid' ? 'rgba(229,160,43,0.15)' : D.surface, border: 'none', cursor: 'pointer', color: view === 'grid' ? D.accent : D.muted, display: 'flex' }}><Grid3X3 size={15} /></button>
                  <button onClick={() => setView('list')} style={{ padding: '7px 10px', background: view === 'list' ? 'rgba(229,160,43,0.15)' : D.surface, border: 'none', cursor: 'pointer', color: view === 'list' ? D.accent : D.muted, display: 'flex' }}><List size={15} /></button>
                </div>
              </div>
            </div>

            {/* Filter chips */}
            {hasFilters && (
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 14 }}>
                {searchQuery && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', background: 'rgba(229,160,43,0.15)', border: `1px solid ${D.accent}`, borderRadius: 20, fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: D.accent }}>
                  "{searchQuery}" <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSearch('')} />
                </span>}
                {activeCat !== 'all' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', background: 'rgba(229,160,43,0.15)', border: `1px solid ${D.accent}`, borderRadius: 20, fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: D.accent }}>
                  {categories.find(c => c.id === activeCat)?.name} <X size={11} style={{ cursor: 'pointer' }} onClick={() => setCategory('all')} />
                </span>}
              </div>
            )}

            {/* Grid */}
            {view === 'grid' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 16 }}>
                {filtered.map(p => (
                  <div key={p.id} style={{ background: D.surface, border: `1.5px solid ${isInCart(p.id) ? D.accent : D.border}`, borderRadius: 14, overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column', transition: 'all 0.2s' }}
                    onClick={() => navigate(`/shop/product/${p.id}`)}
                    onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.accent; d.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)'; d.style.transform = 'translateY(-3px)'; }}
                    onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = isInCart(p.id) ? D.accent : D.border; d.style.boxShadow = 'none'; d.style.transform = 'translateY(0)'; }}
                  >
                    <div style={{ height: 110, background: 'linear-gradient(135deg, #1A3033, #233A3D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, position: 'relative' }}>
                      {PRODUCT_EMOJI[p.categoryId] || '📦'}
                      {p.quantity === 0 && <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,32,34,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 700, color: '#f87171' }}>Out of Stock</div>}
                    </div>
                    <div style={{ padding: '12px 13px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: D.accent, fontWeight: 600, marginBottom: 3 }}>{p.brand}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: D.text, lineHeight: 1.3, marginBottom: 2, flex: 1 }}>{p.name}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: D.muted, marginBottom: 10 }}>{p.category}</div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 800, color: D.text }}>{formatCurrency(p.sellingPrice)}</div>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, color: D.muted }}>per {p.unit}</div>
                        </div>
                        <button onClick={e => addToCart(p, e)} disabled={p.quantity === 0}
                          style={{ width: 34, height: 34, borderRadius: 9, background: p.quantity === 0 ? D.border : isInCart(p.id) ? '#1a5a4a' : D.accent, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: p.quantity === 0 ? 'not-allowed' : 'pointer', transition: 'background 0.15s', flexShrink: 0 }}>
                          <ShoppingCart size={15} color="#FFFAF0" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* List */}
            {view === 'list' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {filtered.map(p => (
                  <div key={p.id} style={{ background: D.surface, border: `1.5px solid ${D.border}`, borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer', transition: 'all 0.15s' }}
                    onClick={() => navigate(`/shop/product/${p.id}`)}
                    onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.accent; d.style.background = D.hover; }}
                    onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.borderColor = D.border; d.style.background = D.surface; }}
                  >
                    <div style={{ width: 60, height: 60, borderRadius: 10, background: 'linear-gradient(135deg, #1A3033, #233A3D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, flexShrink: 0 }}>{PRODUCT_EMOJI[p.categoryId] || '📦'}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.accent, fontWeight: 600 }}>{p.brand} · {p.category}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: D.text, marginTop: 2 }}>{p.name}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: p.quantity === 0 ? '#f87171' : '#4ade80', marginTop: 3 }}>
                        {p.quantity === 0 ? 'Out of Stock' : p.quantity <= 10 ? `Only ${p.quantity} ${p.unit} left` : `In Stock`}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 17, fontWeight: 800, color: D.text }}>{formatCurrency(p.sellingPrice)}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: D.muted, marginBottom: 8 }}>per {p.unit}</div>
                      <button onClick={e => addToCart(p, e)} disabled={p.quantity === 0}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '7px 14px', background: p.quantity === 0 ? D.border : isInCart(p.id) ? '#1a5a4a' : D.accent, border: 'none', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#FFFAF0', cursor: p.quantity === 0 ? 'not-allowed' : 'pointer' }}>
                        <ShoppingCart size={13} />
                        {p.quantity === 0 ? 'Unavailable' : isInCart(p.id) ? `${getQty(p.id)} in cart` : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '64px 20px', background: D.surface, borderRadius: 14, border: `1px solid ${D.border}` }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: D.text, marginBottom: 8 }}>No products found</h3>
                <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: D.muted, marginBottom: 20 }}>Try different search terms or clear filters.</p>
                <button onClick={clearFilters} style={{ padding: '10px 24px', background: D.accent, border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#FFFAF0', cursor: 'pointer' }}>Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCataloguePage;
