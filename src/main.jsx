import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './core/styles/style.css';
import './features/main-pages/home/styles/home.css';
import './features/wellness/styles/wellness.css';
import './features/food-library/styles/food.css';
import './core/styles/calculator.css';
import './features/daily-food-log/styles/foodLog.css';
import './features/weight-history/styles/history.css';
import './features/health-guide/styles/guide.css';
import './features/diet-habits/styles/dietHabits.css';
import './features/main-pages/styles/auth.css';
import './features/main-pages/profile/styles/profile.css';

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
