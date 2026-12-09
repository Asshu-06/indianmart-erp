import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Eye, EyeOff, ShoppingCart, ArrowRight, User, Mail, Phone, Lock } from 'lucide-react';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';
import { showToast } from '../../components/common/Toast';

const D = { page: '#0F2022', surface: '#1D3538', border: '#233A3D', hover: '#243E42', text: '#F5F0E8', body: '#D6CFC4', muted: '#8A9EA0', accent: '#E5A02B', accentDeep: '#C98219' };

// Stable form helpers — outside component to prevent remount on each keystroke
const FieldWrap = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
  <div>
    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: D.body, display: 'block', marginBottom: 5 }}>{label}</label>
    {children}
    {error && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#f87171', marginTop: 4 }}>{error}</div>}
  </div>
);

interface InputFieldProps {
  icon: React.ReactNode;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  name: string;
  errors: Record<string, string>;
  rightEl?: React.ReactNode;
}
const InputField: React.FC<InputFieldProps> = ({ icon, type = 'text', placeholder, value, onChange, name, errors, rightEl }) => (
  <div style={{ position: 'relative' }}>
    <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: D.muted, display: 'flex' }}>{icon}</span>
    <input type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}
      style={{ width: '100%', padding: `10px ${rightEl ? '40px' : '12px'} 10px 36px`, border: `1.5px solid ${errors[name] ? '#f87171' : D.border}`, borderRadius: 9, fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: D.text, background: D.hover, outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
      onFocus={e => { e.currentTarget.style.borderColor = D.accent; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.15)'; }}
      onBlur={e => { e.currentTarget.style.borderColor = errors[name] ? '#f87171' : D.border; e.currentTarget.style.boxShadow = 'none'; }}
    />
    {rightEl && <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }}>{rightEl}</span>}
  </div>
);

type Mode = 'login' | 'register';

const CustomerAuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<Mode>((searchParams.get('mode') as Mode) || 'login');
  const { login, register } = useCustomerAuth();

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const redirect = searchParams.get('redirect') || '/shop';

  const validate = () => {
    const e: Record<string, string> = {};
    if (mode === 'register') {
      if (!form.name.trim()) e.name = 'Name is required';
      if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit number';
      if (form.password.length < 6) e.password = 'Minimum 6 characters';
      if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    }
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Password is required';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    try {
      if (mode === 'login') {
        const ok = await login(form.email, form.password);
        if (ok) { showToast.success('Welcome back! 🙏'); navigate(redirect); }
        else setErrors({ email: 'Invalid email or password' });
      } else {
        const ok = await register(form.name, form.email, form.phone, form.password);
        if (ok) { showToast.success('Account created! Welcome to IndianMart 🎉'); navigate(redirect); }
        else setErrors({ email: 'Could not create account. Please try again.' });
      }
    } finally { setLoading(false); }
  };

  return (
    <div style={{ background: D.page, minHeight: 'calc(100vh - 115px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 20px' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ background: D.surface, borderRadius: 20, boxShadow: '0 25px 60px rgba(0,0,0,0.4)', border: `1px solid ${D.border}`, padding: '40px 36px', animation: 'fadeIn 0.3s ease' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ width: 60, height: 60, borderRadius: 15, background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', boxShadow: '0 6px 20px rgba(229,160,43,0.4)' }}>
              <ShoppingCart size={28} color="#FFFAF0" strokeWidth={2} />
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 800, color: D.text, margin: 0 }}>
              Indian<span style={{ color: D.accent }}>Mart</span>
            </h1>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted, marginTop: 4 }}>Smart Retail. Smarter Business.</p>
          </div>

          {/* Mode Tabs */}
          <div style={{ display: 'flex', background: D.hover, border: `1px solid ${D.border}`, borderRadius: 10, padding: 4, marginBottom: 28 }}>
            {(['login', 'register'] as Mode[]).map(m => (
              <button key={m} onClick={() => { setMode(m); setErrors({}); }}
                style={{ flex: 1, padding: '9px', background: mode === m ? D.surface : 'transparent', border: `1px solid ${mode === m ? D.border : 'transparent'}`, borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 13.5, fontWeight: mode === m ? 700 : 400, color: mode === m ? D.text : D.muted, cursor: 'pointer', boxShadow: mode === m ? '0 1px 4px rgba(0,0,0,0.3)' : 'none', transition: 'all 0.2s' }}>
                {m === 'login' ? '🔑 Sign In' : '✨ Create Account'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {mode === 'register' && (
              <FieldWrap label="Full Name" error={errors.name}>
                <InputField icon={<User size={15} />} placeholder="e.g. Priya Sharma" value={form.name} onChange={(v: string) => setForm(f => ({ ...f, name: v }))} name="name" errors={errors} />
              </FieldWrap>
            )}
            <FieldWrap label="Email Address" error={errors.email}>
              <InputField icon={<Mail size={15} />} type="email" placeholder="your@email.com" value={form.email} onChange={(v: string) => setForm(f => ({ ...f, email: v }))} name="email" errors={errors} />
            </FieldWrap>
            {mode === 'register' && (
              <FieldWrap label="Mobile Number" error={errors.phone}>
                <InputField icon={<Phone size={15} />} placeholder="10-digit mobile number" value={form.phone} onChange={(v: string) => setForm(f => ({ ...f, phone: v }))} name="phone" errors={errors} />
              </FieldWrap>
            )}
            <FieldWrap label="Password" error={errors.password}>
              <InputField icon={<Lock size={15} />} type={showPass ? 'text' : 'password'} placeholder={mode === 'register' ? 'Min. 6 characters' : 'Enter your password'} value={form.password} onChange={(v: string) => setForm(f => ({ ...f, password: v }))} name="password" errors={errors}
                rightEl={<button type="button" onClick={() => setShowPass(p => !p)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: D.muted, display: 'flex' }}>{showPass ? <EyeOff size={16} /> : <Eye size={16} />}</button>}
              />
            </FieldWrap>
            {mode === 'register' && (
              <FieldWrap label="Confirm Password" error={errors.confirm}>
                <InputField icon={<Lock size={15} />} type="password" placeholder="Re-enter password" value={form.confirm} onChange={(v: string) => setForm(f => ({ ...f, confirm: v }))} name="confirm" errors={errors} />
              </FieldWrap>
            )}
            {mode === 'login' && (
              <div style={{ textAlign: 'right', marginTop: -6 }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.accent, fontWeight: 600, cursor: 'pointer' }}>Forgot password?</span>
              </div>
            )}
            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: '13px', background: loading ? D.accentDeep : D.accent, border: 'none', borderRadius: 11, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#FFFAF0', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 16px rgba(229,160,43,0.4)', transition: 'background 0.15s', marginTop: 4 }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = D.accentDeep; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = D.accent; }}
            >
              {loading ? (
                <svg style={{ animation: 'spin 0.8s linear infinite' }} width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>
              ) : (<>{mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={17} /></>)}
            </button>
          </form>

          {mode === 'login' && (
            <div style={{ marginTop: 20, background: D.hover, borderRadius: 8, padding: '10px 14px', textAlign: 'center', border: `1px solid ${D.border}` }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: D.muted }}>Demo: Use any email/password to sign in</span>
            </div>
          )}

          <div style={{ marginTop: 20, textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <span onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErrors({}); }} style={{ color: D.accent, fontWeight: 600, cursor: 'pointer' }}>
              {mode === 'login' ? 'Create one' : 'Sign in'}
            </span>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link to="/shop" style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: D.muted, textDecoration: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.color = D.accent)}
            onMouseLeave={e => (e.currentTarget.style.color = D.muted)}
          >← Back to store</Link>
        </div>
      </div>
    </div>
  );
};

export default CustomerAuthPage;
