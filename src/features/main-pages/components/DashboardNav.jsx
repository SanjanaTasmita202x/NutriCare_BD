import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../../core/context/AuthContext.jsx';
import WellnessTipBell from '../../wellness/components/WellnessTipBell.jsx';

export default function DashboardNav({ activeView, onNavigate }) {
  const { authSession, isAuthenticated, signOut } = useAuth();

  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const accountWrapperRef = useRef(null);

  // Outside click closes account dropdown
  useEffect(() => {
    function handleDocumentClick(event) {
      if (
        isAccountOpen &&
        accountWrapperRef.current &&
        !accountWrapperRef.current.contains(event.target)
      ) {
        setIsAccountOpen(false);
      }
    }

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [isAccountOpen]);

  function handleToggleAccount() {
    setIsAccountOpen((prev) => !prev);
  }

  async function handleAccountAction(action) {
    setIsAccountOpen(false);
    if (action === 'logout') {
      await signOut();
      onNavigate('login-screen');
    } else {
      onNavigate(action);
    }
  }

  function handleBrandKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onNavigate('home-screen');
    }
  }

  function handleDropdownItemKeyDown(event, action) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleAccountAction(action);
    }
  }

  return (
    <header className="app-header dashboard-nav">
      <div
        className="nav-brand"
        role="button"
        tabIndex={0}
        onClick={() => onNavigate('home-screen')}
        onKeyDown={handleBrandKeyDown}
      >
        <div className="brand-logo-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#164E56"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M12 2L9 9l-7 2 5 5-1 7 7-4 7 4-1-7 5-5-7-2z"
              fill="#79B5A7"
              fillOpacity="0.3"
            />
            <path d="M12 22V12" />
            <path d="M12 12C9 9 4 9 2 11c3 4 8 4 10 1z" />
            <path d="M12 12c3-3 8-3 10-1-3 4-8 4-10 1z" />
          </svg>
        </div>
        <div className="brand-text-group">
          <span className="brand-name">
            NutriCare <span className="brand-name-accent">BD</span>
          </span>
          <span className="brand-tagline-nav"> Nutrition &amp; Wellness</span>
        </div>
      </div>

      {/* Central Navigation Links (Scoped to included pages only) */}
      <nav className="nav-links" aria-label="Main Navigation">
        <button
          type="button"
          className={`nav-link${activeView === 'home-screen' ? ' active' : ''}`}
          onClick={() => onNavigate('home-screen')}
        >
          {activeView === 'home-screen' && <span className="nav-link-dot" />} Dashboard
        </button>
        <button
          type="button"
          className={`nav-link${activeView === 'food-library' ? ' active' : ''}`}
          onClick={() => onNavigate('food-library')}
        >
          {activeView === 'food-library' && <span className="nav-link-dot" />} Food Library
        </button>
        <button
          type="button"
          className={`nav-link${activeView === 'diet-planner' ? ' active' : ''}`}
          onClick={() => onNavigate('diet-planner')}
        >
          {activeView === 'diet-planner' && <span className="nav-link-dot" />} Diet Planner
        </button>
        <button
          type="button"
          className={`nav-link${activeView === 'daily-calorie-log' ? ' active' : ''}`}
          onClick={() => onNavigate('daily-calorie-log')}
        >
          {activeView === 'daily-calorie-log' && <span className="nav-link-dot" />} Food Log
        </button>
        <button
          type="button"
          className={`nav-link${activeView === 'profile-setup' ? ' active' : ''}`}
          onClick={() => onNavigate('profile-setup')}
        >
          My Profile
        </button>
      </nav>

      {/* Right Actions Area: Notification + Account Menu */}
      <div className="nav-actions">
        <WellnessTipBell forceClose={isAccountOpen} onOpen={() => setIsAccountOpen(false)} />

        <div className="account-wrapper" style={{ position: 'relative' }} ref={accountWrapperRef}>
          <button
            id="account-icon-btn"
            type="button"
            className="icon-button account-btn"
            onClick={handleToggleAccount}
            aria-label="Account Menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {/* Account Dropdown Menu */}
          <div
            id="account-dropdown-menu"
            className="account-dropdown"
            style={{ display: isAccountOpen ? 'block' : 'none' }}
          >
            <div
              id="account-status-header"
              style={{
                padding: '10px 16px',
                borderBottom: '1px solid var(--border, #DCE8E4)',
                marginBottom: '4px',
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  color: 'var(--secondary-text, #738581)',
                  fontWeight: 600,
                  display: 'block',
                }}
              >
                Status
              </span>
              <span
                id="account-status-text"
                title={
                  isAuthenticated
                    ? authSession?.email || ''
                    : 'You are currently browsing as a guest'
                }
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: 'var(--primary-text, #1F2937)',
                  wordBreak: 'break-all',
                }}
              >
                {isAuthenticated ? authSession?.email || 'Signed In' : 'Guest Mode'}
              </span>
            </div>

            <div
              id="account-action-profile"
              className="dropdown-item"
              role="button"
              tabIndex={0}
              style={{ display: 'flex' }}
              onClick={() => handleAccountAction('profile-setup')}
              onKeyDown={(e) => handleDropdownItemKeyDown(e, 'profile-setup')}
            >
              <span className="dropdown-icon">👤</span> My Profile
            </div>
            <div
              id="account-action-signin"
              className="dropdown-item"
              role="button"
              tabIndex={0}
              style={{ display: isAuthenticated ? 'none' : 'flex' }}
              onClick={() => handleAccountAction('login-screen')}
              onKeyDown={(e) => handleDropdownItemKeyDown(e, 'login-screen')}
            >
              <span className="dropdown-icon">🔑</span> Sign In
            </div>
            <div
              id="account-action-signup"
              className="dropdown-item"
              role="button"
              tabIndex={0}
              style={{ display: isAuthenticated ? 'none' : 'flex' }}
              onClick={() => handleAccountAction('signup-screen')}
              onKeyDown={(e) => handleDropdownItemKeyDown(e, 'signup-screen')}
            >
              <span className="dropdown-icon">📝</span> Sign Up
            </div>
            <div
              id="account-action-logout"
              className="dropdown-item logout"
              role="button"
              tabIndex={0}
              style={{ display: isAuthenticated ? 'flex' : 'none' }}
              onClick={() => handleAccountAction('logout')}
              onKeyDown={(e) => handleDropdownItemKeyDown(e, 'logout')}
            >
              <span className="dropdown-icon">🚪</span> Log Out
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
