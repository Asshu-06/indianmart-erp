import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { showToast } from '../../components/common/Toast';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast.error('Please enter your email and password.');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    showToast.success('Welcome back to IndianMart!');
    navigate('/dashboard');
  };

  const handleDemoLogin = async () => {
    setEmail('admin@indianmart.in');
    setPassword('demo123');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    showToast.success('Welcome to IndianMart Demo!');
    navigate('/dashboard');
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    showToast.success('Reset link sent to your email.');
    setForgotMode(false);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #FFFAF0 0%, #FFF4DC 50%, #E9DCC3 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(229,160,43,0.1)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -100, left: -60, width: 350, height: 350, borderRadius: '50%', background: 'rgba(201,130,25,0.08)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '40%', left: '5%', width: 150, height: 150, borderRadius: '50%', background: 'rgba(120,132,90,0.07)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
        {/* Card */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 20,
            boxShadow: '0 25px 60px -10px rgba(0,0,0,0.18)',
            border: '1px solid rgba(233,220,195,0.6)',
            padding: '44px 40px',
            animation: 'fadeIn 0.4s ease',
          }}
        >
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div
              style={{
                width: 68, height: 68, borderRadius: 18,
                background: 'linear-gradient(135deg, #E5A02B 0%, #C98219 100%)',
                boxShadow: '0 8px 24px rgba(229,160,43,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              <ShoppingBag size={34} color="#FFFAF0" strokeWidth={2} />
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 30, fontWeight: 800,
                color: '#302A24', margin: 0, lineHeight: 1.1,
              }}
            >
              Indian<span style={{ color: '#E5A02B' }}>Mart</span>
            </h1>
            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12.5, color: '#78845A',
                fontWeight: 500, marginTop: 6,
                letterSpacing: '0.04em',
              }}
            >
              Smart Retail. Smarter Business.
            </p>
          </div>

          {!forgotMode ? (
            <>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20, fontWeight: 700,
                  color: '#302A24', margin: '0 0 6px',
                }}
              >
                Welcome back
              </h2>
              <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A', margin: '0 0 28px' }}>
                Sign in to manage your business
              </p>

              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 6 }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="admin@indianmart.in"
                    style={{
                      width: '100%', padding: '10px 14px',
                      border: '1.5px solid #E9DCC3', borderRadius: 10,
                      fontFamily: "'Poppins', sans-serif", fontSize: 13.5,
                      color: '#302A24', background: '#FFFAF0',
                      outline: 'none', transition: 'border 0.2s, box-shadow 0.2s',
                      boxSizing: 'border-box',
                    }}
                    onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.15)'; }}
                    onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                </div>

                <div style={{ marginBottom: 10 }}>
                  <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 6 }}>
                    Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      style={{
                        width: '100%', padding: '10px 42px 10px 14px',
                        border: '1.5px solid #E9DCC3', borderRadius: 10,
                        fontFamily: "'Poppins', sans-serif", fontSize: 13.5,
                        color: '#302A24', background: '#FFFAF0',
                        outline: 'none', transition: 'border 0.2s, box-shadow 0.2s',
                        boxSizing: 'border-box',
                      }}
                      onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.15)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(p => !p)}
                      style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9d8f7e', display: 'flex' }}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: 'right', marginBottom: 24 }}>
                  <button
                    type="button"
                    onClick={() => setForgotMode(true)}
                    style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#E5A02B', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%', padding: '12px',
                    background: loading ? '#C98219' : '#E5A02B',
                    color: '#FFFAF0', border: 'none', borderRadius: 10,
                    fontFamily: "'Poppins', sans-serif", fontSize: 15,
                    fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'background 0.2s',
                    boxShadow: '0 4px 14px rgba(229,160,43,0.4)',
                  }}
                  onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#C98219'; }}
                  onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#E5A02B'; }}
                >
                  {loading ? (
                    <svg style={{ animation: 'spin 0.8s linear infinite' }} width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                  ) : (
                    <>Sign In <ArrowRight size={17} /></>
                  )}
                </button>
              </form>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
                <div style={{ flex: 1, height: 1, background: '#E9DCC3' }} />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#9d8f7e' }}>or</span>
                <div style={{ flex: 1, height: 1, background: '#E9DCC3' }} />
              </div>

              <button
                onClick={handleDemoLogin}
                disabled={loading}
                style={{
                  width: '100%', padding: '11px',
                  background: '#FFFAF0', color: '#513B28',
                  border: '1.5px dashed #E5A02B', borderRadius: 10,
                  fontFamily: "'Poppins', sans-serif", fontSize: 13.5,
                  fontWeight: 600, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#FFF4DC')}
                onMouseLeave={e => (e.currentTarget.style.background = '#FFFAF0')}
              >
                <Sparkles size={15} style={{ color: '#E5A02B' }} />
                Try Demo Account
              </button>
            </>
          ) : (
            <>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#302A24', margin: '0 0 6px' }}>
                Reset Password
              </h2>
              <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A', margin: '0 0 28px' }}>
                Enter your email to receive a reset link
              </p>
              <form onSubmit={handleForgot}>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#513B28', display: 'block', marginBottom: 6 }}>
                    Email Address
                  </label>
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="admin@indianmart.in"
                    style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #E9DCC3', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#302A24', background: '#FFFAF0', outline: 'none', boxSizing: 'border-box' }}
                    onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
                    onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; }}
                  />
                </div>
                <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', background: '#E5A02B', color: '#FFFAF0', border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
                  {loading ? 'Sending…' : 'Send Reset Link'}
                </button>
              </form>
              <button onClick={() => setForgotMode(false)} style={{ marginTop: 16, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A', background: 'none', border: 'none', cursor: 'pointer', display: 'block', textAlign: 'center', width: '100%' }}>
                ← Back to login
              </button>
            </>
          )}
        </div>

        {/* Footer note */}
        <p style={{ textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#9d8f7e', marginTop: 20 }}>
          IndianMart © 2024 · Smart Retail Platform · v1.0
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
