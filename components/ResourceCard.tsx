import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { ResourceCardProps, ResourceCategory } from '@/types/ResourceCardProps';
import { ReadMoreText } from './ReadMoreText';
import { Phone, ExternalLink } from 'lucide-react-native';

export const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  description,
  link,
  category,
  phone,
}) => {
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
    <View className="bg-white/95 rounded-2xl p-6 shadow-lg border border-white/80 backdrop-blur-sm">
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
              className="bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3 flex-row items-center shadow-sm"
              onPress={() => {
                Linking.openURL(`tel:${phone}`);
              }}
            >
              <Phone size={18} color="#4F46E5" />
            </TouchableOpacity>
          )}

          {link && link.trim() !== '' && (
            <TouchableOpacity
              className="bg-indigo-600 rounded-xl px-5 py-3 flex-row items-center space-x-2 shadow-lg shadow-indigo-600/25"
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
