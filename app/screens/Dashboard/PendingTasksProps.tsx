import React from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText } from "@/components/ui/button";
import { getDueDate } from "@/app/components/FormatDueDate";

export interface PendingTasksProps {
  title: string;
  tags: string[];
  timeStamp: Date;
  points: number | undefined;
}

export const TaskCard: React.FC<PendingTasksProps> = ({
  title, 
  tags, 
  timeStamp,
  points
}) => {
  
  return (
    <Box className="w-full bg-gray-50 rounded-2xl px-3 py-1 pt-3 pb-3 justify-center shadow-sm">
      <VStack space="sm" className="flex-1 items-left"> 
        <HStack className="justify-between">
          <Text size='xl' className="text-typography-900 font-bold">{title}</Text>
          <Text>+{points} XP</Text>
        </HStack>

        <HStack space="sm">
          {tags.map((tag: string, index: number) => (
            <Box
              key={index}
              className="bg-white border border-gray-600 rounded-full px-3"
            >
              <Text size="sm" >{tag}</Text>
            </Box>
          ))}
        </HStack>

        <Text className="text-typography-1000">{getDueDate(timeStamp)}</Text>
      </VStack>

      <Box className="self-end">
        <Button 
          size="md" 
          className="rounded-lg"
          onPress={() => console.log('Marked Complete')}
        >
          <ButtonText>Mark Complete</ButtonText>
        </Button>
      </Box>
    </Box>
  );
}