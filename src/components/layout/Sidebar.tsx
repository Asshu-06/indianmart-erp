import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingCart, Package, Store, Boxes,
  Users, Truck, FileSearch, BrainCircuit,
  Wallet, BarChart3, Settings, Bell, ChevronLeft, ChevronRight,
  ShoppingBag, Globe, ExternalLink, TrendingUp,
} from 'lucide-react';
import Logo from './Logo';

// ── Token constants (mirror CSS vars for inline styles) ────
const S = {
  bg:         '#0F2022',  // --im-sidebar
  active:     '#1D3538',  // --im-sidebar-active
  border:     '#233A3D',  // --im-sidebar-border
  text:       '#A8BFBF',  // muted teal-grey for inactive items
  textActive: '#F1C66A',  // warm golden for active label
  accent:     '#E5A02B',  // saffron – badge, active indicator
  hover:      '#1A3033',  // hover row
  divider:    '#233A3D',  // section divider
  footerBg:   '#0A1A1C',  // footer strip, slightly darker
};

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: 'Dashboard',     path: '/dashboard',  icon: <LayoutDashboard size={18} /> },
  { label: 'Retail & Sales',path: '/retail',     icon: <ShoppingCart size={18} /> },
  { label: 'Online Orders', path: '/orders',     icon: <Globe size={18} /> },
  { label: 'Store Billing', path: '/pos',        icon: <Store size={18} /> },
  { label: 'Products',      path: '/products',   icon: <Package size={18} /> },
  { label: 'Inventory',     path: '/inventory',  icon: <Boxes size={18} /> },
  { label: 'Purchases',     path: '/purchases',  icon: <ShoppingBag size={18} /> },
  { label: 'Suppliers',     path: '/suppliers',  icon: <Truck size={18} /> },
  { label: 'Customers',     path: '/customers',  icon: <Users size={18} /> },
  { label: 'Document OCR',  path: '/ocr',        icon: <FileSearch size={18} /> },
  { label: 'AI Advisor',    path: '/ai-advisor', icon: <BrainCircuit size={18} /> },
  { label: 'Finance',       path: '/finance',    icon: <Wallet size={18} /> },
  { label: 'Reports',       path: '/reports',    icon: <BarChart3 size={18} /> },
  { label: 'Notifications', path: '/notifications', icon: <Bell size={18} />, badge: 4 },
  { label: 'Settings',      path: '/settings',   icon: <Settings size={18} /> },
];

