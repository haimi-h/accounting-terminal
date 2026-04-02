import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { AnimatePresence } from 'framer-motion';
import { LedgerProvider } from './context/LedgerContext';
import { UserProvider, useUser } from './context/UserContext';
import './index.css';

import LandingPage from './views/marketing/LandingPage';
import LoginPage from './views/auth/LoginPage';
import DashboardMain from './views/dashboard/DashboardMain';

const App = () => {
  const { user, isLoading } = useUser();
  const [currentView, setCurrentView] = useState<'marketing' | 'auth' | 'dashboard'>('marketing');

  // If user is already logged in (token in localStorage), go straight to dashboard
  useEffect(() => {
    if (!isLoading && user) {
      setCurrentView('dashboard');
    }
  }, [user, isLoading]);

  // Show nothing while checking auth state
  if (isLoading) {
    return (
      <div style={{
        height: '100vh',
        width: '100%',
        background: '#020617',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontFamily: 'Inter, sans-serif',
        fontSize: '14px',
        opacity: 0.5,
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      overflowX: 'hidden',
      background: '#020617',
      position: 'relative'
    }}>
      <AnimatePresence mode="wait">
        {currentView === 'marketing' && (
          <LandingPage key="marketing" onGetStarted={() => setCurrentView('auth')} />
        )}

        {currentView === 'auth' && (
          <LoginPage
            key="auth"
            onLogin={() => setCurrentView('dashboard')}
            onBackToMarketing={() => setCurrentView('marketing')}
          />
        )}

        {currentView === 'dashboard' && user && (
          <DashboardMain key="dashboard" />
        )}

        {/* Redirect to auth if trying to access dashboard without login */}
        {currentView === 'dashboard' && !user && (
          <LoginPage
            key="auth-redirect"
            onLogin={() => setCurrentView('dashboard')}
            onBackToMarketing={() => setCurrentView('marketing')}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const Root = () => (
  <UserProvider>
    <LedgerProvider>
      <App />
    </LedgerProvider>
  </UserProvider>
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);