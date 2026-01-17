import SafeScreen from '@/components/SafeScreen';
import { useAuthStore } from '@/store/authStore';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const { checkAuth, user, accessToken, isCheckingAuth } = useAuthStore();
  const [isReady, setIsReady] = useState(false);

  const [fontsLoaded] = useFonts({
    'JetBrainsMono-Medium': require('../assets/fonts/JetBrainsMono-Medium.ttf'),
  });

  useEffect(() => {
    const initApp = async () => {
      try {
        await checkAuth();
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };

    initApp();
  }, []);

  useEffect(() => {
    if (fontsLoaded && !isCheckingAuth) {
      SplashScreen.hideAsync();
      setIsReady(true);
    }
  }, [fontsLoaded, isCheckingAuth]);

  useEffect(() => {
    if (!isReady) return;

    const isSignedIn = Boolean(user && accessToken);

    if (isSignedIn) {
      router.replace('/(tabs)');
    } else {
      router.replace('/(auth)');
    }
  }, [isReady, user, accessToken]);

  return (
    <SafeAreaProvider>
      <SafeScreen>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
        </Stack>
      </SafeScreen>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
