import COLORS from '@/constants/colors';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

type tInput = {
  size?: 'large' | 'small' | number;
};
export default function Loader({ size = 'large' }: tInput) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={COLORS.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
});
