import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";

export type TimeFilter = 'Daily' | 'Weekly' | 'Term' | 'All-Time';

interface TimeFilterProps {
    selectedFilter: TimeFilter;
    onFilterChange: (filter: TimeFilter) => void;
    showLabel?: boolean;
}

const TimeFilterComponent: React.FC<TimeFilterProps> = ({ 
    selectedFilter, 
    onFilterChange, 
    showLabel = true 
}) => {
    const timeFilterOptions: TimeFilter[] = ['Daily', 'Weekly', 'Term', 'All-Time'];

    return (
        <VStack className="mb-4">
            {showLabel && (
                <HStack className="justify-between items-center mb-2">
                    <Text className="text-sm text-gray-600">Filter by time period:</Text>
                    <Text className="text-sm font-semibold text-blue-600">{selectedFilter}</Text>
                </HStack>
            )}
            <HStack className="space-x-2">
                {timeFilterOptions.map((option) => (
                    <Button
                        key={option}
                        size="sm"
                        variant={selectedFilter === option ? "solid" : "outline"}
                        action={selectedFilter === option ? "primary" : "secondary"}
                        onPress={() => onFilterChange(option)}
                        className="flex-1"
                    >
                        <ButtonText className="text-xs">{option}</ButtonText>
                    </Button>
                ))}
            </HStack>
        </VStack>
    );
};

export default TimeFilterComponent;
