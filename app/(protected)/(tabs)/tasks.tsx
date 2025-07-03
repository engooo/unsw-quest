import ShareTaskButton from '@/app/components/ShareOptions';
import { View, Text } from 'react-native';

const TasksTab = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Tasks Page</Text>
    <ShareTaskButton />
  </View>
);

export default TasksTab;
