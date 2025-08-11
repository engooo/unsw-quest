import { Alert, AlertIcon, AlertText } from '@/components/library/ui/alert';
import { AlertCircleIcon, StarIcon } from '@/components/library/ui/icon';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import React from 'react';

interface QuestAlertProps {
  type: 'success' | 'error';
  message: string;
  className?: string;
}

const QuestAlert: React.FC<QuestAlertProps> = ({ type, message, className = '' }) => {
  const isSuccess = type === 'success';
  const { colors } = useThemeScheme();

  return (
    <Alert
      action={isSuccess ? 'warning' : 'error'}
      variant="solid"
      className={className}
      style={{
        backgroundColor: isSuccess ? colors.secondary : colors.errorBackground,
      }}
    >
      <AlertIcon
        as={isSuccess ? StarIcon : AlertCircleIcon}
        style={{
          color: isSuccess ? colors.accent : colors.error,
        }}
      />
      <AlertText
        style={{
          color: isSuccess ? colors.accent : colors.error,
        }}
      >
        {message}
      </AlertText>
    </Alert>
  );
};

export default QuestAlert;
