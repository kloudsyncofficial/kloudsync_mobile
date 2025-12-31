import { Stack } from 'expo-router';
import { ThemeProvider } from '../contexts/ThemeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AlertProvider } from '@/template';

export default function RootLayout() {
  return (
    <AlertProvider>
      <SafeAreaProvider>
        <ThemeProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="service-detail" options={{ headerShown: true, title: 'Service Details' }} />
          </Stack>
        </ThemeProvider>
      </SafeAreaProvider>
    </AlertProvider>
  );
}
