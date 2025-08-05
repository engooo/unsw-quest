import React, { useState } from 'react';
import { Platform, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from '@/components/ui/modal';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicatorWrapper,
  SelectDragIndicator,
  SelectItem,
} from '@/components/ui/select';
import { Icon } from '@/components/ui/icon';
import { ChevronDownIcon, XIcon, CalendarIcon, ClockIcon } from 'lucide-react-native';
import { Event } from '@/types/Event';
import { College } from '@/types/College';
import { collegeList } from '@/constants/CollegeList';
import { createEvent } from '@/services/eventService';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEventCreated: () => void;
  userCollege?: College;
}

const CreateEventModal: React.FC<CreateEventModalProps> = ({
  isOpen,
  onClose,
  onEventCreated,
  userCollege,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    tags: '',
    college: userCollege || '',
    reward: '',
  });
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Event title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    const now = new Date();
    if (selectedDate <= now) {
      newErrors.datetime = 'Event date and time must be in the future';
    }

    if (!formData.tags.trim()) {
      newErrors.tags = 'At least one tag is required';
    }

    if (!formData.college.trim()) {
      newErrors.college = 'College selection is required';
    }

    if (!formData.reward.trim()) {
      newErrors.reward = 'Quest rewards are required';
    } else if (isNaN(Number(formData.reward)) || Number(formData.reward) <= 0) {
      newErrors.reward = 'Quest rewards must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const tags = formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

      const newEvent: Event = {
        title: formData.title,
        description: formData.description,
        location: formData.location,
        date: selectedDate,
        members: [],
        tags,
        reward: Number(formData.reward),
        college: formData.college as College,
      };

      await createEvent(newEvent);
      onEventCreated();
      handleClose();
    } catch (error) {
      console.error('Error creating event:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      location: '',
      tags: '',
      college: userCollege || '',
      reward: '',
    });
    setSelectedDate(new Date());
    setShowDatePicker(false);
    setShowTimePicker(false);
    setErrors({});
    setIsSubmitting(false);
    onClose();
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setSelectedDate(selectedDate);
      if (errors.datetime) {
        setErrors((prev) => ({ ...prev, datetime: '' }));
      }
    }
  };

  const handleTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      const newDateTime = new Date(selectedDate);
      newDateTime.setHours(selectedTime.getHours());
      newDateTime.setMinutes(selectedTime.getMinutes());
      setSelectedDate(newDateTime);
      if (errors.datetime) {
        setErrors((prev) => ({ ...prev, datetime: '' }));
      }
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-AU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-AU', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <ModalBackdrop />
      <ModalContent className="bg-white">
        <ModalHeader className="border-b border-gray-200">
          <Text className="text-xl font-bold text-gray-900">Create Event</Text>
          <ModalCloseButton onPress={handleClose}>
            <Icon as={XIcon} className="w-4 h-4" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody className="p-6">
          <VStack className="gap-4">
            <VStack className="gap-2">
              <Text className="text-sm font-medium text-gray-700">Event Title *</Text>
              <Input className={`border ${errors.title ? 'border-red-500' : 'border-gray-300'}`}>
                <InputField
                  placeholder="Enter event title"
                  value={formData.title}
                  onChangeText={(value) => updateFormData('title', value)}
                />
              </Input>
              {errors.title && <Text className="text-sm text-red-500">{errors.title}</Text>}
            </VStack>

            <VStack className="gap-2">
              <Text className="text-sm font-medium text-gray-700">Date & Time *</Text>
              <HStack className="gap-4">
                <VStack className="gap-2 flex-1">
                  <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                    <Box
                      className={`border ${errors.datetime ? 'border-red-500' : 'border-gray-300'} rounded-md p-3 bg-white flex-row items-center justify-between`}
                    >
                      <Text className="text-gray-700">{formatDate(selectedDate)}</Text>
                      <Icon as={CalendarIcon} className="w-4 h-4 text-gray-500" />
                    </Box>
                  </TouchableOpacity>
                </VStack>

                <VStack className="gap-2 flex-1">
                  <TouchableOpacity onPress={() => setShowTimePicker(true)}>
                    <Box
                      className={`border ${errors.datetime ? 'border-red-500' : 'border-gray-300'} rounded-md p-3 bg-white flex-row items-center justify-between`}
                    >
                      <Text className="text-gray-700">{formatTime(selectedDate)}</Text>
                      <Icon as={ClockIcon} className="w-4 h-4 text-gray-500" />
                    </Box>
                  </TouchableOpacity>
                </VStack>
              </HStack>
              {errors.datetime && <Text className="text-sm text-red-500">{errors.datetime}</Text>}
            </VStack>

            {showDatePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleDateChange}
                minimumDate={new Date()}
              />
            )}

            {showTimePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="time"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleTimeChange}
              />
            )}

            <VStack className="gap-2">
              <Text className="text-sm font-medium text-gray-700">Description *</Text>
              <Input
                className={`border ${errors.description ? 'border-red-500' : 'border-gray-300'}`}
              >
                <InputField
                  placeholder="Enter event description"
                  value={formData.description}
                  onChangeText={(value) => updateFormData('description', value)}
                  multiline
                  numberOfLines={3}
                />
              </Input>
              {errors.description && (
                <Text className="text-sm text-red-500">{errors.description}</Text>
              )}
            </VStack>

            <VStack className="gap-2">
              <Text className="text-sm font-medium text-gray-700">Tags *</Text>
              <Input className={`border ${errors.tags ? 'border-red-500' : 'border-gray-300'}`}>
                <InputField
                  placeholder="Enter tags separated by commas"
                  value={formData.tags}
                  onChangeText={(value) => updateFormData('tags', value)}
                />
              </Input>
              {errors.tags && <Text className="text-sm text-red-500">{errors.tags}</Text>}
            </VStack>

            <VStack className="gap-2">
              <Text className="text-sm font-medium text-gray-700">Location *</Text>
              <Input className={`border ${errors.location ? 'border-red-500' : 'border-gray-300'}`}>
                <InputField
                  placeholder="Enter event location"
                  value={formData.location}
                  onChangeText={(value) => updateFormData('location', value)}
                />
              </Input>
              {errors.location && <Text className="text-sm text-red-500">{errors.location}</Text>}
            </VStack>

            <VStack className="gap-2">
              <Text className="text-sm font-medium text-gray-700">College *</Text>
              <Select
                selectedValue={formData.college}
                onValueChange={(value) => updateFormData('college', value)}
              >
                <SelectTrigger
                  className={`border ${errors.college ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <SelectInput placeholder="Select college" />
                  <SelectIcon className="mr-3">
                    <Icon as={ChevronDownIcon} />
                  </SelectIcon>
                </SelectTrigger>
                <SelectPortal>
                  <SelectBackdrop />
                  <SelectContent>
                    <SelectDragIndicatorWrapper>
                      <SelectDragIndicator />
                    </SelectDragIndicatorWrapper>
                    {collegeList.map((college) => (
                      <SelectItem key={college} label={college} value={college} />
                    ))}
                  </SelectContent>
                </SelectPortal>
              </Select>
              {errors.college && <Text className="text-sm text-red-500">{errors.college}</Text>}
            </VStack>

            <VStack className="gap-2">
              <Text className="text-sm font-medium text-gray-700">Quest Rewards *</Text>
              <Input className={`border ${errors.reward ? 'border-red-500' : 'border-gray-300'}`}>
                <InputField
                  placeholder="Enter reward points"
                  value={formData.reward}
                  onChangeText={(value) => updateFormData('reward', value)}
                  keyboardType="numeric"
                />
              </Input>
              {errors.reward && <Text className="text-sm text-red-500">{errors.reward}</Text>}
            </VStack>
          </VStack>
        </ModalBody>

        <ModalFooter className="border-t border-gray-200">
          <HStack className="gap-3 justify-end">
            <Button variant="outline" onPress={handleClose} disabled={isSubmitting}>
              <ButtonText>Cancel</ButtonText>
            </Button>
            <Button className="bg-black" onPress={handleSubmit} disabled={isSubmitting}>
              <ButtonText className="text-white">
                {isSubmitting ? 'Creating...' : 'Create Event'}
              </ButtonText>
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateEventModal;
