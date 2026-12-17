import { useState } from 'react';
import { useAuth } from '../../../core/context/AuthContext.jsx';

export default function SignupView({ onNavigate }) {
  const { signUp, authError, isAuthSubmitting, clearAuthMessages } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await signUp(email, password, confirmPassword);
    if (result?.success) {
      setPassword('');
      setConfirmPassword('');
      if (result.requiresEmailConfirmation) {
        onNavigate('login-screen', { preserveNotice: true });
      } else {
        onNavigate('profile-setup');
      }
    }
  }

  function handleGoToLogin() {
    clearAuthMessages();
    onNavigate('login-screen');
  }

  return (
    <div id="signup-screen" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={handleGoToLogin}
          aria-label="Back to Sign In"
        >
          ←
        </button>
        <h1 className="header-title">Sign Up</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div className="section-card">
          <form id="signup-form" autoComplete="off" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="signup-email">Email</label>
              <input
                type="email"
                id="signup-email"
                className="input-field"
                placeholder="Enter your email"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="signup-password">Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signup-password"
                  className="input-field"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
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

            <div className="input-group">
              <label htmlFor="signup-confirm-password">Confirm Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="signup-confirm-password"
                  className="input-field"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  👁️
                </button>
              </div>
            </div>

            <p
              id="signup-error"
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
              {isAuthSubmitting ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-lg)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Already have an account?{' '}
              <button type="button" className="text-btn" onClick={handleGoToLogin}>
                Sign In
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
