import { useAuthStore } from '@/store/authStore';
import { Link } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ToastManager from 'toastify-react-native';
export default function Index() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    void checkAuth();
  }, []);
  return (
    <>
      <ToastManager showCloseIcon={false} />
      <View style={styles.container}>
        <Text style={styles.title}>Edit app/index.tsx</Text>
        <Link href={'/(auth)'}> Login </Link>
        <Link href={'/(auth)/signup'}> Cadastrar-se </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
