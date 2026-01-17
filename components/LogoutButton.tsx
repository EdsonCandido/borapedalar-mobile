import styles from '@/assets/styles/profile.styles';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';
import { Ionicons } from '@expo/vector-icons';
import { Alert, Text, TouchableOpacity } from 'react-native';

export default function LogoutButton() {
  const { logout } = useAuthStore();

  const confirmLogout = () => {
    Alert.alert('Logout', 'Tem certeza que deseja sair?', [
      { text: 'Não', style: 'cancel' },
      { text: 'Sim', onPress: logout, style: 'destructive' },
    ]);
  };
  return (
    <TouchableOpacity style={styles.logoutButton} onPress={confirmLogout}>
      <Ionicons name={'log-out-outline'} size={20} color={COLORS.white} />
      <Text style={styles.logoutText}>Sair</Text>
    </TouchableOpacity>
  );
}
