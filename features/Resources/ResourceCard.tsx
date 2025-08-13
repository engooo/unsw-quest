import { useThemeScheme } from '@/hooks/useThemeScheme';
import { ResourceCardProps, ResourceCategory } from '@/types/ResourceCardProps';
import { Phone } from 'lucide-react-native';
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';
import { ReadMoreText } from './ReadMoreText';

export const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  description,
  link,
  category,
  phone,
}) => {
  const { colors } = useThemeScheme();

  const getCategoryInfo = (category: ResourceCategory) => {
    switch (category) {
      case ResourceCategory.Study:
        return { label: 'Study Help', color: 'bg-blue-100 text-blue-700 border-blue-200' };
      case ResourceCategory.Wellbeing:
        return {
          label: 'Wellbeing Support',
          color: 'bg-green-100 text-green-700 border-green-200',
        };
      case ResourceCategory.Career:
        return { label: 'Career Advice', color: 'bg-purple-100 text-purple-700 border-purple-200' };
      default:
        return { label: 'General', color: 'bg-gray-100 text-gray-700 border-gray-200' };
    }
  };

  const categoryInfo = getCategoryInfo(category);

  return (
    <View className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
      <View className="space-y-4">
        <View className="space-y-3">
          <View className="flex-row items-center justify-between">
            <Text className="text-xl font-bold text-gray-800 tracking-tight leading-6 flex-1 pr-3">
              {title}
            </Text>
            <View className={`px-3 py-1.5 rounded-full border ${categoryInfo.color}`}>
              <Text className="text-xs font-semibold tracking-wide">{categoryInfo.label}</Text>
            </View>
          </View>
          <ReadMoreText
            text={description}
            numberOfLines={3}
            className="text-gray-600 text-base leading-6 font-medium"
          />
        </View>

        <View className="flex-row justify-end space-x-3 pt-2 gap-2">
          {phone && phone.trim() !== '' && (
            <TouchableOpacity
              className="rounded-xl px-4 py-3 flex-row items-center shadow-sm border"
              style={{
                backgroundColor: colors.alternateLight,
                borderColor: colors.alternate,
              }}
              onPress={() => {
                Linking.openURL(`tel:${phone}`);
              }}
            >
              <Phone size={18} color={colors.alternate} />
            </TouchableOpacity>
          )}

          {link && link.trim() !== '' && (
            <TouchableOpacity
              className="rounded-xl px-5 py-3 flex-row items-center space-x-2 shadow-lg"
              style={{
                backgroundColor: colors.alternate,
              }}
              onPress={() => {
                Linking.openURL(link);
              }}
            >
              <Text className="text-white font-semibold text-sm tracking-wide">
                Access Resource
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};
