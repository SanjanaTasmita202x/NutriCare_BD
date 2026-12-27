import { useEffect, useRef, useState } from 'react';
import { useAppData } from '../../../core/context/AppDataContext.jsx';
import { HERO_SALAD_BOWL_SRC } from './data/heroImage.js';
import DashboardNav from '../components/DashboardNav.jsx';

const FEATURE_CARDS = [
  {
    viewId: 'food-library',
    icon: '🥗',
    iconTone: 'olive',
    badge: 'Bangladeshi & Global',
    title: 'Food Library',
    desc: 'Explore foods and their calorie information with authentic local recipes.',
    actionLabel: 'Explore Foods',
  },
  {
    viewId: 'bmi-calculator',
    icon: '⚖️',
    iconTone: 'moss',
    badge: 'Body Composition',
    title: 'BMI Calculator',
    desc: 'Calculate your Body Mass Index and identify your healthy weight range.',
    actionLabel: 'Calculate BMI',
  },
  {
    viewId: 'bmr-calculator',
    icon: '🔥',
    iconTone: 'terracotta',
    badge: 'Energy Balance',
    title: 'BMR Calculator',
    desc: 'Calculate your Basal Metabolic Rate and personalize daily calorie targets.',
    actionLabel: 'Calculate BMR',
  },
  {
    viewId: 'health-guide',
    icon: '🩺',
    iconTone: 'olive',
    badge: 'Condition Care',
    title: 'Health Food Guide',
    desc: 'Explore dietary guidelines for diabetes, cholesterol, and uric acid management.',
    actionLabel: 'View Guidelines',
  },
  {
    viewId: 'diet-habits-view',
    icon: '🥑',
    iconTone: 'moss',
    badge: 'Healthy Habits',
    title: 'Diet-Friendly Food Habits',
    desc: 'Discover suitable food habits and portion tips for your specific wellness goals.',
    actionLabel: 'Discover Habits',
  },
  {
    viewId: 'daily-calorie-log',
    icon: '📝',
    iconTone: 'terracotta',
    badge: 'Daily Tracker',
    title: 'Daily Food Log',
    desc: 'Track daily food consumption and calorie intake across all meals.',
    actionLabel: 'Log Meals',
  },
  {
    viewId: 'history-progress',
    icon: '📈',
    iconTone: 'olive',
    badge: 'Visual Trends',
    title: 'History & Weight Progress',
    desc: 'View previous food records, log history, and visualize weight changes over time.',
    actionLabel: 'View History',
  },
  {
    viewId: 'diet-planner',
    icon: '📋',
    iconTone: 'earth',
    badge: 'Meal Planning',
    title: 'Personalized Diet Plan',
    desc: 'Plan balanced meals using your available Bangladeshi pantry ingredients.',
    actionLabel: 'Plan Meals',
  },
];

const FEATURE_LABELS = {
  'food-library': 'Food Library',
  'bmi-calculator': 'BMI Calculator',
  'bmr-calculator': 'BMR Calculator',
  'health-guide': 'Health Food Guide',
  'diet-habits-view': 'Diet-Friendly Food Habits',
  'daily-calorie-log': 'Daily Food Log',
  'history-progress': 'History & Weight Progress',
  'diet-planner': 'Personalized Diet Plan',
};

const AVAILABLE_VIEWS = new Set([
  'home-screen',
  'login-screen',
  'signup-screen',
  'profile-setup',
  'food-library',
  'bmi-calculator',
  'bmr-calculator',
  'health-guide',
  'diet-habits-view',
  'daily-calorie-log',
  'history-progress',
  'diet-planner',
]);

