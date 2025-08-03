import { VStack } from '@/components/ui/vstack';
import { useAlerts } from '@/hooks/useAlerts';
import React from 'react';
import { View } from 'react-native';
import AnimatedAlert from './AnimatedAlert';

const AlertContainer: React.FC = () => {
  const { alerts, dismissAlert } = useAlerts();

  if (alerts.length === 0) {
    return null;
  }

  return (
    <View className="absolute top-0 left-0 right-0 z-50 px-4 pt-2" style={{ paddingTop: 50 }}>
      <VStack className="gap-2">
        {alerts.map((alert) => (
          <AnimatedAlert
            key={alert.id}
            alert={alert}
            onDismiss={dismissAlert}
          />
        ))}
      </VStack>
    </View>
  );
};

export default AlertContainer;
