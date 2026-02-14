import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AddTaskPage } from './components/AddTaskPage';
import { CalendarPage } from './components/CalendarPage';
import { WeeklyPlanPage } from './components/WeeklyPlanPage';
import { SettingsPage } from './components/SettingsPage';

type Page = 'login' | 'signup' | 'dashboard' | 'add-task' | 'calendar' | 'weekly-plan' | 'settings';

function AppContent() {
  const { isAuthenticated } = useApp();
  const [currentPage, setCurrentPage] = useState<Page>('login');

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  if (!isAuthenticated) {
    if (currentPage === 'signup') {
      return <SignUpPage onNavigateToLogin={() => handleNavigate('login')} />;
    }
    return <LoginPage onNavigateToSignup={() => handleNavigate('signup')} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={(page: any) => handleNavigate(page as Page)} />

      {currentPage === 'dashboard' && <Dashboard onNavigate={(page: any) => handleNavigate(page as Page)} />}
      {currentPage === 'add-task' && <AddTaskPage onNavigate={(page: any) => handleNavigate(page as Page)} />}
      {currentPage === 'calendar' && <CalendarPage />}
      {currentPage === 'weekly-plan' && <WeeklyPlanPage />}
      {currentPage === 'settings' && <SettingsPage />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
