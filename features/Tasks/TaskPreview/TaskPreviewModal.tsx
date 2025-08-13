import { Heading } from '@/components/library/ui/heading';
import { AddIcon, Icon } from '@/components/library/ui/icon';
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
} from '@/components/library/ui/modal';
import { VStack } from '@/components/library/ui/vstack';
import { Task } from '@/types/Task';
import React from 'react';
import TaskDescription from './TaskDescription';
import TaskDueDate from './TaskDueDate';
import TaskParticipants from './TaskParticipants';
import TaskRewards from './TaskRewards';
import TaskStatus from './TaskStatus';
import TaskTags from './TaskTags';

interface TaskPreviewModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  isQuestChallenge?: boolean;
  isSubscribed?: boolean;
}

const TaskPreviewModal: React.FC<TaskPreviewModalProps> = ({
  task,
  isOpen,
  onClose,
  isQuestChallenge = false,
  isSubscribed = false,
}) => {
  if (!task) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop />
      <ModalContent className="max-w-md">
        <ModalHeader>
          <Heading size="lg" numberOfLines={2}>
            {task.title}
          </Heading>
          <ModalCloseButton>
            <Icon as={AddIcon} className="rotate-45" />
          </ModalCloseButton>
        </ModalHeader>
        <ModalBody>
          <VStack space="lg">
            <TaskDescription description={task.description} />
            <TaskDueDate dueDate={task.dueDate} />
            <TaskTags tags={task.tags} />
            <TaskRewards points={task.points} badges={task.badges} />
            <TaskParticipants task={task} />
            <TaskStatus
              task={task}
              isQuestChallenge={isQuestChallenge}
              isSubscribed={isSubscribed}
            />
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default TaskPreviewModal;
