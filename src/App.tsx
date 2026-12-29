import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AuthContext';
import { useIsMobile } from './hooks/useMediaQuery';
import { LanguageProvider } from './i18n/LanguageContext';
import { ActivityHistoryPage } from './pages/ActivityHistoryPage';
import { AddCaregiverPage } from './pages/AddCaregiverPage';
import { AdminOverviewPage } from './pages/AdminOverviewPage';
import { AlertDetailsPage } from './pages/AlertDetailsPage';
import { CaregiversPage } from './pages/CaregiversPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { SafetyAlertsPage } from './pages/SafetyAlertsPage';
import { SettingsPage } from './pages/SettingsPage';
import { ThemeProvider } from './theme/ThemeContext';

function RequireRole({ adminOnly = false, children }: { adminOnly?: boolean; children: ReactNode }) {
  const { role } = useApp();
  const location = useLocation();
  if (!role) return <Navigate to="/login" replace state={{ from: location }} />;
  if (adminOnly && role !== 'admin') return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const mobile = useIsMobile();
  return (
    <Routes>
      <Route path="/" element={<LoginPage mobile={mobile} />} />
      <Route path="/login" element={<LoginPage mobile={mobile} />} />
      <Route
        path="/dashboard"
        element={<RequireRole><DashboardPage mobile={mobile} /></RequireRole>}
      />
      <Route
        path="/activity"
        element={<RequireRole><ActivityHistoryPage mobile={mobile} /></RequireRole>}
      />
      <Route
        path="/alerts"
        element={<RequireRole><SafetyAlertsPage mobile={mobile} /></RequireRole>}
      />
      <Route
        path="/alerts/:id"
        element={<RequireRole><AlertDetailsPage mobile={mobile} /></RequireRole>}
      />
      <Route
        path="/admin"
        element={<RequireRole adminOnly><AdminOverviewPage mobile={mobile} /></RequireRole>}
      />
      <Route
        path="/admin/caregivers"
        element={<RequireRole adminOnly><CaregiversPage mobile={mobile} /></RequireRole>}
      />
      <Route
        path="/admin/caregivers/new"
        element={<RequireRole adminOnly><AddCaregiverPage mobile={mobile} /></RequireRole>}
      />
      <Route
        path="/settings"
        element={<RequireRole><SettingsPage mobile={mobile} /></RequireRole>}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AppProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
