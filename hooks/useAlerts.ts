import { AlertContext } from '@/contexts/AlertContext';
import { useContext } from 'react';

export const useAlerts = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlerts must be used within an AlertProvider');
  }
  return context;
};
