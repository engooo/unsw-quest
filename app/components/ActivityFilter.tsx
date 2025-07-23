
import { HStack } from "@/components/ui/hstack";
import { 
  Select, 
  SelectBackdrop, 
  SelectContent, 
  SelectDragIndicator,
  SelectDragIndicatorWrapper, 
  SelectIcon, 
  SelectInput, 
  SelectItem, 
  SelectPortal, 
  SelectTrigger 
} from "@/components/ui/select";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { PointActivity } from "@/constants/pointActivity";
import { ChevronDownIcon } from "lucide-react-native";
import React from "react";


export type ActivityFilter = `${PointActivity}`;

interface ActivityFilterProps {
  selectedFilter: ActivityFilter;
  onFilterChange: (filter: ActivityFilter) => void;
  showLabel?: boolean;
}

const ActivityFilterComponent: React.FC<ActivityFilterProps> = ({
  selectedFilter, 
  onFilterChange,
  showLabel,
}) => {

  const activityFilterOptions: ActivityFilter[] = Object.values(PointActivity);

  return (
    <VStack className="mb-4">
        {showLabel && (
            <HStack className="justify-between items-center mb-2">
                <Text className="text-sm text-gray-600">Filter by specific activity:</Text>
            </HStack>
        )}

        <Select
          selectedValue={selectedFilter}
          onValueChange={(value) => onFilterChange(value as ActivityFilter)}
          defaultValue={PointActivity.AllPoints}
        >
          <SelectTrigger className="justify-between">
            <SelectInput className='text-typography-1000' placeholder={PointActivity.AllPoints}/>
            <SelectIcon as={ChevronDownIcon} />
          </SelectTrigger>
          <SelectPortal>
            <SelectBackdrop />
            <SelectContent>
              <SelectDragIndicatorWrapper>
                <SelectDragIndicator />
              </SelectDragIndicatorWrapper>
              {activityFilterOptions.map((option) => (
                <SelectItem key={option} label={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </SelectPortal>
        </Select>
    </VStack>
  );
};

export default ActivityFilterComponent;