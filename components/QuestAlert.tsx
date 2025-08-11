import { Alert, AlertIcon, AlertText } from '@/components/library/ui/alert';
import { AlertCircleIcon, StarIcon } from '@/components/library/ui/icon';
import React from 'react';

interface QuestAlertProps {
  type: 'success' | 'error';
  message: string;
  className?: string;
}

const QuestAlert: React.FC<QuestAlertProps> = ({ type, message, className }) => {
  const isSuccess = type === 'success';

  return (
    <Alert
      action={isSuccess ? 'warning' : 'error'}
      variant="solid"
      className={`${className} ${isSuccess ? 'bg-yellow-200' : ''}`}
    >
      <AlertIcon as={isSuccess ? StarIcon : AlertCircleIcon} />
      <AlertText className={isSuccess ? 'text-yellow-600' : ''}>{message}</AlertText>
    </Alert>
  );
};

export default QuestAlert;
