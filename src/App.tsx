import { useState, Suspense, lazy } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { View } from './components/Sidebar';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

// Lazy load modules for better performance
const Dashboard = lazy(() => import('./modules/Dashboard'));
const Members = lazy(() => import('./modules/Members'));
const Plans = lazy(() => import('./modules/Plans'));
const Payments = lazy(() => import('./modules/Payments'));
const Orders = lazy(() => import('./modules/Orders'));
const Reports = lazy(() => import('./modules/Reports'));
const Settings = lazy(() => import('./modules/Settings'));

function AppContent() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const { toggleTheme } = useTheme();

  // Initialize keyboard shortcuts
  useKeyboardShortcuts(setCurrentView, toggleTheme);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'members': return <Members />;
      case 'plans': return <Plans />;
      case 'payments': return <Payments />;
      case 'orders': return <Orders />;
      case 'reports': return <Reports />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      <Suspense fallback={
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
        </div>
      }>
        {renderView()}
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
