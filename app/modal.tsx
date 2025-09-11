import { SectionList, StyleSheet } from 'react-native';

import ThemedTags from '@/components/themed-tags';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useContext } from 'react';
import { Menu } from 'react-native-paper';
import { CocktailsContext, CocktailsContextType } from './_layout';

export default function ModalScreen() {
  const { cocktails } = useContext(CocktailsContext) as CocktailsContextType;


  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Categories</ThemedText>
      <ThemedTags tags={cocktails.map(cocktail => cocktail.category)} isSelectable={true} />
      <ThemedText type="title" style={{ marginTop: 20, marginBottom: 10 }}>Tags</ThemedText>
      <ThemedTags tags={cocktails.flatMap(cocktail => cocktail.tags)} isSelectable={true} />
      <ThemedText type="title" style={{ marginTop: 20, marginBottom: 10 }}>Ingredients</ThemedText>
      <ThemedTags tags={cocktails.flatMap(cocktail => cocktail.ingredients.map(ing => ing.name))} isSelectable={true} />
      <ThemedText type="title" style={{ marginTop: 20, marginBottom: 10 }} >Glass</ThemedText>
      <ThemedTags tags={cocktails.map(cocktail => cocktail.glass)} isSelectable={true} />
      <ThemedText type="title" style={{ marginTop: 20, marginBottom: 10 }}>Alcoholic</ThemedText>
      <ThemedTags tags={cocktails.map(cocktail => cocktail.alcoholic.toString())} isSelectable={true} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding: 20,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
    marginTop: 8,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
