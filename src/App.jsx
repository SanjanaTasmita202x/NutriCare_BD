import { useCallback, useEffect, useRef, useState } from 'react';
import { AuthProvider, useAuth } from './core/context/AuthContext.jsx';
import { AppDataProvider } from './core/context/AppDataContext.jsx';
import SplashScreen from './core/components/SplashScreen.jsx';
import HomeView from './features/main-pages/home/HomeView.jsx';
import LoginView from './features/main-pages/sign-in/LoginView.jsx';
import SignupView from './features/main-pages/sign-up/SignupView.jsx';
import ProfileView from './features/main-pages/profile/ProfileView.jsx';
import FoodLibraryView from './features/food-library/components/FoodLibraryView.jsx';
import BmiCalculatorView from './features/bmi/components/BmiCalculatorView.jsx';
import BmrCalculatorView from './features/bmr/components/BmrCalculatorView.jsx';
import HealthGuideView from './features/health-guide/components/HealthGuideView.jsx';
import DietHabitsView from './features/diet-habits/components/DietHabitsView.jsx';
import DailyFoodLogView from './features/daily-food-log/components/DailyFoodLogView.jsx';
import WeightHistoryView from './features/weight-history/components/WeightHistoryView.jsx';
import DietPlannerView from './features/diet-planner/components/DietPlannerView.jsx';

/**
 * NutriCare BD — Standalone Router (Home, Sign In, Sign Up, Profile, Food Library, BMI, Health Guide)
 */
function AppContent() {
  const { clearAuthMessages } = useAuth();

  const [activeView, setActiveView] = useState('home-screen');
  const [splashVisible, setSplashVisible] = useState(true);
  const [splashFading, setSplashFading] = useState(false);

  const fadeTimerRef = useRef(null);
  const autoDismissRef = useRef(null);

  const dismissSplash = useCallback(() => {
    if (fadeTimerRef.current) return;
    setSplashFading(true);
    fadeTimerRef.current = setTimeout(() => {
      setSplashVisible(false);
    }, 500);
  }, []);

  useEffect(() => {
    autoDismissRef.current = setTimeout(() => {
      dismissSplash();
    }, 3000);

    return () => {
      if (autoDismissRef.current) clearTimeout(autoDismissRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [dismissSplash]);

  const navigate = useCallback(
    (targetViewId, options = {}) => {
      if (
        (targetViewId === 'login-screen' || targetViewId === 'signup-screen') &&
        !options.preserveNotice
      ) {
        clearAuthMessages();
      }
      setActiveView(targetViewId);
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
    },
    [clearAuthMessages]
  );

  function renderActiveView() {
    switch (activeView) {
      case 'home-screen':
        return <HomeView activeView={activeView} onNavigate={navigate} />;
      case 'login-screen':
        return <LoginView onNavigate={navigate} />;
      case 'signup-screen':
        return <SignupView onNavigate={navigate} />;
      case 'profile-setup':
        return <ProfileView onNavigate={navigate} />;
      case 'food-library':
        return <FoodLibraryView onNavigate={navigate} />;
      case 'bmi-calculator':
        return <BmiCalculatorView onNavigate={navigate} />;
      case 'bmr-calculator':
        return <BmrCalculatorView onNavigate={navigate} />;
      case 'health-guide':
        return <HealthGuideView onNavigate={navigate} />;
      case 'diet-habits-view':
        return <DietHabitsView onNavigate={navigate} />;
      case 'daily-calorie-log':
        return <DailyFoodLogView onNavigate={navigate} />;
      case 'history-progress':
        return <WeightHistoryView onNavigate={navigate} />;
      case 'diet-planner':
        return <DietPlannerView onNavigate={navigate} />;
      default:
        return <HomeView activeView="home-screen" onNavigate={navigate} />;
    }
  }

  return (
    <>
      <SplashScreen visible={splashVisible} fading={splashFading} onDismiss={dismissSplash} />
      {renderActiveView()}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <AppContent />
      </AppDataProvider>
    </AuthProvider>
  );
}
