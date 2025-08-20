import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { AuthProvider } from '@/contexts/AuthContext';
import { ListingsProvider } from '@/contexts/ListingsContext';

export default function RootLayout() {
  useFrameworkReady();

  return (
    <AuthProvider>
      <ListingsProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="auth/login" />
          <Stack.Screen name="auth/signup" />
          <Stack.Screen name="auth/phone-login" />
          <Stack.Screen name="auth/unified-login" />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ListingsProvider>
    </AuthProvider>
  );
}
