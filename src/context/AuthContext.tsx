import { createContext, useContext, useState, type ReactNode } from 'react';
import { ALERT_ROWS, CAREGIVERS, type Caregiver, type Role } from '../data/mockData';

type DashboardState = 'live' | 'fall' | 'offline';

interface AppContextValue {
  role: Role | null;
  signIn: (role: Role) => void;
  signOut: () => void;
  dashboardState: DashboardState;
  setDashboardState: (state: DashboardState) => void;
  systemOnline: boolean;
  setSystemOnline: (online: boolean) => void;
  caregivers: Caregiver[];
  addCaregiver: (caregiver: Caregiver) => void;
  notificationsPromptDismissed: boolean;
  dismissNotificationsPrompt: () => void;
  alerts: typeof ALERT_ROWS;
}

const AppContext = createContext<AppContextValue | null>(null);

const SESSION_KEY = 'zill-role';

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    return saved === 'caregiver' || saved === 'admin' ? saved : null;
  });
  const [dashboardState, setDashboardState] = useState<DashboardState>('live');
  const [systemOnline, setSystemOnlineState] = useState(true);
  const [caregivers, setCaregivers] = useState<Caregiver[]>(CAREGIVERS);
  const [notificationsPromptDismissed, setNotificationsPromptDismissed] = useState(false);

  const signIn = (nextRole: Role) => {
    sessionStorage.setItem(SESSION_KEY, nextRole);
    setRole(nextRole);
  };

  const signOut = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setRole(null);
  };

  const setSystemOnline = (online: boolean) => {
    setSystemOnlineState(online);
    setDashboardState(online ? 'live' : 'offline');
  };

  const addCaregiver = (caregiver: Caregiver) => {
    setCaregivers((prev) => [caregiver, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        signIn,
        signOut,
        dashboardState,
        setDashboardState,
        systemOnline,
        setSystemOnline,
        caregivers,
        addCaregiver,
        notificationsPromptDismissed,
        dismissNotificationsPrompt: () => setNotificationsPromptDismissed(true),
        alerts: ALERT_ROWS,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
