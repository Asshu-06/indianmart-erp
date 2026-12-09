import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, ChevronDown, LogOut, User, Settings, Zap, X } from 'lucide-react';
import { notifications } from '../../data/mockData';
import { formatDateTime } from '../../utils/formatters';

// Admin workspace tokens
const W = {
  bg:        '#FFFFFF',   // Crisp White header
  workspace: '#F8F6F1',   // Warm Alabaster
  border:    '#E2DDD4',   // Sandstone Hairline
  text:      '#302A24',
  muted:     '#7A7069',
  accent:    '#E5A02B',
  accentDeep:'#C98219',
  inputBg:   '#F8F6F1',
};

interface TopNavProps {
  onMenuToggle: () => void;
  sidebarCollapsed?: boolean;
}

const TopNav: React.FC<TopNavProps> = ({ onMenuToggle }) => {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const getNotifIcon = (type: string) => ({ low_stock:'📦',expiry:'⏰',order:'🛒',payment:'💰',ai_insight:'🤖',purchase:'📋' }[type] || '🔔');
  const getPriorityColor = (p: string) => p === 'high' ? '#dc2626' : p === 'medium' ? W.accent : '#78845A';

  return (
    <header style={{
      height: 62,
      background: W.bg,
      borderBottom: `1px solid ${W.border}`,
      display: 'flex', alignItems: 'center',
      padding: '0 24px', gap: 12,
      position: 'sticky', top: 0, zIndex: 30,
      boxShadow: '0 1px 0 #E2DDD4',
    }}>
      {/* Mobile menu toggle */}
      <button onClick={onMenuToggle} className="lg:hidden" style={{
        width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 8, border: `1px solid ${W.border}`, background: W.workspace,
        cursor: 'pointer', color: W.text, flexShrink: 0,
      }}>
        <Menu size={18} />
      </button>

      {/* Date */}
      <div className="hidden md:block" style={{
        fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: W.muted,
        fontWeight: 400, whiteSpace: 'nowrap', flexShrink: 0,
      }}>
        {today}
      </div>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 460, margin: '0 auto', position: 'relative' }}>
        {searchOpen ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: W.muted }} />
              <input autoFocus value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products, orders, customers…"
                style={{ width: '100%', padding: '7px 12px 7px 32px', border: `1.5px solid ${W.accent}`, borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, outline: 'none', background: W.workspace, color: W.text }}
              />
            </div>
            <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
              style={{ color: W.muted, cursor: 'pointer', background: 'none', border: 'none', display: 'flex' }}>
              <X size={16} />
            </button>
          </div>
        ) : (
          <button onClick={() => setSearchOpen(true)} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '7px 14px', borderRadius: 8,
            border: `1px solid ${W.border}`, background: W.workspace, cursor: 'pointer', width: '100%',
            fontFamily: "'Poppins', sans-serif", fontSize: 13, color: W.muted,
          }}>
            <Search size={14} />
            <span className="hidden sm:inline">Search products, orders, customers…</span>
            <span className="sm:hidden">Search…</span>
            <span className="hidden sm:inline ml-auto" style={{ fontSize: 10, background: W.border, borderRadius: 4, padding: '1px 5px', color: W.muted, fontWeight: 600 }}>Ctrl K</span>
          </button>
        )}
      </div>

      {/* New Bill */}
      <button onClick={() => navigate('/pos')} className="hidden sm:flex" style={{
        alignItems: 'center', gap: 5, padding: '6px 14px', borderRadius: 8,
        background: W.accent, color: '#FFFAF0', border: 'none', cursor: 'pointer',
        fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap',
        transition: 'background 0.15s', flexShrink: 0,
      }}
        onMouseEnter={e => (e.currentTarget.style.background = W.accentDeep)}
        onMouseLeave={e => (e.currentTarget.style.background = W.accent)}
      >
        <Zap size={13} /> New Bill
      </button>

      {/* Notifications */}
      <div style={{ position: 'relative' }}>
        <button onClick={() => { setShowNotifications(p => !p); setShowProfile(false); }}
          style={{ width: 36, height: 36, borderRadius: 8, border: `1px solid ${W.border}`, background: W.workspace, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: W.text, position: 'relative', flexShrink: 0 }}>
          <Bell size={17} />
          {unreadCount > 0 && (
            <span style={{ position: 'absolute', top: -3, right: -3, width: 16, height: 16, borderRadius: '50%', background: W.accent, color: '#fff', fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unreadCount}</span>
          )}
        </button>

        {showNotifications && (
          <div style={{ position: 'absolute', right: 0, top: 46, width: 360, background: W.bg, border: `1px solid ${W.border}`, borderRadius: 12, boxShadow: '0 20px 60px rgba(0,0,0,0.12)', zIndex: 100, overflow: 'hidden' }}>
            <div style={{ padding: '13px 16px', borderBottom: `1px solid ${W.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: W.text }}>Notifications</span>
              <span style={{ fontSize: 11, color: W.accent, fontWeight: 600, cursor: 'pointer', fontFamily: "'Poppins', sans-serif" }} onClick={() => navigate('/notifications')}>View all</span>
            </div>
            <div style={{ maxHeight: 340, overflowY: 'auto' }}>
              {notifications.slice(0, 5).map(notif => (
                <div key={notif.id} style={{ padding: '11px 16px', borderBottom: `1px solid ${W.workspace}`, background: notif.isRead ? W.bg : '#FFFCF5', cursor: 'pointer', transition: 'background 0.12s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = W.workspace)}
                  onMouseLeave={e => (e.currentTarget.style.background = notif.isRead ? W.bg : '#FFFCF5')}
                >
                  <div style={{ display: 'flex', gap: 10 }}>
                    <span style={{ fontSize: 17, flexShrink: 0 }}>{getNotifIcon(notif.type)}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                        <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: W.text }}>{notif.title}</span>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: getPriorityColor(notif.priority), flexShrink: 0 }} />
                      </div>
                      <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: W.muted, margin: 0, lineHeight: 1.4 }}>
                        {notif.message.length > 80 ? notif.message.slice(0, 80) + '…' : notif.message}
                      </p>
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#9d8f7e', marginTop: 3, display: 'block' }}>
                        {formatDateTime(notif.createdAt)}
                      </span>
                    </div>
                    {!notif.isRead && <div style={{ width: 7, height: 7, borderRadius: '50%', background: W.accent, flexShrink: 0, marginTop: 4 }} />}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: '10px 16px', borderTop: `1px solid ${W.border}`, textAlign: 'center' }}>
              <button onClick={() => { navigate('/notifications'); setShowNotifications(false); }}
                style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: W.accent, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
                See all notifications →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div style={{ position: 'relative' }}>
        <button onClick={() => { setShowProfile(p => !p); setShowNotifications(false); }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px 5px 5px', borderRadius: 8, border: `1px solid ${W.border}`, background: W.workspace, cursor: 'pointer', flexShrink: 0 }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, fontFamily: "'Poppins', sans-serif" }}>A</div>
          <span className="hidden sm:inline" style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 500, color: W.text }}>Admin</span>
          <ChevronDown size={13} style={{ color: W.muted }} />
        </button>

        {showProfile && (
          <div style={{ position: 'absolute', right: 0, top: 46, width: 200, background: W.bg, border: `1px solid ${W.border}`, borderRadius: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 100, overflow: 'hidden' }}>
            <div style={{ padding: '12px 14px', borderBottom: `1px solid ${W.border}` }}>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: W.text }}>Admin User</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: W.muted }}>admin@indianmart.in</div>
            </div>
            {[
              { icon: <User size={14} />, label: 'My Profile', action: () => navigate('/settings') },
              { icon: <Settings size={14} />, label: 'Settings', action: () => navigate('/settings') },
              { icon: <LogOut size={14} />, label: 'Logout', action: () => navigate('/login') },
            ].map((item, i) => (
              <button key={i} onClick={() => { item.action(); setShowProfile(false); }}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', border: 'none', background: 'none', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#513B28', textAlign: 'left', transition: 'background 0.12s' }}
                onMouseEnter={e => (e.currentTarget.style.background = W.workspace)}
                onMouseLeave={e => (e.currentTarget.style.background = 'none')}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default TopNav;
