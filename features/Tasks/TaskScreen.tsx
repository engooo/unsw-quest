import FilterButton from '@/components/Filter/TagFilter/TagFilterButton';
import FilterStatusBar from '@/components/Filter/TagFilter/TagFilterStatusBar';
import { Button, ButtonText } from '@/components/library/ui/button';
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from '@/components/library/ui/checkbox';
import { Heading } from '@/components/library/ui/heading';
import { HStack } from '@/components/library/ui/hstack';
import { AddIcon, CheckIcon, Icon } from '@/components/library/ui/icon';
import { Input, InputField } from '@/components/library/ui/input';
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from '@/components/library/ui/modal';
import { Pressable } from '@/components/library/ui/pressable';
import { VStack } from '@/components/library/ui/vstack';
import { PageLayout } from '@/components/PageLayout';
import StreakCard from '@/components/StreakCard';
import Tabs, { Tab } from '@/components/Tabs';
import { AllTaskTagType } from '@/config/taskTags';
import TaskTagFilter from '@/features/Tasks/TaskTagFilter';
import TaskTagSelector from '@/features/Tasks/TaskTagSelector';
import { useAlerts } from '@/hooks/useAlerts';
import { getAllQuestChallenges } from '@/services/questChallengeService';
import { addSharedTask } from '@/services/sharedTaskService';
import {
  addTaskForCurrentUser,
  getCurrentUserAllTasks,
  getCurrentUserSubscribedQuestChallenges,
  getUserId,
} from '@/services/userService';
import { SubscribedQuestChallenge } from '@/types/QuestChallenge';
import { Task } from '@/types/Task';
import { formatDateTime } from '@/utils/dateUtils';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect } from 'expo-router';
import { Timestamp } from 'firebase/firestore';
import React, { useCallback, useState } from 'react';
import { Platform } from 'react-native';
import CompletedTasksList from './CompletedTasksList';
import QuestChallengesList from './QuestChallenges';
import UpcomingTasksList from './UpcomingTasksList';

const TaskScreen = () => {
  const { showError } = useAlerts();

  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [subscribedQuestChallenges, setSubscribedQuestChallenges] = useState<
    SubscribedQuestChallenge[]
  >([]);
  const [allQuestChallenges, setAllQuestChallenges] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [streakRefreshTrigger, setStreakRefreshTrigger] = useState(0);

  // Filter state
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedFilterTags, setSelectedFilterTags] = useState<AllTaskTagType[]>([]);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [points, setPoints] = useState('');
  const [selectedTags, setSelectedTags] = useState<AllTaskTagType[]>([]);
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isShared, setIsShared] = useState(false);

  const fetchTasks = useCallback(() => {
    getCurrentUserAllTasks().then(setAllTasks);
    getCurrentUserSubscribedQuestChallenges().then(setSubscribedQuestChallenges);
    getAllQuestChallenges().then(setAllQuestChallenges);
  }, []);

  useFocusEffect(fetchTasks);

  const refreshStreak = useCallback(() => {
    setStreakRefreshTrigger((prev) => prev + 1);
  }, []);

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
      showError('Please fill name and description fields.');
      return;
    }

    const now = new Date();
    if (dueDate.getTime() < now.getTime()) {
      showError('Please use a due date that is not in the past.');
      return;
    }

    const newIndividualTask: Omit<Task, 'id'> = {
      title,
      description,
      points: parseInt(points, 10),
      tags: selectedTags,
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
    setSelectedTags([]);
    setDueDate(new Date());
    setIsShared(false);
    fetchTasks();
  };

  const upcomingTasks = allTasks.filter((t) => !t.complete);
  const completedTasks = allTasks.filter((t) => t.complete);

  // Apply tag filtering
  const filterTasksByTags = (tasks: Task[]) => {
    if (selectedFilterTags.length === 0) return tasks;
    return tasks.filter((task) =>
      task.tags?.some((tag) => selectedFilterTags.includes(tag as AllTaskTagType)),
    );
  };

  const filteredUpcomingTasks = filterTasksByTags(upcomingTasks);
  const filteredCompletedTasks = filterTasksByTags(completedTasks);
  const filteredQuestChallenges = filterTasksByTags(allQuestChallenges);

  const tabs: Tab[] = [
    {
      title: 'Upcoming',
      count: filteredUpcomingTasks.length,
      content: (
        <UpcomingTasksList
          tasks={filteredUpcomingTasks}
          onRefresh={fetchTasks}
          onStreakRefresh={refreshStreak}
        />
      ),
    },
    {
      title: 'Quest Challenges',
      count: filteredQuestChallenges.length,
      content: (
        <QuestChallengesList
          allQuests={filteredQuestChallenges}
          subscribedQuestChallenges={subscribedQuestChallenges}
          onRefresh={fetchTasks}
        />
      ),
    },
    {
      title: 'Completed',
      count: filteredCompletedTasks.length,
      content: <CompletedTasksList tasks={filteredCompletedTasks} onRefresh={fetchTasks} />,
    },
  ];

  return (
    <PageLayout
      title="Tasks"
      headerRight={
        <HStack className="items-center gap-3">
          <FilterButton
            onPress={() => setShowFilterModal(true)}
            filterCount={selectedFilterTags.length}
          />
          <Pressable onPress={() => setShowModal(true)}>
            <Icon as={AddIcon} size="xl" />
          </Pressable>
        </HStack>
      }
      showScrollView={false}
      contentClassName="flex-1 p-4"
    >
      <VStack className="mb-4">
        <StreakCard refreshTrigger={streakRefreshTrigger} />
      </VStack>

      <FilterStatusBar
        filterCount={selectedFilterTags.length}
        onClearFilters={() => setSelectedFilterTags([])}
      />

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
                <InputField
                  placeholder="Description"
                  value={description}
                  onChangeText={setDescription}
                />
              </Input>
              <TaskTagSelector selectedTags={selectedTags} onTagsChange={setSelectedTags} />
              <Checkbox
                size="md"
                isInvalid={false}
                isDisabled={false}
                value="isShared"
                aria-label="Share task"
                isChecked={isShared}
                onChange={setIsShared}
              >
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel>Share with Friends</CheckboxLabel>
              </Checkbox>
              <Pressable onPress={() => setShowDatePicker(true)}>
                <Input pointerEvents="none" isReadOnly>
                  <InputField value={formatDateTime(dueDate)} editable={false} />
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
              <Button
                variant="outline"
                size="sm"
                action="secondary"
                onPress={() => setShowModal(false)}
              >
                <ButtonText>Cancel</ButtonText>
              </Button>
              <Button size="sm" action="primary" onPress={handleAddTask}>
                <ButtonText>Save</ButtonText>
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <TaskTagFilter
        selectedTags={selectedFilterTags}
        onTagsChange={setSelectedFilterTags}
        isOpen={showFilterModal}
        onClose={() => setShowFilterModal(false)}
      />

      <Tabs tabs={tabs} defaultTab="Upcoming" showCounts={true} />
    </PageLayout>
  );
};

export default TaskScreen;