const storeNavItems: NavItem[] = [
  { label: 'Store Orders',  path: '/admin/online-orders', icon: <ShoppingCart size={18} /> },
  { label: 'Online Sales',  path: '/admin/online-sales',  icon: <TrendingUp size={18} /> },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, mobileOpen, onMobileClose }) => {
  const location = useLocation();

  const NavRow = ({ item }: { item: NavItem }) => {
    const isActive =
      location.pathname === item.path ||
      (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

    return (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={onMobileClose}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: collapsed ? '10px 0' : '9px 12px',
          justifyContent: collapsed ? 'center' : 'flex-start',
          borderRadius: 7,
          textDecoration: 'none',
          position: 'relative',
          transition: 'background 0.15s, color 0.15s',
          background: isActive ? S.active : 'transparent',
          color: isActive ? S.textActive : S.text,
          borderLeft: isActive ? `3px solid ${S.accent}` : '3px solid transparent',
          fontFamily: "'Poppins', sans-serif",
          fontSize: 13.5,
          fontWeight: isActive ? 600 : 400,
          whiteSpace: 'nowrap',
          marginBottom: 1,
        }}
        onMouseEnter={e => {
          if (!isActive) {
            (e.currentTarget as HTMLElement).style.background = S.hover;
            (e.currentTarget as HTMLElement).style.color = '#D4E8E8';
          }
        }}
        onMouseLeave={e => {
          if (!isActive) {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
            (e.currentTarget as HTMLElement).style.color = S.text;
          }
        }}
      >
        <span style={{ flexShrink: 0, display: 'flex', color: isActive ? S.textActive : S.text }}>
          {item.icon}
        </span>
        {!collapsed && <span style={{ flex: 1 }}>{item.label}</span>}
        {!collapsed && item.badge && item.badge > 0 && (
          <span style={{
            background: S.accent, color: '#fff',
            borderRadius: 10, fontSize: 10, fontWeight: 700,
            padding: '1px 6px', minWidth: 18, textAlign: 'center',
          }}>
            {item.badge}
          </span>
        )}
        {collapsed && item.badge && item.badge > 0 && (
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 7, height: 7, borderRadius: '50%',
            background: S.accent,
          }} />
        )}
      </NavLink>
    );
  };

  const SidebarContent = () => (
    <div style={{
      width: collapsed ? 72 : 260,
      minWidth: collapsed ? 72 : 260,
      height: '100vh',
      background: S.bg,
      borderRight: `1px solid ${S.border}`,
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.25s ease',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 40,
    }}>
      {/* ── Logo strip ── */}
      <div style={{
        padding: collapsed ? '18px 16px' : '18px 20px',
        borderBottom: `1px solid ${S.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        minHeight: 70,
        background: S.bg,
      }}>
        <Logo collapsed={collapsed} size="md" darkMode />

        <button
          onClick={onToggle}
          className="hidden lg:flex"
          style={{
            width: 26, height: 26, borderRadius: '50%',
            border: `1px solid ${S.border}`,
            background: S.active,
            cursor: 'pointer',
            alignItems: 'center', justifyContent: 'center',
            color: S.text,
            transition: 'background 0.2s',
            flexShrink: 0,
          }}
          onMouseEnter={e => (e.currentTarget.style.background = S.hover)}
          onMouseLeave={e => (e.currentTarget.style.background = S.active)}
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>
      </div>

      {/* ── Nav ── */}
      <nav style={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        padding: '10px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        scrollbarWidth: 'thin',
        scrollbarColor: `${S.border} transparent`,
      }}>
        {navItems.map(item => <NavRow key={item.path} item={item} />)}

        {/* Online Store section */}
        {!collapsed && (
          <div style={{ margin: '12px 0 6px', padding: '0 8px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ flex: 1, height: 1, background: S.border }} />
            <span style={{
              fontFamily: "'Poppins', sans-serif", fontSize: 9.5, fontWeight: 700,
              color: '#5A7A7D', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap',
            }}>
              Online Store
            </span>
            <div style={{ flex: 1, height: 1, background: S.border }} />
          </div>
        )}
        {collapsed && <div style={{ height: 1, background: S.border, margin: '8px 4px' }} />}

        {storeNavItems.map(item => <NavRow key={item.path} item={item} />)}

        {!collapsed && (
          <a
            href="/shop"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 12px', borderRadius: 7,
              textDecoration: 'none',
              color: S.text,
              fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: 400,
              transition: 'background 0.15s, color 0.15s',
              borderLeft: '3px solid transparent',
              marginBottom: 1,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = S.hover;
              (e.currentTarget as HTMLElement).style.color = '#D4E8E8';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'transparent';
              (e.currentTarget as HTMLElement).style.color = S.text;
            }}
          >
            <ExternalLink size={18} style={{ flexShrink: 0, color: S.text }} />
            <span style={{ flex: 1 }}>Open Customer Store</span>
          </a>
        )}
      </nav>

      {/* ── Footer user strip ── */}
      {!collapsed && (
        <div style={{
          padding: '14px 16px',
          borderTop: `1px solid ${S.border}`,
          background: S.footerBg,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, #E5A02B, #C98219)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 700, fontSize: 14,
              fontFamily: "'Poppins', sans-serif", flexShrink: 0,
            }}>
              A
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#D4E8E8', fontFamily: "'Poppins', sans-serif", whiteSpace: 'nowrap' }}>
                Admin User
              </div>
              <div style={{ fontSize: 11, color: S.text, fontFamily: "'Poppins', sans-serif", whiteSpace: 'nowrap' }}>
                admin@indianmart.in
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="hidden lg:flex" style={{ position: 'fixed', top: 0, left: 0, zIndex: 40, height: '100vh' }}>
        <SidebarContent />
      </div>

      {mobileOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex' }}>
          <div style={{ flex: 1, background: 'rgba(0,0,0,0.6)' }} onClick={onMobileClose} />
          <div style={{ position: 'absolute', left: 0, top: 0, height: '100vh' }}>
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
