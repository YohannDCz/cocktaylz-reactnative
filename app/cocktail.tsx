import ParallaxScrollView from "@/components/parallax-scroll-view";
import SavedButton from "@/components/saved-button";
import ThemedTags from "@/components/themed-tags";
import { ThemedText } from "@/components/themed-text";
import { SimplifiedCocktail } from "@/types/cockatils";
import { Image } from "expo-image";
import { Stack } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { CocktailsContext, CocktailsContextType } from "./_layout";
export default function Cocktail() {
  const cocktail = useContext(CocktailsContext) as CocktailsContextType;

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Details',
          headerBackTitle: 'Home',
          headerShown: true
        }}
      />
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
        headerImage={
          <Image
            source={cocktail.selectedCocktail?.image as string}
            style={styles.image}
          />
        }>
        {cocktail.selectedCocktail?.title && <ThemedText type="title">{cocktail.selectedCocktail.title}</ThemedText>}
        {cocktail.selectedCocktail?.category && <ThemedText style={styles.category} type="subtitle">{cocktail.selectedCocktail.category}</ThemedText>}
        {cocktail.selectedCocktail?.tags && cocktail.selectedCocktail.tags.length > 0 && (
          <ThemedTags tags={cocktail.selectedCocktail?.tags} isSelectable={false} />
        )
        }
        {cocktail.selectedCocktail?.description && <ThemedText type="default">{cocktail.selectedCocktail.description}</ThemedText>}
        {cocktail.selectedCocktail?.instructions?.en && <ThemedText type="default">{cocktail.selectedCocktail.instructions.en}</ThemedText>}
        {
          cocktail.selectedCocktail?.ingredients && cocktail.selectedCocktail?.ingredients?.length > 0 && (
            <ThemedText type="default">🍳 {cocktail.selectedCocktail.ingredients.map((ingredient) => ingredient.name).join(', ')}</ThemedText>
          )
        }
        {cocktail.selectedCocktail?.glass && <ThemedText type="default">🍸 {cocktail.selectedCocktail.glass}</ThemedText>}
        <View style={styles.container}><ThemedText style={{ fontWeight: 'bold', fontSize: 15 }} type="default">{cocktail.selectedCocktail?.alcoholic ? 'Alcoholic' : 'Non-alcoholic'}</ThemedText></View>
        <SavedButton cocktail={cocktail.selectedCocktail as SimplifiedCocktail} long />
      </ParallaxScrollView >
    </>
  )
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
  category: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 8,
  },
  container: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    padding: 4,
    backgroundColor: '#ccc',
    borderRadius: 99,
    marginBottom: 8,
  }
});