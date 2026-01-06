import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { StoreProvider } from './contexts/StoreContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './layouts/AppLayout';
import Login from './views/Login';
import Register from './views/Register';
import Dashboard from './views/Dashboard';
import ProjectDetail from './views/ProjectDetail';
import CreateProject from './views/CreateProject';
import RemindersView from './views/RemindersView';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <StoreProvider>
          <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="/new" element={<CreateProject />} />
              <Route path="/reminders" element={<RemindersView />} />
            </Route>
          </Route>
        </Routes>
        </StoreProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
