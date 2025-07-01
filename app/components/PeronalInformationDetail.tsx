import React, { useState } from "react";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Calendar, MapPin, UserIcon, MailIcon } from "lucide-react-native";

export const ICON_MAP = {
  MailIcon,
  Calendar,
  MapPin,
  UserIcon
}

export interface PersonalInformationDetailProps {
  icon: keyof typeof ICON_MAP;
  text: string;
  detail: string;
}

const PersonalInformationDetail: React.FC<PersonalInformationDetailProps> = ({ 
  icon, 
  text,
  detail
}) => {
  const IconComponent = ICON_MAP[icon];
  return (
    <HStack space="lg" className="bg-gray-50 rounded-md p-2 items-center">
    {IconComponent && <IconComponent size={18} className="text-gray" />}
    <VStack>
      <Text className="text-md text-typography-900 font-bold dark:text-gray-100">
        {text}
      </Text>
      <Text size="sm">
        {detail}
      </Text>
    </VStack>
  </HStack>
  );
};

export default PersonalInformationDetail;