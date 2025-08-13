import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import QuestAvatar from '@/components/QuestAvatar';
import { getUserAvatarUrl, getUserName } from '@/services/userService';
import { Task } from '@/types/Task';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';

interface TaskParticipantsProps {
  task: Task;
}

interface ParticipantInfo {
  id: string;
  name: string;
  avatarUrl?: string;
}

const TaskParticipants: React.FC<TaskParticipantsProps> = ({ task }) => {
  const [participants, setParticipants] = useState<ParticipantInfo[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchParticipants = async () => {
      if (!task.shared || !task.participants?.length) {
        setParticipants([]);
        return;
      }

      setLoading(true);
      try {
        const participantPromises = task.participants.map(async (participantId) => {
          const [name, avatarUrl] = await Promise.all([
            getUserName(participantId),
            getUserAvatarUrl(participantId),
          ]);
          return {
            id: participantId,
            name: name || 'Unknown User',
            avatarUrl,
          };
        });

        const participantData = await Promise.all(participantPromises);
        setParticipants(participantData);
      } catch (error) {
        console.error('Error fetching participants:', error);
        setParticipants([]);
      } finally {
        setLoading(false);
      }
    };

    fetchParticipants();
  }, [task]);

  if (!task.shared) {
    return null;
  }

  return (
    <Box>
      <HStack className="items-center gap-2 mb-3">
        <Ionicons name="people-outline" size={16} color="#6B7280" />
        <Text className="text-sm font-medium text-gray-800">
          Participants ({participants.length})
        </Text>
      </HStack>
      {loading ? (
        <Text className="text-sm text-gray-500">Loading participants...</Text>
      ) : participants.length > 0 ? (
        <VStack space="sm">
          {participants.map((participant) => (
            <HStack key={participant.id} className="items-center gap-3">
              <QuestAvatar
                username={participant.name}
                avatarUrl={participant.avatarUrl}
                size="sm"
              />
              <Text className="text-sm text-gray-700">{participant.name}</Text>
            </HStack>
          ))}
        </VStack>
      ) : (
        <Text className="text-sm text-gray-500">No participants found</Text>
      )}
    </Box>
  );
};

export default TaskParticipants;
