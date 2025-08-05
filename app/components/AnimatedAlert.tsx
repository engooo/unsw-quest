import { CloseIcon } from '@/components/ui/icon';
import { AlertItem } from '@/contexts/AlertContext';
import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import QuestAlert from './QuestAlert';

interface AnimatedAlertProps {
  alert: AlertItem;
  onDismiss: (id: string) => void;
}

const AnimatedAlert: React.FC<AnimatedAlertProps> = ({ alert, onDismiss }) => {
  const slideAnim = useRef(new Animated.Value(-100)).current; // Start off-screen (top)
  const opacityAnim = useRef(new Animated.Value(0)).current; // Start transparent
  const scaleAnim = useRef(new Animated.Value(0.8)).current; // Start slightly smaller

  const handleDismiss = useCallback(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Defer the state update to avoid useInsertionEffect error
      setTimeout(() => {
        onDismiss(alert.id);
      }, 0);
    });
  }, [slideAnim, opacityAnim, scaleAnim, onDismiss, alert.id]);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    if (alert.duration && alert.duration > 0) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, alert.duration);

      return () => clearTimeout(timer);
    }
  }, [slideAnim, opacityAnim, scaleAnim, alert.duration, handleDismiss]);

  return (
    <Animated.View
      style={{
        transform: [
          { translateY: slideAnim },
          { scale: scaleAnim }
        ],
        opacity: opacityAnim,
      }}
      className="relative"
    >
      <QuestAlert 
        type={alert.type} 
        message={alert.message} 
        className="pr-10"
      />
      
      {alert.dismissible && (
        <Pressable
          onPress={handleDismiss}
          className="absolute right-2 top-1/2 p-1 rounded-full bg-black/10 min-w-6 min-h-6 justify-center items-center -translate-y-3"
          accessibilityLabel="Dismiss alert"
          accessibilityRole="button"
        >
          <CloseIcon className="w-3 h-3 text-gray-600" />
        </Pressable>
      )}
    </Animated.View>
  );
};

export default AnimatedAlert;
