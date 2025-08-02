import { Stack } from 'expo-router';
import '../global.css';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../contexts/authContext';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { useFonts } from 'expo-font';
// import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  // const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GluestackUIProvider mode="light">
      {/* <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}> */}
      <AuthProvider>
        <StatusBar style="auto" />
        <Stack>
          <Stack.Screen
            name="(protected)"
            options={{
              headerShown: false,
              animation: 'none',
            }}
          />
          <Stack.Screen
            name="login"
            options={{
              headerShown: false,
              animation: 'none',
            }}
          />
          <Stack.Screen
            name="finishAccount"
            options={{
              headerShown: false,
              animation: 'none',
            }}
          />
          <Stack.Screen
            name="screens/QuestMate/QuestMateScreen"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="screens/CloseUp/CloseUpScreen"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
      </AuthProvider>
      {/* </ThemeProvider> */}
    </GluestackUIProvider>
  );
}
