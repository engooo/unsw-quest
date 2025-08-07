import React from 'react';
import { Linking } from 'react-native';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Button, ButtonText } from '@/components/ui/button';
import { clsx } from 'clsx';
import { ResourceCardProps, selectResourceCategory } from '@/types/ResourceCardProps';
import { ReadMoreText } from './ReadMoreText';
import { Phone } from 'lucide-react-native';

export const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  description,
  link,
  category,
  phone,
}) => (
  <Box
    className={clsx(
      'w-full rounded-xl p-4 shadow-sm items-center justify-center',
      selectResourceCategory(category),
    )}
  >
    <VStack space="md">
      <VStack space="sm">
        <Text size="xl" className="text-typography-900 font-extrabold">
          {title}
        </Text>
        <ReadMoreText
          text={description}
          numberOfLines={2}
          className="text-typography-900 text-md"
        />
      </VStack>

      <HStack space="xs" className="justify-end">
        {phone && phone.trim() !== '' && (
          <Button
            size="md"
            variant="outline"
            className="rounded-lg"
            onPress={() => {
              Linking.openURL(`tel:${phone}`);
            }}
          >
            <Phone size={20} color="#000" />
          </Button>
        )}

        {link && link.trim() !== '' && (
          <Button
            size="md"
            className="rounded-lg"
            onPress={() => {
              Linking.openURL(link);
            }}
          >
            <ButtonText>Access Resource</ButtonText>
          </Button>
        )}
      </HStack>
    </VStack>
  </Box>
);
