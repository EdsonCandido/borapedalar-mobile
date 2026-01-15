import SafeScreen from '@/components/SafeScreen';
import { useAuthStore } from '@/store/authStore';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();

  const { checkAuth, user, accessToken } = useAuthStore();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  useEffect(() => {
    void checkAuth();
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    if (!segments.length) return;
    const isAuthScreen = segments[0] === '(auth)';

    const isSignedIn = Boolean(user && accessToken);

    if (!isAuthScreen && !isSignedIn) router.replace('/(auth)');
    else if (isAuthScreen && isSignedIn) router.replace('/(tabs)');
  }, [isMounted, user, accessToken, segments]);

  return (
    <SafeAreaProvider>
      <SafeScreen>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ title: 'Home' }} />
          <Stack.Screen name="(auth)" options={{ title: 'Login' }} />
        </Stack>
      </SafeScreen>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
