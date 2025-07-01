import React, { useState } from "react";
import { Linking} from "react-native";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText } from "@/components/ui/button";

export interface TaskCardProps {
  title: string;
  descrption: string;
  dueDate: Date;
  completed: boolean;
}

export const TaskCard: React.FC<TaskCardProps> = () => {
  return (
    <></>
  );
}