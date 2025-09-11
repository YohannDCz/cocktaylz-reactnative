import Card from '@/components/card';
import FilterButton from '@/components/filter-button';
import { Cocktail, CocktailsResponse, SimplifiedCocktail } from '@/types/cockatils';
import { useEffect, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, TextInput, View } from 'react-native';

export default function HomeScreen() {
  const [cocktails, setCocktails] = useState<SimplifiedCocktail[]>([]);

  useEffect(() => {
    fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php')
      .then(response => response.json())
      .then((data: CocktailsResponse) => {
        const simplifiedCocktails = data.drinks.map((cocktail: Cocktail) => ({
          id: cocktail.idDrink,
          title: cocktail.strDrink,
          category: cocktail.strCategory,
          image: cocktail.strDrinkThumb,
          description: cocktail.strInstructions,
          tags: cocktail.strTags ? cocktail.strTags.split(',').map(tag => tag.trim()) : [],
        }));
        setCocktails(simplifiedCocktails as SimplifiedCocktail[]);
      })
      .catch(error => console.error(error));

    return () => {
      setCocktails([]);
    }
  }, [])
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TextInput
            placeholder="Search"
            style={styles.input}
          />
          <FilterButton />
        </View>
        <FlatList data={cocktails} renderItem={({ item }) => <Card data={item} key1={item.id} />} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    marginTop: 16,
    backgroundColor: '#fff',
    borderColor: '#ccc',
    paddingHorizontal: 10,
    marginHorizontal: 16,
    borderRadius: 8,
  }

});