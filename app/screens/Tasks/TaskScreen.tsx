import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Checkbox, CheckboxIcon, CheckboxIndicator, CheckboxLabel } from '@/components/ui/checkbox';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { AddIcon, CheckIcon, Icon } from '@/components/ui/icon';
import { Input, InputField } from '@/components/ui/input';
import { Modal, ModalBackdrop, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { getAllQuestChallenges } from '@/services/questChallengeService';
import { addTaskForCurrentUser, getCurrentUserAllTasks, getCurrentUserSubscribedQuestChallenges, getUserId } from '@/services/userService';
import { SubscribedQuestChallenge } from '@/types/QuestChallenge';
import { Task } from '@/types/Task';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from 'expo-router';
import { Timestamp } from 'firebase/firestore';
import React, { useCallback, useState } from 'react';
import { Platform, ScrollView } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { CompletedTasksList } from './CompletedTasksList';
import { QuestChallengesList } from './QuestChallenges';
import { UpcomingTasksList } from './UpcomingTasksList';
import { TaskState } from 'firebase/storage';
import { addSharedTask } from '@/services/sharedTaskService';

const TaskScreen = () => {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [subscribedQuestChallenges, setSubscribedQuestChallenges] = useState<SubscribedQuestChallenge[]>([]);
  const [allQuestChallenges, setAllQuestChallenges] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [points, setPoints] = useState('');
  const [tags, setTags] = useState('');
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isShared, setIsShared] = useState(false);

  const fetchTasks = useCallback(() => {
    getCurrentUserAllTasks().then(setAllTasks);
    getCurrentUserSubscribedQuestChallenges().then(setSubscribedQuestChallenges);
    getAllQuestChallenges().then(setAllQuestChallenges);
  }, []);

  useFocusEffect(fetchTasks);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (event.type === 'dismissed') {
      if (Platform.OS === 'android') setShowDatePicker(false);
      return;
    }
    if (selectedDate) setDueDate(selectedDate);
    if (Platform.OS === 'android' && event.type === 'set') {
      setShowDatePicker(false);
    }
  };

  const handleAddTask = async () => {
    if (!title || !description) {
      alert('Please fill name and description fields.');
      return;
    }
    const newIndividualTask: Omit<Task, "id"> = {
      title,
      description,
      points: parseInt(points, 10),
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      dueDate: Timestamp.fromDate(dueDate),
      shared: isShared,
    };
    if (newIndividualTask.shared) {
      const userId = await getUserId();
      newIndividualTask.participants = [userId];
      await addSharedTask(newIndividualTask);
    } else {
      await addTaskForCurrentUser(newIndividualTask);

    }

    setShowModal(false);

    setTitle('');
    setDescription('');
    setPoints('');
    setTags('');
    setDueDate(new Date());
    setIsShared(false);
    fetchTasks();
  };

  const upcomingTasks = allTasks.filter(t => !t.complete);
  const completedTasks = allTasks.filter(t => t.complete);

  const renderContent = () => {
    switch (activeTab) {
      case 'Upcoming':
        return <UpcomingTasksList tasks={upcomingTasks} onRefresh={fetchTasks} />;
      case 'Quest Challenges':
        return <QuestChallengesList allQuests={allQuestChallenges} subscribedQuestChallenges={subscribedQuestChallenges} onRefresh={fetchTasks} />;
      case 'Completed':
        return <CompletedTasksList tasks={completedTasks} onRefresh={fetchTasks} />;
      default:
        return null;
    }
  };

  return (
    <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <VStack className="flex-1 p-4">
          <HStack className="justify-between items-center mb-4">
            <Heading>Tasks</Heading>
            <Pressable onPress={() => setShowModal(true)}>
              <Icon as={AddIcon} size="xl" />
            </Pressable>
          </HStack>

          <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
            <ModalBackdrop />
            <ModalContent>
              <ModalHeader>
                <Heading>Add New Task</Heading>
                <ModalCloseButton>
                  <Icon as={AddIcon} className="rotate-45" />
                </ModalCloseButton>
              </ModalHeader>
              <ModalBody>
                <VStack space="md">
                  <Input>
                    <InputField placeholder="Title" value={title} onChangeText={setTitle} />
                  </Input>
                  <Input>
                    <InputField placeholder="Description" value={description} onChangeText={setDescription} />
                  </Input>
                  <Input>
                    <InputField placeholder="Tags (comma-separated)" value={tags} onChangeText={setTags} />
                  </Input>
                  <Checkbox size="md" isInvalid={false} isDisabled={false} value="isShared" aria-label="Share task" isChecked={isShared} onChange={setIsShared}>
                    <CheckboxIndicator>
                      <CheckboxIcon as={CheckIcon} />
                    </CheckboxIndicator>
                    <CheckboxLabel>Share with Friends</CheckboxLabel>
                  </Checkbox>
                  <Pressable onPress={() => setShowDatePicker(true)}>
                    <Input pointerEvents="none" isReadOnly>
                      <InputField value={dueDate.toLocaleString()} editable={false} />
                    </Input>
                  </Pressable>
                  {showDatePicker && (
                    <DateTimePicker
                      value={dueDate}
                      mode={Platform.OS === 'ios' ? 'datetime' : 'date'}
                      display="default"
                      onChange={handleDateChange}
                    />
                  )}
                </VStack>
              </ModalBody>
              <ModalFooter>
                <HStack space="md">
                  <Button variant="outline" size="sm" action="secondary" onPress={() => setShowModal(false)}>
                    <ButtonText>Cancel</ButtonText>
                  </Button>
                  <Button size="sm" action="primary" onPress={handleAddTask}>
                    <ButtonText>Save</ButtonText>
                  </Button>
                </HStack>
              </ModalFooter>
            </ModalContent>
          </Modal>

          <Box className="flex-row mb-4">
            <Pressable onPress={() => setActiveTab('Upcoming')} className={`flex-1 p-2 items-center border-b-2 ${activeTab === 'Upcoming' ? 'border-blue-500' : 'border-transparent'}`}>
              <Text className={`${activeTab === 'Upcoming' ? 'text-blue-500' : 'text-gray-500'} font-semibold`}>Upcoming</Text>
            </Pressable>
            <Pressable onPress={() => setActiveTab('Quest Challenges')} className={`flex-1 p-2 items-center border-b-2 ${activeTab === 'Quest Challenges' ? 'border-blue-500' : 'border-transparent'}`}>
              <Text className={`${activeTab === 'Quest Challenges' ? 'text-blue-500' : 'text-gray-500'} font-semibold`}>Quest Challenges</Text>
            </Pressable>
            <Pressable onPress={() => setActiveTab('Completed')} className={`flex-1 p-2 items-center border-b-2 ${activeTab === 'Completed' ? 'border-blue-500' : 'border-transparent'}`}>
              <Text className={`${activeTab === 'Completed' ? 'text-blue-500' : 'text-gray-500'} font-semibold`}>Completed</Text>
            </Pressable>
          </Box>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Box className="flex-1">
              {renderContent()}
            </Box>
          </ScrollView>
          
        </VStack>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default TaskScreen;
