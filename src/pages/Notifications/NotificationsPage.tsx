import React, { useState } from 'react';
import { Check, CheckCheck, Trash2, Package, Clock, ShoppingCart, IndianRupee, BrainCircuit, FileText } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { notifications as initialNotifs } from '../../data/mockData';
import { formatDateTime } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';
import type { Notification, NotificationType } from '../../types';

const TYPE_CFG: Record<NotificationType, { icon: React.ReactNode; label: string; color: string; bg: string }> = {
  low_stock: { icon: <Package size={16} />, label: 'Low Stock', color: '#E5A02B', bg: '#FFF4DC' },
  expiry: { icon: <Clock size={16} />, label: 'Expiry Alert', color: '#856404', bg: '#fff3cd' },
  order: { icon: <ShoppingCart size={16} />, label: 'New Order', color: '#1e40af', bg: '#dbeafe' },
  payment: { icon: <IndianRupee size={16} />, label: 'Payment', color: '#dc2626', bg: '#fee2e2' },
  ai_insight: { icon: <BrainCircuit size={16} />, label: 'AI Insight', color: '#6b21a8', bg: '#f3e8ff' },
  purchase: { icon: <FileText size={16} />, label: 'Purchase', color: '#78845A', bg: '#e9f0da' },
};

const PRIORITY_BADGE: Record<string, 'danger' | 'warning' | 'olive'> = {
  high: 'danger', medium: 'warning', low: 'olive',
};

const NotificationsPage: React.FC = () => {
  const [notifs, setNotifs] = useState<Notification[]>(initialNotifs);
  const [typeFilter, setTypeFilter] = useState<NotificationType | 'all'>('all');
  const [showUnread, setShowUnread] = useState(false);

  const filtered = notifs.filter(n => {
    const mt = typeFilter === 'all' || n.type === typeFilter;
    const mr = !showUnread || !n.isRead;
    return mt && mr;
  });

  const unread = notifs.filter(n => !n.isRead).length;

  const markRead = (id: string) => setNotifs(ns => ns.map(n => n.id === id ? { ...n, isRead: true } : n));
  const markAllRead = () => { setNotifs(ns => ns.map(n => ({ ...n, isRead: true }))); showToast.success('All notifications marked as read.'); };
  const deleteNotif = (id: string) => { setNotifs(ns => ns.filter(n => n.id !== id)); showToast.success('Notification removed.'); };
  const clearAll = () => { setNotifs([]); showToast.success('All notifications cleared.'); };

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Notifications"
        subtitle={`${unread} unread · ${notifs.length} total`}
        actions={
          <div style={{ display: 'flex', gap: 8 }}>
            {unread > 0 && <Button variant="secondary" size="sm" icon={<CheckCheck size={13} />} onClick={markAllRead}>Mark All Read</Button>}
            <Button variant="ghost" size="sm" icon={<Trash2 size={13} />} onClick={clearAll}>Clear All</Button>
          </div>
        }
      />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Unread', value: unread, color: '#E5A02B', bg: '#FFF4DC' },
          { label: 'High Priority', value: notifs.filter(n => n.priority === 'high').length, color: '#dc2626', bg: '#fee2e2' },
          { label: 'Low Stock', value: notifs.filter(n => n.type === 'low_stock').length, color: '#E5A02B', bg: '#FFF4DC' },
          { label: 'Expiry', value: notifs.filter(n => n.type === 'expiry').length, color: '#856404', bg: '#fff3cd' },
          { label: 'Orders', value: notifs.filter(n => n.type === 'order').length, color: '#1e40af', bg: '#dbeafe' },
          { label: 'Payments', value: notifs.filter(n => n.type === 'payment').length, color: '#dc2626', bg: '#fee2e2' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '12px 16px', marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button onClick={() => setTypeFilter('all')} style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${typeFilter === 'all' ? '#E5A02B' : '#E9DCC3'}`, background: typeFilter === 'all' ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: typeFilter === 'all' ? 600 : 400, color: typeFilter === 'all' ? '#C98219' : '#78845A', cursor: 'pointer' }}>All</button>
          {(Object.keys(TYPE_CFG) as NotificationType[]).map(t => (
            <button key={t} onClick={() => setTypeFilter(typeFilter === t ? 'all' : t)}
              style={{ padding: '5px 14px', borderRadius: 20, border: `1.5px solid ${typeFilter === t ? '#E5A02B' : '#E9DCC3'}`, background: typeFilter === t ? '#FFF4DC' : '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: typeFilter === t ? 600 : 400, color: typeFilter === t ? '#C98219' : '#78845A', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              {TYPE_CFG[t].label}
            </button>
          ))}
        </div>
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#513B28' }}>
          <input type="checkbox" checked={showUnread} onChange={e => setShowUnread(e.target.checked)}
            style={{ width: 15, height: 15, accentColor: '#E5A02B', cursor: 'pointer' }} />
          Unread only
        </label>
      </div>

      {/* Notification List */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: '64px', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔔</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#302A24', marginBottom: 6 }}>All caught up!</div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#78845A' }}>No notifications to show for the selected filters.</div>
          </div>
        ) : (
          filtered.map((notif, i) => {
            const cfg = TYPE_CFG[notif.type];
            return (
              <div
                key={notif.id}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '16px 20px', borderBottom: i < filtered.length - 1 ? '1px solid #FFFAF0' : 'none', background: notif.isRead ? '#fff' : '#FFFDF5', transition: 'background 0.15s', cursor: 'pointer' }}
                onClick={() => !notif.isRead && markRead(notif.id)}
                onMouseEnter={e => (e.currentTarget.style.background = '#FFFAF0')}
                onMouseLeave={e => (e.currentTarget.style.background = notif.isRead ? '#fff' : '#FFFDF5')}
              >
                {/* Icon */}
                <div style={{ width: 42, height: 42, borderRadius: 10, background: cfg.bg, color: cfg.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {cfg.icon}
                </div>
                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#302A24' }}>{notif.title}</span>
                    <Badge variant={PRIORITY_BADGE[notif.priority]} size="sm">{notif.priority.charAt(0).toUpperCase() + notif.priority.slice(1)}</Badge>
                    <Badge variant="neutral" size="sm">{cfg.label}</Badge>
                    {!notif.isRead && (
                      <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#E5A02B', flexShrink: 0 }} title="Unread" />
                    )}
                  </div>
                  <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#513B28', margin: '0 0 6px', lineHeight: 1.5 }}>
                    {notif.message}
                  </p>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#9d8f7e' }}>
                    {formatDateTime(notif.createdAt)}
                  </span>
                </div>
                {/* Actions */}
                <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
                  {!notif.isRead && (
                    <button
                      onClick={e => { e.stopPropagation(); markRead(notif.id); }}
                      title="Mark as read"
                      style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#78845A', transition: 'all 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#e9f0da'; e.currentTarget.style.borderColor = '#78845A'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}
                    >
                      <Check size={13} />
                    </button>
                  )}
                  <button
                    onClick={e => { e.stopPropagation(); deleteNotif(notif.id); }}
                    title="Delete"
                    style={{ width: 30, height: 30, border: '1px solid #E9DCC3', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#dc2626', transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.borderColor = '#fca5a5'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E9DCC3'; }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
