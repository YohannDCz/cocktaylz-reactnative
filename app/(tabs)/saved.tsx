import { FlatList, StyleSheet } from 'react-native';

import Card from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { selectSavedCocktails, useAppSelector } from '@/store/hooks';
import type { SimplifiedCocktail } from '@/types/cocktail';

const renderCocktail = ({ item }: { item: SimplifiedCocktail }) => <Card cocktail={item} />;
const keyExtractor = (item: SimplifiedCocktail) => item.id;

export default function SavedScreen() {
  const savedCocktails = useAppSelector(selectSavedCocktails);

  return (
    <ThemedView style={styles.screen}>
      <FlatList
        data={savedCocktails}
        renderItem={renderCocktail}
        keyExtractor={keyExtractor}
        ListEmptyComponent={
          <ThemedText style={styles.empty}>Tap the heart on a cocktail to save it here.</ThemedText>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  empty: {
    textAlign: 'center',
    marginTop: 48,
    paddingHorizontal: 32,
    opacity: 0.7,
  },
});
