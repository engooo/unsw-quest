import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View } from 'react-native';
import { AlertProvider } from '../contexts/AlertContext';
import { AuthProvider } from '../contexts/authContext';
import '../global.css';
import AlertContainer from './components/AlertContainer';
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
    <AlertProvider>
      <GluestackUIProvider mode="light">
        {/* <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}> */}
        <AuthProvider>
          <View style={{ flex: 1 }}>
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
            <AlertContainer />
          </View>
        </AuthProvider>
        {/* </ThemeProvider> */}
      </GluestackUIProvider>
    </AlertProvider>
  );
}
