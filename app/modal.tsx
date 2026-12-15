import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { useMemo } from 'react';

import ThemedTags from '@/components/themed-tags';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCocktails } from '@/contexts/cocktails-context';
import { buildFilterGroups } from '@/lib/cocktails';
import { selectSelectedTags, useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearSelectedTags } from '@/store/selectedTagsSlice';

export default function FilterModal() {
  const { cocktails } = useCocktails();
  const selectedCount = useAppSelector(selectSelectedTags).length;
  const dispatch = useAppDispatch();
  const groups = useMemo(() => buildFilterGroups(cocktails), [cocktails]);

  return (
    <ThemedView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        {selectedCount > 0 && (
          <Pressable onPress={() => dispatch(clearSelectedTags())} accessibilityRole="button">
            <ThemedText type="link">Clear filters ({selectedCount})</ThemedText>
          </Pressable>
        )}
        {groups.length === 0 && <ThemedText>Load some cocktails first to see filters.</ThemedText>}
        {groups.map((group) => (
          <ThemedView key={group.title} style={styles.group}>
            <ThemedText type="subtitle">{group.title}</ThemedText>
            <ThemedTags tags={group.values} selectable />
          </ThemedView>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    padding: 20,
    gap: 20,
  },
  group: {
    gap: 10,
  },
});
