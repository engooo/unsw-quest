import { useAuth } from '@/contexts/AuthContext';
import { Redirect, Stack } from 'expo-router';

export default function ProtectedLayout() {
  const { user, isReady } = useAuth();

  if (!isReady) {
    return null; // loading
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="questmate"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="campuscloseup"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
