import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { Icon } from 'react-native-paper';

import { useThemeColor } from '@/hooks/use-theme-color';
import { ThemedText } from './themed-text';

export default function FilterButton({ count = 0 }: { count?: number }) {
  const iconColor = useThemeColor({}, 'icon');
  const router = useRouter();

  return (
    <Pressable
      style={[styles.container, { borderColor: iconColor }]}
      onPress={() => router.push('/modal')}
      accessibilityRole="button">
      <ThemedText>{count > 0 ? `Filter (${count})` : 'Filter'}</ThemedText>
      <Icon size={20} source="filter-variant" color={iconColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
  },
});
