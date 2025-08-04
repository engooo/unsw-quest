import { Avatar, AvatarFallbackText } from '@/components/ui/avatar';
import { Image } from 'expo-image';
import React from 'react';

interface QuestAvatarProps {
  username: string;
  avatarUrl?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
}

const QuestAvatar: React.FC<QuestAvatarProps> = ({
  username,
  avatarUrl,
  size = "md"
}) => {
  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'xs':
        return 'w-6 h-6 rounded-full';
      case 'sm':
        return 'w-8 h-8 rounded-full';
      case 'md':
        return 'w-12 h-12 rounded-full';
      case 'lg':
        return 'w-16 h-16 rounded-full';
      case 'xl':
        return 'w-20 h-20 rounded-full';
      case '2xl':
        return 'w-24 h-24 rounded-full';
      default:
        return 'w-12 h-12 rounded-full';
    }
  };

  return (
    <Avatar size={size}>
        {avatarUrl ? (
            <Image
                source={{ uri: avatarUrl }}
                className={getSizeClasses(size)}
                cachePolicy="memory-disk"
                contentFit="cover"
            />
        ) : (
            <AvatarFallbackText>{username}</AvatarFallbackText>
        )}
    </Avatar>
  );
};

export default QuestAvatar;
