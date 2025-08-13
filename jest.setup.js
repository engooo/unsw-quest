import { jest } from '@jest/globals';
import 'react-native-gesture-handler/jestSetup';

// Prevent Expo's winter runtime from throwing in Jest
// (define before anything imports `expo`)
Object.defineProperty(globalThis, '__ExpoImportMetaRegistry', {
  value: { getValue: () => undefined },
  writable: true,
});

// Stub out expo + modules (keeps deps from pulling in the winter runtime)
jest.mock('expo', () => ({}));
jest.mock('expo-modules-core', () => ({
  NativeModulesProxy: {},
  EventEmitter: function () {},
}));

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

// Mock utility functions (date utils)
jest.mock('@/utils/dateUtils', () => {
  const actual = jest.requireActual('@/utils/dateUtils');
  return {
    ...actual,
    // Override only relative due date logic for deterministic wording
    formatRelativeDueDate: jest.fn((dueDate) => {
      const now = new Date();
      const startOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const diffMs = startOf(dueDate).getTime() - startOf(now).getTime();
      const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
      if (diffDays === 0) return 'Today • 12:00AM'; // simplified stable output
      if (diffDays === 1) return 'Tomorrow • 12:00AM';
      if (diffDays === -1) return 'Yesterday • 12:00AM';
      if (diffDays > 1)
        return `${String(dueDate.getDate()).padStart(2, '0')}/${String(
          dueDate.getMonth() + 1,
        ).padStart(2, '0')}/${dueDate.getFullYear()} • 12:00AM`;
      return `${String(dueDate.getDate()).padStart(2, '0')}/${String(
        dueDate.getMonth() + 1,
      ).padStart(2, '0')}/${dueDate.getFullYear()} • 12:00AM`;
    }),
  };
});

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
jest.mock('expo-constants', () => ({
  default: {
    expoConfig: {
      extra: {},
    },
  },
}));

jest.mock('expo-linking', () => ({
  createURL: jest.fn(),
}));

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }) => children,
  SafeAreaView: ({ children }) => children,
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

jest.mock('clsx', () => ({
  clsx: (...args) => args.filter(Boolean).join(' '),
}));

// Global test utilities
global.__DEV__ = true;

// Suppress console warnings in tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};
