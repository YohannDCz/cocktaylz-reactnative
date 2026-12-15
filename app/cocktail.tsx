import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import SavedButton from '@/components/saved-button';
import ThemedTags from '@/components/themed-tags';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCocktails } from '@/contexts/cocktails-context';
import { alcoholLabel } from '@/lib/cocktails';
import { selectSavedCocktails, useAppSelector } from '@/store/hooks';

export default function CocktailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { cocktails } = useCocktails();
  const savedCocktails = useAppSelector(selectSavedCocktails);
  const cocktail =
    cocktails.find((item) => item.id === id) ?? savedCocktails.find((item) => item.id === id);

  if (!cocktail) {
    return (
      <ThemedView style={styles.notFound}>
        <ThemedText type="subtitle">Cocktail not found</ThemedText>
        <ThemedText>Go back and pick a cocktail from the list.</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={<Image source={cocktail.image} style={styles.image} contentFit="cover" />}>
      <ThemedText type="title">{cocktail.title}</ThemedText>
      {!!cocktail.category && (
        <ThemedText style={styles.category} type="subtitle">
          {cocktail.category}
        </ThemedText>
      )}
      {cocktail.tags.length > 0 && <ThemedTags tags={cocktail.tags} />}
      {!!cocktail.instructions && <ThemedText>{cocktail.instructions}</ThemedText>}
      {cocktail.ingredients.length > 0 && (
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold">Ingredients</ThemedText>
          {cocktail.ingredients.map((ingredient) => (
            <ThemedText key={ingredient.name}>
              • {ingredient.measure ? `${ingredient.measure} ` : ''}
              {ingredient.name}
            </ThemedText>
          ))}
        </View>
      )}
      {!!cocktail.glass && <ThemedText>🍸 {cocktail.glass}</ThemedText>}
      <ThemedTags tags={[alcoholLabel(cocktail.alcoholic)]} />
      <SavedButton cocktail={cocktail} variant="text" />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
  category: {
    fontSize: 16,
    opacity: 0.7,
  },
  section: {
    gap: 4,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 32,
  },
});
