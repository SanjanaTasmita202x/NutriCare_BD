import { useState } from 'react';
import { useAuth } from '../../../core/context/AuthContext.jsx';

export default function LoginView({ onNavigate }) {
  const { signIn, authError, authNotice, isAuthSubmitting, clearAuthMessages } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await signIn(email, password);
    if (result?.success) {
      setPassword('');
      onNavigate('home-screen');
    }
  }

  function handleBack() {
    clearAuthMessages();
    onNavigate('home-screen');
  }

  function handleGoToSignup() {
    clearAuthMessages();
    onNavigate('signup-screen');
  }

  return (
    <div id="login-screen" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={handleBack}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">Sign In</h1>
        <div className="header-placeholder" />
      </header>

      <main
        className="container"
        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="section-card">
          <div className="splash-content" style={{ padding: 'var(--spacing-md) 0' }}>
            <h2 className="brand-title" style={{ fontSize: '1.8rem', marginBottom: 0 }}>
              Welcome Back
            </h2>
          </div>

          {authNotice && (
            <p
              role="status"
              style={{
                color: 'var(--success, #39856D)',
                backgroundColor: 'var(--secondary-bg, #EAF2EF)',
                border: '1px solid var(--border, #DCE8E4)',
                borderRadius: '10px',
                padding: '10px 14px',
                marginBottom: '16px',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              {authNotice}
            </p>
          )}

          <form id="login-form" autoComplete="off" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="login-email">Email</label>
              <input
                type="email"
                id="login-email"
                className="input-field"
                placeholder="Enter your email"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="login-password"
                  className="input-field"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  👁️
                </button>
              </div>
            </div>

            <p
              id="login-error"
              style={{
                color: 'var(--error, #C45F59)',
                display: authError ? 'block' : 'none',
                marginBottom: '16px',
                fontWeight: 500,
                fontSize: '0.9rem',
              }}
            >
              {authError || ''}
            </p>

            <button type="submit" className="primary-btn" disabled={isAuthSubmitting}>
              {isAuthSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-lg)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Don&apos;t have an account?{' '}
              <button type="button" className="text-btn" onClick={handleGoToSignup}>
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
