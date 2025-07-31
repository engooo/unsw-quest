// User list item used in the share task modal.
// Displays user avatar, name, and a button to remove the user from the list.
// Allows for suggested users to be displayed differently
// with a "Select" label instead of a remove button).

import { Avatar, AvatarFallbackText, AvatarImage } from '@/components/ui/avatar';
import { HStack } from '@/components/ui/hstack';
import { CloseIcon, Icon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { getUserAvatarUrl, getUserName } from '@/services/userService';
import React, { useEffect, useState } from 'react';

interface ListMemberProps {
  memberId: string;
  onRemove: () => void;
  type: ListMemberType;
}

export enum ListMemberType {
  ADD,
  REMOVE,
  NONE,
}

const ListMember: React.FC<ListMemberProps> = ({ memberId, onRemove, type }) => {
  const [name, setName] = useState<string | undefined>(undefined);
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    getUserAvatarUrl(memberId).then((url: string | undefined) => setAvatarUrl(url));
    getUserName(memberId).then((name: string | undefined) => setName(name));
  });

  if (!name) return undefined;

  const determineLabel = (type: ListMemberType) => {
    switch (type) {
      case ListMemberType.ADD:
        return <Text size="sm">Select</Text>;
      case ListMemberType.REMOVE:
        return (
          <Pressable onPress={onRemove}>
            <Icon as={CloseIcon} size="md" className="stroke-background-400" />
          </Pressable>
        );
      case ListMemberType.NONE:
        return <></>;
      default:
        return undefined;
    }
  };

  return (
    <HStack className="items-center justify-between p-3 h-16 flex-shrink-0">
      <HStack className="items-center gap-2 flex-1">
        <Avatar size="sm">
          <AvatarFallbackText>{name}</AvatarFallbackText>
          {/* TODO: Check if this is dangerous. Error squiggle but it works */}
          <AvatarImage source={{ uri: avatarUrl }} />
        </Avatar>
        <Text className="flex-1">{name}</Text>
        {determineLabel(type)}
      </HStack>
    </HStack>
  );
};

export default ListMember;
