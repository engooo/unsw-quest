import { jest } from '@jest/globals';
import 'react-native-gesture-handler/jestSetup';

// Mock @gluestack-ui components with simple React elements
jest.mock('@gluestack-ui/pressable', () => ({
  Pressable: 'Pressable',
  createPressable: () => 'Pressable',
}));

// Mock React Native modules
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Mock Expo modules
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  useFocusEffect: jest.fn((callback) => {
    // Call the callback immediately in tests
    if (typeof callback === 'function') {
      callback();
    }
  }),
}));

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useFocusEffect: jest.fn((callback) => {
    // Call the callback immediately in tests
    if (typeof callback === 'function') {
      callback();
    }
  }),
}));

jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons',
}));

jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  selectionAsync: jest.fn(),
}));

// Mock gluestack-ui components
jest.mock('@gluestack-ui/nativewind-utils/tva', () => ({
  tva: () => () => '',
}));

jest.mock('@gluestack-ui/nativewind-utils', () => ({
  cssInterop: jest.fn(),
}));

jest.mock('nativewind', () => ({
  cssInterop: jest.fn(),
}));

jest.mock('react-native-css-interop', () => ({
  cssInterop: jest.fn(),
}));

// Mock PageLayout component
jest.mock('@/components/PageLayout', () => ({
  PageLayout: 'View',
}));

// Mock UI library components
jest.mock('@/components/library/ui/box', () => ({
  Box: 'View',
}));

jest.mock('@/components/library/ui/text', () => ({
  Text: 'Text',
}));

jest.mock('@/components/library/ui/vstack', () => ({
  VStack: 'View',
}));

jest.mock('@/components/library/ui/hstack', () => ({
  HStack: 'View',
}));

jest.mock('@/components/library/ui/pressable', () => ({
  Pressable: 'Pressable',
}));

// Mock Firebase
jest.mock('@/firebaseConfig', () => ({
  auth: {
    currentUser: {
      uid: 'test-user-id',
      email: 'test@example.com',
    },
  },
  firestore: {},
}));

jest.mock('firebase/firestore', () => ({
  collection: jest.fn(),
  doc: jest.fn(),
  getDoc: jest.fn(),
  getDocs: jest.fn(),
  query: jest.fn(),
  where: jest.fn(),
  orderBy: jest.fn(),
  addDoc: jest.fn(),
  updateDoc: jest.fn(),
  deleteDoc: jest.fn(),
  setDoc: jest.fn(),
  Timestamp: {
    now: () => ({ seconds: 1640995200, nanoseconds: 0 }),
    fromDate: (date) => ({
      seconds: Math.floor(date.getTime() / 1000),
      nanoseconds: 0,
      toDate: () => date,
    }),
  },
}));

// Mock Firebase services
jest.mock('@/services/eventService', () => ({
  getUpcomingEvents: jest.fn(),
  getAllEvents: jest.fn(),
  getEventById: jest.fn(),
}));

jest.mock('@/services/userService', () => ({
  getCurrentUserAllTasks: jest.fn(),
  getCurrentUserQuestPoints: jest.fn(),
  getCurrentUserName: jest.fn(),
  getUserId: jest.fn(),
}));

// Mock theme hook
jest.mock('@/hooks/useThemeScheme', () => ({
  useThemeScheme: () => ({
    colors: {
      primary: '#007AFF',
      secondary: '#F2F2F7',
      background: '#FFFFFF',
      text: '#000000',
      textSecondary: '#666666',
      border: '#E5E5EA',
    },
  }),
}));

// Mock utility functions
jest.mock('@/utils/formatDueDate', () => ({
  __esModule: true,
  default: jest.fn((date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays > 1) return `Due in ${diffDays} days`;
    if (diffDays === -1) return 'Due yesterday';
    return `Overdue by ${Math.abs(diffDays)} days`;
  }),
}));

// Mock React Native components that might cause issues
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  RN.NativeModules.StatusBarManager = {
    HEIGHT: 20,
    getHeight: jest.fn((cb) => cb(20)),
  };
  return RN;
});

// Mock safe area context
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }) => children,
  SafeAreaView: ({ children }) => children,
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

// Global test utilities
global.__DEV__ = true;

// Suppress console warnings in tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};