export default function HomeView({ activeView, onNavigate }) {
  const { dashboardStats } = useAppData();
  const [unavailableMessage, setUnavailableMessage] = useState('');
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const caloriesToday = dashboardStats?.caloriesToday ?? 0;
  const mealCountToday = dashboardStats?.mealCountToday ?? 0;
  const latestWeight = dashboardStats?.latestWeight ?? null;
  const latestWeightDate = dashboardStats?.latestWeightDate ?? null;
  const startingWeight = dashboardStats?.startingWeight ?? null;
  const weightDiff = dashboardStats?.weightDiff ?? null;
  const activeCalorieTarget = dashboardStats?.activeCalorieTarget ?? 0;
  const targetSource = dashboardStats?.targetSource ?? 'bmr';
  const pantryCount = dashboardStats?.pantryCount ?? 0;

  const caloriesSubtext =
    caloriesToday > 0
      ? `${mealCountToday} meal item${mealCountToday === 1 ? '' : 's'} logged today`
      : 'No meals logged yet today';

  let weightDisplay = '--';
  let weightSubtext = 'No weight entries recorded';
  if (latestWeight !== null && !isNaN(latestWeight)) {
    weightDisplay = latestWeight.toFixed(1);
    if (weightDiff !== null && startingWeight !== null) {
      const diffFixed = weightDiff.toFixed(1);
      const sign = weightDiff > 0 ? '+' : '';
      weightSubtext = `${sign}${diffFixed} kg from starting ${startingWeight} kg`;
    } else if (latestWeightDate) {
      weightSubtext = `Recorded on ${latestWeightDate}`;
    }
  }

  const targetDisplay =
    activeCalorieTarget && activeCalorieTarget > 0
      ? Math.round(activeCalorieTarget).toLocaleString()
      : '--';
  const targetSubtext =
    activeCalorieTarget && activeCalorieTarget > 0
      ? `Source: ${targetSource === 'manual' ? 'Manual Target' : 'BMR Calculation'}`
      : 'Calculate your target with BMR';

  const pantrySubtext =
    pantryCount > 0
      ? `${pantryCount} ingredient${pantryCount === 1 ? '' : 's'} available`
      : 'Pantry ready to populate';

  const formattedOverviewDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  function handleFeatureSelect(targetView) {
    if (AVAILABLE_VIEWS.has(targetView)) {
      onNavigate(targetView);
      return;
    }

    const label = FEATURE_LABELS[targetView] || 'This feature';
    setUnavailableMessage(
      `${label} is not included in this build yet and will connect here once its module is added.`
    );
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = setTimeout(() => {
      setUnavailableMessage('');
    }, 3500);
  }

  function handleCardKeyDown(event, targetView) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleFeatureSelect(targetView);
    }
  }

  return (
    <div id="home-screen" className="view active">
      <DashboardNav activeView={activeView} onNavigate={onNavigate} />

      <main className="container dashboard-container">
        {/* B. Welcome / Hero Section */}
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
              Your personal nutrition companion. Discover healthier food choices, track your
              nutrition, and build better eating habits.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-hero-primary"
                onClick={() => handleFeatureSelect('food-library')}
              >
                Explore Food Library <span className="btn-arrow">→</span>
              </button>
              <button
                type="button"
                className="btn-hero-secondary"
                onClick={() => handleFeatureSelect('diet-planner')}
              >
                Personalized Diet Plan
              </button>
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

        {unavailableMessage && (
          <div className="planner-status" role="status">
            {unavailableMessage}
          </div>
        )}

        {/* C. Health Overview Section */}
        <section className="health-overview-section" aria-labelledby="overview-heading">
          <div className="section-header-compact">
            <h3 id="overview-heading" className="section-title-clean">
              Today&apos;s Health Overview
            </h3>
            <span className="overview-timestamp" id="overview-date-label">
              Live Tracker • {formattedOverviewDate}
            </span>
          </div>

          <div className="stats-grid">
            {/* Stat 1: Daily Calorie Intake */}
            <div
              className="stat-card"
              onClick={() => handleFeatureSelect('daily-calorie-log')}
              onKeyDown={(e) => handleCardKeyDown(e, 'daily-calorie-log')}
              role="button"
              tabIndex={0}
            >
              <div className="stat-icon-badge olive">
                <span className="stat-icon">🍽️</span>
              </div>
              <div className="stat-info">
                <span className="stat-label">Calories Consumed</span>
                <div className="stat-value-group">
                  <span className="stat-value" id="dash-calories-val">
                    {caloriesToday.toLocaleString()}
                  </span>
                  <span className="stat-unit">kcal</span>
                </div>
                <span className="stat-subtext" id="dash-calories-sub">
                  {caloriesSubtext}
                </span>
              </div>
              <span className="stat-arrow">→</span>
            </div>

            {/* Stat 2: Weight Progress */}
            <div
              className="stat-card"
              onClick={() => handleFeatureSelect('history-progress')}
              onKeyDown={(e) => handleCardKeyDown(e, 'history-progress')}
              role="button"
              tabIndex={0}
            >
              <div className="stat-icon-badge moss">
                <span className="stat-icon">⚖️</span>
              </div>
              <div className="stat-info">
                <span className="stat-label">Weight Progress</span>
                <div className="stat-value-group">
                  <span className="stat-value" id="dash-weight-val">
                    {weightDisplay}
                  </span>
                  <span className="stat-unit">kg</span>
                </div>
                <span className="stat-subtext" id="dash-weight-sub">
                  {weightSubtext}
                </span>
              </div>
              <span className="stat-arrow">→</span>
            </div>

            {/* Stat 3: Daily Target / BMR */}
            <div
              className="stat-card"
              onClick={() => handleFeatureSelect('bmr-calculator')}
              onKeyDown={(e) => handleCardKeyDown(e, 'bmr-calculator')}
              role="button"
              tabIndex={0}
            >
              <div className="stat-icon-badge terracotta">
                <span className="stat-icon">🔥</span>
              </div>
              <div className="stat-info">
                <span className="stat-label">Daily Calorie Target</span>
                <div className="stat-value-group">
                  <span className="stat-value" id="dash-target-val">
                    {targetDisplay}
                  </span>
                  <span className="stat-unit">kcal</span>
                </div>
                <span className="stat-subtext" id="dash-target-sub">
                  {targetSubtext}
                </span>
              </div>
              <span className="stat-arrow">→</span>
            </div>

            {/* Stat 4: Pantry & Meal Prep */}
            <div
              className="stat-card"
              onClick={() => handleFeatureSelect('diet-planner')}
              onKeyDown={(e) => handleCardKeyDown(e, 'diet-planner')}
              role="button"
              tabIndex={0}
            >
              <div className="stat-icon-badge earth">
                <span className="stat-icon">🧺</span>
              </div>
              <div className="stat-info">
                <span className="stat-label">Available Foods</span>
                <div className="stat-value-group">
                  <span className="stat-value" id="dash-pantry-val">
                    {pantryCount}
                  </span>
                  <span className="stat-unit">items</span>
                </div>
                <span className="stat-subtext" id="dash-pantry-sub">
                  {pantrySubtext}
                </span>
              </div>
              <span className="stat-arrow">→</span>
            </div>
          </div>
        </section>

        {/* D. Nutrition Features Section */}
        <section className="features-section" aria-labelledby="features-heading">
          <div className="section-header-features">
            <div>
              <h3 id="features-heading" className="section-title-main">
                Explore Your Nutrition Tools
              </h3>
              <p className="section-desc-main">
                Comprehensive, culturally relevant tools tailored for Bangladeshi dietary wellness.
              </p>
            </div>
          </div>

          <div className="features-grid">
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.viewId}
                className="feature-card"
                onClick={() => handleFeatureSelect(card.viewId)}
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
