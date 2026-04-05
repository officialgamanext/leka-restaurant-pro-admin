import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f8f9fa 0%, #eef1f5 100%)', padding: '20px' }}>
      <div style={{ backgroundColor: 'white', padding: '48px', borderRadius: '24px', width: '100%', maxWidth: '440px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'inline-flex', backgroundColor: 'var(--primary)', color: 'white', padding: '12px', borderRadius: '16px', marginBottom: '20px', boxShadow: '0 10px 15px -3px rgba(0, 102, 255, 0.3)' }}>
            <LayoutDashboard size={32} />
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Welcome to LEKA</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>Enter your credentials to access the admin panel</p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fff1f0', border: '1px solid #ffa39e', padding: '12px 16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px', color: '#f5222d', fontSize: '14px' }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--text-main)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
              <input 
                type="email" 
                required 
                className="search-input" 
                style={{ width: '100%', padding: '16px 16px 16px 48px', border: '1px solid var(--border)', borderRadius: '12px', backgroundColor: '#fcfcfc', fontSize: '15px', color: 'var(--text-main)' }}
                placeholder="admin@leka.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--text-main)' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
              <input 
                type="password" 
                required 
                className="search-input" 
                style={{ width: '100%', padding: '16px 16px 16px 48px', border: '1px solid var(--border)', borderRadius: '12px', backgroundColor: '#fcfcfc', fontSize: '15px', color: 'var(--text-main)' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="promo-btn" 
            style={{ width: '100%', padding: '16px', borderRadius: '12px', backgroundColor: 'var(--primary)', color: 'white', fontSize: '16px', fontWeight: '700', border: 'none', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? <Loader2 className="animate-spin" style={{ margin: '0 auto' }} size={24} /> : 'Sign In to Dashboard'}
          </button>
        </form>

        <div style={{ marginTop: '32px', textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
          Secured by Firebase Authentication
        </div>
      </div>
    </div>
  );
};

export default Login;
