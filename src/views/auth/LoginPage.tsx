import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Mail, Lock, ArrowLeft, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useUser } from '../../context/UserContext';

interface Props {
  onLogin: () => void;
  onBackToMarketing: () => void;
}

const LoginPage: React.FC<Props> = ({ onLogin, onBackToMarketing }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useUser();

  const accentColor = '#2563EB';
  const bgDark = '#020617';

  const handleSubmit = async () => {
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
        onLogin();
      } else {
        // Register then auto-login
        const { authService } = await import('../../services/auth.service');
        await authService.register({ email, password, name, role: 'manager' });
        await login(email, password);
        onLogin();
      }
    } catch (err: any) {
  console.log('Login error:', err);
  if (err.response) {
    setError(err.response.data?.error || 'Invalid email or password.');
  } else if (err.request) {
    setError('Cannot reach server. Make sure the backend is running.');
  } else {
    setError('Something went wrong. Please try again.');
  }
} finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bgDark,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '"Inter", sans-serif'
      }}
    >
      <div style={{ position: 'absolute', top: '15%', left: '15%', width: '400px', height: '400px', background: 'rgba(37, 99, 235, 0.08)', filter: 'blur(120px)', borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: '15%', right: '15%', width: '400px', height: '400px', background: 'rgba(37, 99, 235, 0.04)', filter: 'blur(120px)', borderRadius: '50%' }} />

      <div style={{
        width: '90%',
        maxWidth: '880px',
        background: 'white',
        borderRadius: '24px',
        display: 'flex',
        boxShadow: '0 40px 100px rgba(0, 0, 0, 0.8)',
        overflow: 'hidden',
        zIndex: 10,
        border: '1px solid rgba(255,255,255,0.05)'
      }}>

        {/* LEFT PANEL */}
        <div style={{
          flex: 1,
          background: `linear-gradient(145deg, ${bgDark} 0%, #0F172A 100%)`,
          padding: '48px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '36px', height: '36px', background: accentColor, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={20} color="white" />
            </div>
            <span style={{ color: 'white', fontWeight: 600, fontSize: '16px' }}>Abyssinia Terminal</span>
          </div>

          <div>
            <h2 style={{ color: 'white', fontSize: '28px', fontWeight: 700, marginBottom: '12px', lineHeight: 1.3 }}>
              Tamper-proof financial control
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', lineHeight: 1.7 }}>
              Built for the Ethiopian market. Offline-first, VAT-compliant, and fraud-resistant.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['Telebirr · CBE · Cash tracking', 'Ethiopian tax compliance (VAT, TOT, WHT)', 'Role-based access control'].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={16} color={accentColor} />
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1, padding: '48px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>

          <div>
            <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', marginBottom: '6px' }}>
              {isLogin ? 'Welcome back' : 'Create account'}
            </h3>
            <p style={{ fontSize: '14px', color: '#64748B' }}>
              {isLogin ? 'Sign in to your workspace' : 'Set up your terminal'}
            </p>
          </div>

          {/* Error message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', background: '#FEF2F2', borderRadius: '10px', border: '1px solid #FECACA' }}
              >
                <AlertCircle size={16} color="#DC2626" />
                <span style={{ fontSize: '13px', color: '#DC2626' }}>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fields */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {!isLogin && (
              <div style={{ position: 'relative' }}>
                <Building2 size={16} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Company name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  style={{ width: '100%', padding: '12px 14px 12px 40px', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
            )}

            <div style={{ position: 'relative' }}>
              <Mail size={16} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{ width: '100%', padding: '12px 14px 12px 40px', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <Lock size={16} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{ width: '100%', padding: '12px 14px 12px 40px', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '13px',
              background: isLoading ? '#93C5FD' : accentColor,
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {isLoading ? 'Please wait...' : isLogin ? 'Sign in' : 'Create account'}
          </button>

          {/* Toggle */}
          <p style={{ textAlign: 'center', fontSize: '13px', color: '#64748B' }}>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <span
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              style={{ color: accentColor, cursor: 'pointer', fontWeight: 600 }}
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </span>
          </p>

          {/* Back button */}
          <button
            onClick={onBackToMarketing}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: '#94A3B8', fontSize: '13px', cursor: 'pointer', justifyContent: 'center' }}
          >
            <ArrowLeft size={14} />
            Back to home
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginPage;