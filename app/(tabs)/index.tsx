import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, TextInput, View } from 'react-native';
import { Icon } from 'react-native-paper';

import Card from '@/components/card';
import FilterButton from '@/components/filter-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCocktails } from '@/contexts/cocktails-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { fetchRandomCocktails, filterCocktails } from '@/lib/cocktails';
import { selectSelectedTags, useAppSelector } from '@/store/hooks';
import type { SimplifiedCocktail } from '@/types/cocktail';

const renderCocktail = ({ item }: { item: SimplifiedCocktail }) => <Card cocktail={item} />;
const keyExtractor = (item: SimplifiedCocktail) => item.id;

export default function HomeScreen() {
  const { cocktails, setCocktails } = useCocktails();
  const selectedTags = useAppSelector(selectSelectedTags);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(cocktails.length === 0);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textColor = useThemeColor({}, 'text');
  const iconColor = useThemeColor({}, 'icon');
  const tint = useThemeColor({}, 'tint');

  const loadCocktails = useCallback(async () => {
    try {
      setError(null);
      setCocktails(await fetchRandomCocktails());
    } catch {
      setError('Could not load cocktails. Pull down to try again.');
    }
  }, [setCocktails]);

  useEffect(() => {
    if (cocktails.length > 0) return;
    loadCocktails().finally(() => setLoading(false));
    // Only fetch on first mount; pull-to-refresh handles the rest.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadCocktails();
    setRefreshing(false);
  }, [loadCocktails]);

  const filteredCocktails = useMemo(
    () => filterCocktails(cocktails, search, selectedTags),
    [cocktails, search, selectedTags],
  );

  const emptyMessage = error ?? (cocktails.length > 0 ? 'No cocktail matches your search or filters.' : 'No cocktails yet.');

  return (
    <ThemedView style={styles.screen}>
      <View style={styles.searchContainer}>
        <View style={[styles.searchInputContainer, { borderColor: iconColor }]}>
          <Icon source="magnify" size={20} color={iconColor} />
          <TextInput
            placeholder="Search cocktails..."
            placeholderTextColor={iconColor}
            style={[styles.input, { color: textColor }]}
            value={search}
            onChangeText={setSearch}
            clearButtonMode="while-editing"
            autoCorrect={false}
            accessibilityLabel="Search cocktails"
          />
        </View>
        <FilterButton count={selectedTags.length} />
      </View>
      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" color={tint} />
      ) : (
        <FlatList
          data={filteredCocktails}
          renderItem={renderCocktail}
          keyExtractor={keyExtractor}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[tint]} tintColor={tint} />
          }
          ListEmptyComponent={<ThemedText style={styles.empty}>{emptyMessage}</ThemedText>}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  loader: {
    marginTop: 48,
  },
  empty: {
    textAlign: 'center',
    marginTop: 48,
    paddingHorizontal: 32,
    opacity: 0.7,
  },
});
