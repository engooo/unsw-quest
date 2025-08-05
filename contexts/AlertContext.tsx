import React, { createContext, ReactNode, useState } from 'react';

const ALERT_DURATION_MS = 5000;

export interface AlertItem {
  id: string;
  type: 'success' | 'error';
  message: string;
  dismissible?: boolean;
  duration?: number;
}

interface AlertContextType {
  alerts: AlertItem[];
  showAlert: (alert: Omit<AlertItem, 'id'>) => void;
  showSuccess: (message: string, options?: { dismissible?: boolean; duration?: number }) => void;
  showError: (message: string, options?: { dismissible?: boolean; duration?: number }) => void;
  dismissAlert: (id: string) => void;
  clearAllAlerts: () => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export { AlertContext };

interface AlertProviderProps {
  children: ReactNode;
}

export const AlertProvider: React.FC<AlertProviderProps> = ({ children }) => {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  const generateId = () => `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  const showAlert = (alertData: Omit<AlertItem, 'id'>) => {
    const id = generateId();
    const newAlert: AlertItem = {
      id,
      dismissible: true,
      duration: ALERT_DURATION_MS,
      ...alertData,
    };

    setAlerts(prev => [...prev, newAlert]);
  };

  const showSuccess = (message: string, options?: { dismissible?: boolean; duration?: number }) => {
    showAlert({
      type: 'success',
      message,
      dismissible: options?.dismissible ?? true,
      duration: options?.duration ?? ALERT_DURATION_MS,
    });
  };

  const showError = (message: string, options?: { dismissible?: boolean; duration?: number }) => {
    showAlert({
      type: 'error',
      message,
      dismissible: options?.dismissible ?? true,
      duration: options?.duration ?? ALERT_DURATION_MS,
    });
  };

  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
  };

  const value: AlertContextType = {
    alerts,
    showAlert,
    showSuccess,
    showError,
    dismissAlert,
    clearAllAlerts,
  };

  return (
    <AlertContext.Provider value={value}>
      {children}
    </AlertContext.Provider>
  );
};
