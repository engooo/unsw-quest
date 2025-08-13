import { Heading } from '@/components/library/ui/heading';
import { Text } from '@/components/library/ui/text';
import { BadgeType } from '@/config/badges';
import LocationData from '@/constants/LocationData';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import { Modal, TouchableOpacity, View } from 'react-native';

interface RewardModalProps {
  showRewardModal: boolean;
  setShowRewardModal: (show: boolean) => void;
  rewardData: {
    location: LocationData;
    points: number;
    isAllUnlocked?: boolean;
    basePoints?: number;
    bonusPoints?: number;
  } | null;
}

const RewardModal = ({ showRewardModal, setShowRewardModal, rewardData }: RewardModalProps) => {
  const { colors } = useThemeScheme();

  return (
    <Modal
      visible={showRewardModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowRewardModal(false)}
    >
      <View className="flex-1 bg-black/50 justify-center items-center px-4">
        <View className="bg-white rounded-3xl p-8 w-full max-w-sm items-center shadow-xl">
          <View className="w-20 h-20 bg-green-100 rounded-full items-center justify-center mb-6">
            <Text className="text-4xl">🎉</Text>
          </View>
          <Heading className="text-2xl font-bold text-gray-800 text-center mb-2">
            {rewardData?.isAllUnlocked ? 'All Buildings Unlocked!' : 'Building Unlocked!'}
          </Heading>
          <Text className="text-lg font-semibold text-blue-600 text-center mb-4">
            {rewardData?.location.name}
          </Text>
          {rewardData?.isAllUnlocked && (
            <View className="bg-purple-50 rounded-xl p-4 mb-4 w-full border border-purple-200">
              <Text className="text-center text-purple-800 font-bold text-lg mb-1">
                🏆 Badge Earned!
              </Text>
              <Text className="text-center text-purple-600 font-semibold">
                {BadgeType.ChristopherColombo}
              </Text>
              <Text className="text-center text-purple-500 text-sm mt-1">
                Discovered all locations
              </Text>
            </View>
          )}
          <View
            className="rounded-xl p-4 mb-6 w-full"
            style={{ backgroundColor: colors.secondary }}
          >
            <Text className="text-center text-gray-700 text-base mb-2">Points Earned:</Text>
            {rewardData?.isAllUnlocked ? (
              <View>
                <Text className="text-center font-semibold" style={{ color: colors.accent }}>
                  Building unlock: +{rewardData.basePoints}
                </Text>
                <Text className="text-center font-semibold" style={{ color: colors.accent }}>
                  Completion bonus: +{rewardData.bonusPoints}
                </Text>
                <View className="border-t mt-2 pt-2" style={{ borderColor: colors.primary }}>
                  <Text className="text-center text-3xl font-bold" style={{ color: colors.accent }}>
                    +{rewardData.points} Total
                  </Text>
                </View>
              </View>
            ) : (
              <Text className="text-center text-3xl font-bold" style={{ color: colors.accent }}>
                +{rewardData?.points}
              </Text>
            )}
          </View>
          <TouchableOpacity
            onPress={() => setShowRewardModal(false)}
            className="bg-blue-500 rounded-xl py-4 px-8 w-full"
          >
            <Text className="text-white font-semibold text-center text-lg">Collect</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default RewardModal;
