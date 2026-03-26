import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Favorites from './components/Favorites';
import Settings from './components/Settings';
import AppViewer from './components/AppViewer';
import Onboarding from './components/Onboarding';
import Navigation from './components/Navigation';

function AppContent() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('ns_onboarding_seen');
    if (!hasSeenOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  const handleFinishOnboarding = () => {
    localStorage.setItem('ns_onboarding_seen', 'true');
    setShowOnboarding(false);
  };

  return (
    <div className="app-container">
      {showOnboarding ? (
        <Onboarding onFinish={handleFinishOnboarding} />
      ) : (
        <>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/app/:appId" element={<AppViewer />} />
          </Routes>
          <Navigation />
        </>
      )}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem('ns_theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
