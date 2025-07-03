import React from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { getDueDate } from "@/app/components/FormatDueDate";

export interface PendingTasksProps {
  title: string;
  timeStamp: Date;
  points: number | undefined;
}

export const TaskCard: React.FC<PendingTasksProps> = ({
  title,
  timeStamp,
  points
}) => {
  
  return (
    <Box className="w-full bg-gray-50 rounded-2xl px-3 py-1 pt-3 pb-3 justify-center shadow-sm">
      <VStack space="xs" className="flex-1 items-left"> 
        <HStack className="justify-between">
          
          <Text size='md' className="text-typography-900 font-bold">{title}</Text>
          {(points !== null && points !== undefined) && <Text>+{points} QP</Text>}
        </HStack>

        <Text 
          size="sm"
          className={`${
            timeStamp.getTime() < Date.now() ? "text-red-500" : ""
          }`}
        >
          {getDueDate(timeStamp)}
        </Text>

      </VStack>
    </Box>
  );
}