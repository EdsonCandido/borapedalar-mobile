import styles from '@/assets/styles/profile.styles';
import { dateFormat } from '@/lib/dateFormat';
import { useAuthStore } from '@/store/authStore';
import { Image } from 'expo-image';
import { Text, View } from 'react-native';

export default function ProfileHeader() {
  const { user } = useAuthStore();

  if (!user) return null;
  return (
    <View style={styles.profileHeader}>
      <Image source={{ uri: user?.profileImage }} style={styles.profileImage} />

      <View style={styles.profileInfo}>
        <Text style={styles.username}> {user?.name} </Text>
        <Text style={styles.email}> {user?.login} </Text>
        <Text style={styles.memberSince}>🗓️ Membro desde: {dateFormat(String(user?.createdAt), 'dd/MM/yyyy')} </Text>
      </View>
    </View>
  );
}
