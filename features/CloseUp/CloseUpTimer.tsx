import { Text } from '@/components/library/ui/text';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

interface CloseUpTimerProps {
  roundEnd: Date | undefined;
  isCompleted?: boolean;
}

const CloseUpTimer = ({ roundEnd, isCompleted = false }: CloseUpTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<string>('--h --m --s');

  useEffect(() => {
    const calculateTimeLeft = () => {
      if (!roundEnd) return;

      const now = new Date();
      const timeDiff = roundEnd.getTime() - now.getTime();

      if (timeDiff <= 0) {
        setTimeLeft('00h 00m 00s');
        return;
      }

      const hours = Math.floor(timeDiff / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };

    // Calculate initial time
    calculateTimeLeft();

    // Update every second
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [roundEnd]);

  return (
    <View className="mx-4 mb-6">
      <Text className="text-center text-white text-2xl font-light">
        {isCompleted ? 'Next round in' : 'Time left'}: {timeLeft}
      </Text>
      <View className="w-16 h-0.5 bg-white/30 mx-auto mt-2"></View>
    </View>
  );
};

export default CloseUpTimer;
