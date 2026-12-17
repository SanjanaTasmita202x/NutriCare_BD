import { useAuth } from '../../../core/context/AuthContext.jsx';
import { useAppData } from '../../../core/context/AppDataContext.jsx';
import { HERO_SALAD_BOWL_SRC } from './data/heroImage.js';
import DashboardNav from '../components/DashboardNav.jsx';

export default function HomeView({ activeView, onNavigate }) {
  const { authSession, isAuthenticated } = useAuth();
  const { profile } = useAppData();

  const cards = [
    {
      viewId: 'profile-setup',
      icon: '👤',
      iconTone: 'olive',
      badge: 'Personal Details',
      title: 'My Profile',
      desc: profile?.name
        ? `Signed in profile ready for ${profile.name}. View or update your personal health details.`
        : 'Set up your name, age, gender, height, and weight information.',
      actionLabel: 'Open Profile',
    },
    ...(!isAuthenticated
      ? [
          {
            viewId: 'login-screen',
            icon: '🔑',
            iconTone: 'moss',
            badge: 'Existing Account',
            title: 'Sign In',
            desc: 'Sign in with your NutriCare BD email and password to access your cloud profile.',
            actionLabel: 'Sign In',
          },
          {
            viewId: 'signup-screen',
            icon: '📝',
            iconTone: 'terracotta',
            badge: 'New User',
            title: 'Create Account',
            desc: 'Register a new NutriCare BD account with secure email authentication.',
            actionLabel: 'Sign Up',
          },
        ]
      : []),
  ];

  function handleCardKeyDown(event, targetView) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onNavigate(targetView);
    }
  }

  return (
    <div id="home-screen" className="view active">
      <DashboardNav activeView={activeView} onNavigate={onNavigate} />

      <main className="container dashboard-container">
        {/* Welcome / Hero Section */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-icon">🌱</span>
              <span className="hero-badge-text">Natural Nutrition &amp; Healthy Living</span>
            </div>
            <h2 id="hero-heading" className="hero-title">
              Eat Healthy, Live Better!
            </h2>
            <p className="hero-subtitle">
              Your personal nutrition companion. Manage your account and keep your personal health
              profile up to date.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-hero-primary"
                onClick={() => onNavigate('profile-setup')}
              >
                My Profile <span className="btn-arrow">→</span>
              </button>
              {!isAuthenticated && (
                <button
                  type="button"
                  className="btn-hero-secondary"
                  onClick={() => onNavigate('login-screen')}
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="illustration-art">
              <img
                src={HERO_SALAD_BOWL_SRC}
                alt="Fresh salad bowl with crisp lettuce, cucumbers and tomatoes"
                className="hero-salad-bowl-img"
                width="125"
                height="125"
              />
            </div>
          </div>
        </section>

        {/* Account & Profile Overview Section */}
        <section className="features-section" aria-labelledby="features-heading">
          <div className="section-header-features">
            <div>
              <h3 id="features-heading" className="section-title-main">
                Account &amp; Profile
              </h3>
              <p className="section-desc-main">
                {isAuthenticated
                  ? `Signed in as ${authSession?.email || 'Authenticated User'}.`
                  : 'Browse in Guest Mode or sign in to sync your profile with Supabase.'}
              </p>
            </div>
          </div>

          <div className="features-grid">
            {cards.map((card) => (
              <div
                key={card.viewId}
                className="feature-card"
                onClick={() => onNavigate(card.viewId)}
                onKeyDown={(e) => handleCardKeyDown(e, card.viewId)}
                role="button"
                tabIndex={0}
              >
                <div className="card-top-row">
                  <div className={`feature-icon-wrapper ${card.iconTone}`}>
                    <span className="feature-icon">{card.icon}</span>
                  </div>
                  <span className="feature-badge">{card.badge}</span>
                </div>
                <h4 className="feature-title">{card.title}</h4>
                <p className="feature-desc">{card.desc}</p>
                <div className="feature-footer">
                  <span className="feature-action-link">
                    {card.actionLabel} <span className="action-arrow">→</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
