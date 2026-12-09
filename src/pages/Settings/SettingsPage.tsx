import React, { useState } from 'react';
import { Store, User, Bell, Shield, Palette, IndianRupee, Save, Camera } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import { showToast } from '../../components/common/Toast';

type SettingsTab = 'business' | 'profile' | 'gst' | 'notifications' | 'appearance' | 'security';

const TABS: { key: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { key: 'business', label: 'Business Profile', icon: <Store size={15} /> },
  { key: 'profile', label: 'User Profile', icon: <User size={15} /> },
  { key: 'gst', label: 'GST & Currency', icon: <IndianRupee size={15} /> },
  { key: 'notifications', label: 'Notifications', icon: <Bell size={15} /> },
  { key: 'appearance', label: 'Appearance', icon: <Palette size={15} /> },
  { key: 'security', label: 'Security', icon: <Shield size={15} /> },
];

const F = ({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) => (
  <div>
    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 5 }}>{label}</label>
    {children}
    {hint && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e', marginTop: 4 }}>{hint}</div>}
  </div>
);

const Input = ({ value, onChange, placeholder = '', type = 'text', disabled = false }: { value: string; onChange?: (v: string) => void; placeholder?: string; type?: string; disabled?: boolean }) => (
  <input type={type} value={value} onChange={e => onChange?.(e.target.value)} placeholder={placeholder} disabled={disabled}
    style={{ width: '100%', padding: '9px 12px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: disabled ? '#9d8f7e' : '#302A24', background: disabled ? '#F5EDD8' : '#FFFAF0', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s, box-shadow 0.15s' }}
    onFocus={e => { if (!disabled) { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.12)'; } }}
    onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; e.currentTarget.style.boxShadow = 'none'; }}
  />
);

const Toggle = ({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #FFFAF0' }}>
    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#302A24' }}>{label}</span>
    <button onClick={() => onChange(!checked)}
      style={{ width: 44, height: 24, borderRadius: 12, background: checked ? '#E5A02B' : '#E9DCC3', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
      <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: checked ? 23 : 3, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
    </button>
  </div>
);

const SettingsPage: React.FC = () => {
  const [tab, setTab] = useState<SettingsTab>('business');
  const [saved, setSaved] = useState(false);

  const [business, setBusiness] = useState({ name: 'IndianMart', tagline: 'Smart Retail. Smarter Business.', address: '123, Market Road, Connaught Place', city: 'New Delhi', state: 'Delhi', pincode: '110001', phone: '9876543210', email: 'admin@indianmart.in', website: 'www.indianmart.in' });
  const [profile, setProfile] = useState({ name: 'Admin User', email: 'admin@indianmart.in', phone: '9876543210', role: 'Admin', language: 'English' });
  const [gst, setGst] = useState({ gstin: '07ABCDE1234F1Z5', currency: 'INR', currencySymbol: '₹', defaultGst: '5', enableGst: true, gstInvoice: true });
  const [notifPrefs, setNotifPrefs] = useState({ lowStock: true, expiry: true, orders: true, payments: true, aiInsights: true, emailNotifs: false, smsNotifs: false });
  const [appearance, setAppearance] = useState({ theme: 'light', compactMode: false, sidebarCollapsed: false, showWelcome: true });
  const [security, setSecurity] = useState({ currentPassword: '', newPassword: '', confirmPassword: '', twoFA: false });

  const handleSave = () => {
    setSaved(true);
    showToast.success('Settings saved successfully!');
    setTimeout(() => setSaved(false), 2000);
  };

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '22px 24px', marginBottom: 20 }}>
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#302A24', margin: '0 0 18px' }}>{title}</h3>
      {children}
    </div>
  );

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader title="Settings" subtitle="Manage your IndianMart configuration and preferences"
        actions={<Button variant="primary" icon={<Save size={14} />} onClick={handleSave}>{saved ? '✓ Saved!' : 'Save Changes'}</Button>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 20, alignItems: 'start' }}>
        {/* Sidebar Tabs */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden', position: 'sticky', top: 80 }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: tab === t.key ? '#FFF4DC' : 'transparent', border: 'none', borderRight: tab === t.key ? '3px solid #E5A02B' : '3px solid transparent', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: tab === t.key ? 600 : 400, color: tab === t.key ? '#C98219' : '#513B28', textAlign: 'left', transition: 'background 0.15s', borderBottom: '1px solid #FFFAF0' }}
              onMouseEnter={e => { if (tab !== t.key) e.currentTarget.style.background = '#FFFAF0'; }}
              onMouseLeave={e => { if (tab !== t.key) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ color: tab === t.key ? '#E5A02B' : '#78845A' }}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          {/* ── Business Profile ── */}
          {tab === 'business' && (
            <>
              <Section title="🏪 Business Identity">
                {/* Logo area */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, padding: '14px', background: '#FFFAF0', borderRadius: 10 }}>
                  <div style={{ width: 72, height: 72, borderRadius: 14, background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 800, color: '#FFFAF0' }}>IM</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#302A24', marginBottom: 4 }}>Business Logo</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', marginBottom: 8 }}>Recommended: 200×200px, PNG or JPG</div>
                    <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: '#FFF4DC', border: '1px solid #E5A02B', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#C98219', cursor: 'pointer' }}>
                      <Camera size={13} /> Upload Logo
                    </button>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div style={{ gridColumn: '1/-1' }}><F label="Business Name"><Input value={business.name} onChange={v => setBusiness(b => ({ ...b, name: v }))} /></F></div>
                  <div style={{ gridColumn: '1/-1' }}><F label="Tagline"><Input value={business.tagline} onChange={v => setBusiness(b => ({ ...b, tagline: v }))} /></F></div>
                  <F label="Phone"><Input value={business.phone} onChange={v => setBusiness(b => ({ ...b, phone: v }))} /></F>
                  <F label="Email"><Input value={business.email} onChange={v => setBusiness(b => ({ ...b, email: v }))} type="email" /></F>
                  <F label="Website"><Input value={business.website} onChange={v => setBusiness(b => ({ ...b, website: v }))} /></F>
                </div>
              </Section>
              <Section title="📍 Business Address">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div style={{ gridColumn: '1/-1' }}><F label="Street Address"><Input value={business.address} onChange={v => setBusiness(b => ({ ...b, address: v }))} /></F></div>
                  <F label="City"><Input value={business.city} onChange={v => setBusiness(b => ({ ...b, city: v }))} /></F>
                  <F label="State"><Input value={business.state} onChange={v => setBusiness(b => ({ ...b, state: v }))} /></F>
                  <F label="PIN Code"><Input value={business.pincode} onChange={v => setBusiness(b => ({ ...b, pincode: v }))} /></F>
                </div>
              </Section>
            </>
          )}

          {/* ── User Profile ── */}
          {tab === 'profile' && (
            <Section title="👤 User Profile">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22, padding: '14px', background: '#FFFAF0', borderRadius: 10 }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFAF0', fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700 }}>A</div>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Admin User</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A' }}>Role: Administrator</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <F label="Full Name"><Input value={profile.name} onChange={v => setProfile(p => ({ ...p, name: v }))} /></F>
                <F label="Email"><Input value={profile.email} onChange={v => setProfile(p => ({ ...p, email: v }))} type="email" /></F>
                <F label="Phone"><Input value={profile.phone} onChange={v => setProfile(p => ({ ...p, phone: v }))} /></F>
                <F label="Role"><Input value={profile.role} disabled /></F>
                <F label="Language">
                  <select value={profile.language} onChange={e => setProfile(p => ({ ...p, language: e.target.value }))}
                    style={{ width: '100%', padding: '9px 12px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }}>
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Tamil</option>
                    <option>Telugu</option>
                    <option>Kannada</option>
                    <option>Marathi</option>
                  </select>
                </F>
              </div>
            </Section>
          )}

          {/* ── GST & Currency ── */}
          {tab === 'gst' && (
            <>
              <Section title="🏛️ GST Configuration">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div style={{ gridColumn: '1/-1' }}><F label="GSTIN" hint="15-digit GST Identification Number"><Input value={gst.gstin} onChange={v => setGst(g => ({ ...g, gstin: v }))} placeholder="27ABCDE1234F1Z5" /></F></div>
                  <F label="Default GST Rate (%)">
                    <select value={gst.defaultGst} onChange={e => setGst(g => ({ ...g, defaultGst: e.target.value }))}
                      style={{ width: '100%', padding: '9px 12px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }}>
                      {['0', '5', '12', '18', '28'].map(r => <option key={r} value={r}>{r}%</option>)}
                    </select>
                  </F>
                </div>
                <div style={{ marginTop: 16 }}>
                  <Toggle checked={gst.enableGst} onChange={v => setGst(g => ({ ...g, enableGst: v }))} label="Enable GST calculations on all transactions" />
                  <Toggle checked={gst.gstInvoice} onChange={v => setGst(g => ({ ...g, gstInvoice: v }))} label="Include GST breakdown in printed invoices" />
                </div>
              </Section>
              <Section title="💱 Currency Settings">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <F label="Currency">
                    <select value={gst.currency} onChange={e => setGst(g => ({ ...g, currency: e.target.value }))}
                      style={{ width: '100%', padding: '9px 12px', border: '1px solid #E9DCC3', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, background: '#FFFAF0', outline: 'none' }}>
                      <option value="INR">INR – Indian Rupee (₹)</option>
                      <option value="USD">USD – US Dollar ($)</option>
                    </select>
                  </F>
                  <F label="Currency Symbol"><Input value={gst.currencySymbol} onChange={v => setGst(g => ({ ...g, currencySymbol: v }))} /></F>
                </div>
                <div style={{ marginTop: 14, background: '#FFF4DC', borderRadius: 10, padding: '12px 16px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 20 }}>💡</span>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#513B28', lineHeight: 1.5 }}>
                    IndianMart is designed for Indian retailers. INR (₹) is the default currency and recommended for GST compliance under Indian tax law.
                  </div>
                </div>
              </Section>
            </>
          )}

          {/* ── Notifications ── */}
          {tab === 'notifications' && (
            <>
              <Section title="🔔 Alert Preferences">
                <Toggle checked={notifPrefs.lowStock} onChange={v => setNotifPrefs(n => ({ ...n, lowStock: v }))} label="Low stock alerts when product falls below minimum level" />
                <Toggle checked={notifPrefs.expiry} onChange={v => setNotifPrefs(n => ({ ...n, expiry: v }))} label="Expiry alerts 30 and 60 days before product expiry" />
                <Toggle checked={notifPrefs.orders} onChange={v => setNotifPrefs(n => ({ ...n, orders: v }))} label="New online order notifications" />
                <Toggle checked={notifPrefs.payments} onChange={v => setNotifPrefs(n => ({ ...n, payments: v }))} label="Payment due and overdue reminders" />
                <Toggle checked={notifPrefs.aiInsights} onChange={v => setNotifPrefs(n => ({ ...n, aiInsights: v }))} label="AI business insights and recommendations" />
              </Section>
              <Section title="📡 Notification Channels">
                <Toggle checked={notifPrefs.emailNotifs} onChange={v => setNotifPrefs(n => ({ ...n, emailNotifs: v }))} label="Email notifications (admin@indianmart.in)" />
                <Toggle checked={notifPrefs.smsNotifs} onChange={v => setNotifPrefs(n => ({ ...n, smsNotifs: v }))} label="SMS notifications (requires Twilio integration)" />
                <div style={{ marginTop: 12, background: '#FFFAF0', borderRadius: 10, padding: '12px 16px', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A' }}>
                  In-app notifications are always enabled and cannot be disabled.
                </div>
              </Section>
            </>
          )}

          {/* ── Appearance ── */}
          {tab === 'appearance' && (
            <Section title="🎨 Appearance & Display">
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', marginBottom: 10 }}>Theme</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {[{ key: 'light', label: '☀️ Light', desc: 'Warm cream & saffron' }, { key: 'dark', label: '🌙 Dark', desc: 'Coming soon' }].map(t => (
                    <button key={t.key} onClick={() => setAppearance(a => ({ ...a, theme: t.key }))}
                      style={{ flex: 1, padding: '14px', border: `2px solid ${appearance.theme === t.key ? '#E5A02B' : '#E9DCC3'}`, borderRadius: 10, background: appearance.theme === t.key ? '#FFF4DC' : '#fff', cursor: t.key === 'dark' ? 'not-allowed' : 'pointer', opacity: t.key === 'dark' ? 0.5 : 1 }}>
                      <div style={{ fontSize: 24, marginBottom: 4 }}>{t.label.split(' ')[0]}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: '#302A24' }}>{t.label.split(' ').slice(1).join(' ')}</div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', marginTop: 2 }}>{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <Toggle checked={appearance.compactMode} onChange={v => setAppearance(a => ({ ...a, compactMode: v }))} label="Compact mode (reduces padding and spacing)" />
              <Toggle checked={appearance.showWelcome} onChange={v => setAppearance(a => ({ ...a, showWelcome: v }))} label="Show welcome banner on dashboard" />
              <div style={{ marginTop: 16, background: '#FFFAF0', borderRadius: 10, padding: '14px 16px' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', marginBottom: 8 }}>Brand Colors</div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {[{ name: 'Saffron', c: '#E5A02B' }, { name: 'Deep Saffron', c: '#C98219' }, { name: 'Cream', c: '#FFF4DC' }, { name: 'Brown', c: '#513B28' }, { name: 'Olive', c: '#78845A' }].map(col => (
                    <div key={col.name} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: col.c, border: '2px solid #fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#513B28' }}>{col.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          )}

          {/* ── Security ── */}
          {tab === 'security' && (
            <>
              <Section title="🔒 Change Password">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <F label="Current Password"><Input value={security.currentPassword} onChange={v => setSecurity(s => ({ ...s, currentPassword: v }))} type="password" placeholder="Enter current password" /></F>
                  <F label="New Password" hint="Minimum 8 characters with letters and numbers"><Input value={security.newPassword} onChange={v => setSecurity(s => ({ ...s, newPassword: v }))} type="password" placeholder="Enter new password" /></F>
                  <F label="Confirm New Password"><Input value={security.confirmPassword} onChange={v => setSecurity(s => ({ ...s, confirmPassword: v }))} type="password" placeholder="Re-enter new password" /></F>
                  <Button variant="primary" size="sm" onClick={() => { showToast.success('Password updated successfully.'); setSecurity(s => ({ ...s, currentPassword: '', newPassword: '', confirmPassword: '' })); }}>
                    Update Password
                  </Button>
                </div>
              </Section>
              <Section title="🛡️ Advanced Security">
                <Toggle checked={security.twoFA} onChange={v => { setSecurity(s => ({ ...s, twoFA: v })); showToast.info('Two-factor authentication ' + (v ? 'enabled' : 'disabled') + '.'); }} label="Two-factor authentication (2FA)" />
                <div style={{ marginTop: 16, padding: '14px 16px', background: '#FFFAF0', borderRadius: 10 }}>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', marginBottom: 6 }}>Session Info</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A' }}>Last login: Today at 9:30 AM · New Delhi, India</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A', marginTop: 2 }}>Browser: Chrome · Platform: Windows</div>
                </div>
              </Section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
