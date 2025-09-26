import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthPage } from './components/AuthPage';
import { TaskDashboard } from './components/TaskDashboard';

function AppContent() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <TaskDashboard /> : <AuthPage />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;