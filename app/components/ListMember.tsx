// User list item used in the share task modal.
// Displays user avatar, name, and a button to remove the user from the list.
// Allows for suggested users to be displayed differently
// with a "Select" label instead of a remove button).

import { Avatar, AvatarFallbackText, AvatarImage } from "@/components/ui/avatar";
import { HStack } from "@/components/ui/hstack";
import { CloseIcon, Icon } from "@/components/ui/icon";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { getUserAvatarUrl, getUserName } from "@/services/userService";
import React, { useEffect, useState } from "react";

interface ListMemberProps {
  memberId: string;
  onRemove: () => void;
  suggested?: boolean;
}

const ListMember: React.FC<ListMemberProps> = ({ memberId, onRemove, suggested = false }) => {
  const [name, setName] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    getUserAvatarUrl(memberId).then(url => setAvatarUrl(url));
    getUserName(memberId).then(name => setName(name));
  }, []);

  if (!name) return null;

  return (
    <HStack className="items-center justify-between p-3 h-16 flex-shrink-0">
      <HStack className="items-center gap-2 flex-1">
        <Avatar size="sm">
          <AvatarFallbackText>{name}</AvatarFallbackText>
          {/* TODO: Check if this is dangerous. Error squiggle but it works */}
          <AvatarImage source={{ uri: avatarUrl }} />
        </Avatar>
        <Text className="flex-1">{name}</Text>
        {suggested ?
          <Text size="sm">Select</Text>
          :
          <Pressable onPress={onRemove}>
            <Icon as={CloseIcon} size="md" className="stroke-background-400" />
          </Pressable>
        }
      </HStack>
    </HStack>
  );
};

export default ListMember;
