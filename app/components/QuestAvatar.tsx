import { Avatar, AvatarFallbackText } from '@/components/ui/avatar';
import { Image } from 'expo-image';
import React from 'react';
import { View } from 'react-native';

interface QuestAvatarProps {
    username: string;
    avatarUrl?: string;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
    className?: string;
}

const QuestAvatar: React.FC<QuestAvatarProps> = ({
    username,
    avatarUrl,
    size = "md",
    className = '',
}) => {
  return (
    <Avatar size={size} className={className}>
      <AvatarFallbackText>{username}</AvatarFallbackText>
      {avatarUrl && (
        <View className="absolute inset-0">
          <Image
            source={{ uri: avatarUrl }}
            /* expo Image is used for better caching and performance. It is not compatible with nativeWind */
            style={{ width: '100%', height: '100%', borderRadius: 9999 }}
            cachePolicy="memory-disk"
            contentFit="cover"
            transition={200}
            placeholder={{ blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
          />
        </View>
      )}
    </Avatar>
  );
};

export default QuestAvatar;
