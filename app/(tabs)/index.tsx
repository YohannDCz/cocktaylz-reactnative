import Card from '@/components/card';
import FilterButton from '@/components/filter-button';
import { Cocktail, CocktailsResponse, SimplifiedCocktail } from '@/types/cockatils';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';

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
        }));
        setCocktails(simplifiedCocktails as SimplifiedCocktail[]);
      })
      .catch(error => console.error(error));

    return () => {
      setCocktails([]);
    }
  }, [])
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TextInput style={{ flex: 1 }} placeholder="Search" />
        <FilterButton />
      </View>
      <FlatList data={cocktails} renderItem={({ item }) => <Card data={item} key1={item.id} />} />
    </View>
  );
}

const styles = StyleSheet.create({
});