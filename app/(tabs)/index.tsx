import Card from '@/components/card';
import FilterButton from '@/components/filter-button';
import { useAppSelector } from '@/store/hooks';
import { Cocktail, SimplifiedCocktail } from '@/types/cockatils';
import { useContext, useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, TextInput, View } from 'react-native';
import { IconButton } from 'react-native-paper';
import { CocktailsContext, CocktailsContextType } from '../_layout';

export default function HomeScreen() {
  const [cocktails, setCocktails1] = useState<SimplifiedCocktail[]>([]);
  const { setCocktails } = useContext(CocktailsContext) as CocktailsContextType;
  const selectedTags = useAppSelector((state) => state.selectedTags?.selectedTags) || [];
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);


  const fetchCocktails = async () => {
    try {
      // Utiliser plusieurs cocktails aléatoires pour plus de chances d'avoir des tags
      const promises = Array(5).fill(0).map(() =>
        fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php').then(r => r.json())
      );
      const responses = await Promise.all(promises);
      const allDrinks = responses.flatMap(r => r.drinks);
      const data = { drinks: allDrinks };

      console.log('Raw cocktail data:', data.drinks[0]); // Debug
      const simplifiedCocktails = data.drinks.map((cocktail: Cocktail) => ({
        id: cocktail.idDrink,
        title: cocktail.strDrink,
        category: cocktail.strCategory,
        image: cocktail.strDrinkThumb,
        description: cocktail.strInstructions,
        tags: cocktail.strTags ? cocktail.strTags.split(',').map(tag => tag.trim()) : [],
        ingredients: Array.from({ length: 15 }, (_, i) => i + 1)
          .map(i => ({
            name: cocktail[`strIngredient${i}` as keyof Cocktail] as string,
            measure: cocktail[`strMeasure${i}` as keyof Cocktail] as string || null
          }))
          .filter(ing => ing.name),
        instructions: { en: cocktail.strInstructions },
        glass: cocktail.strGlass,
        alcoholic: cocktail.strAlcoholic === 'Alcoholic',
      }));

      console.log('Transformed cocktails:', simplifiedCocktails[0]); // Debug
      setCocktails1(simplifiedCocktails);
      setCocktails(simplifiedCocktails);
    } catch (error) {
      console.error('Failed to fetch cocktails:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCocktails();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchCocktails();

    return () => {
      setCocktails1([]);
    }
  }, [setCocktails])

  // AI Feature.
  // Filtrer les cocktails selon la recherche et les tags sélectionnés
  const filteredCocktails = cocktails.filter(cocktail => {
    // Filtrage par recherche
    const searchMatch = search === '' ||
      cocktail.title.toLowerCase().includes(search.toLowerCase()) ||
      cocktail.category.toLowerCase().includes(search.toLowerCase()) ||
      cocktail.description.toLowerCase().includes(search.toLowerCase()) ||
      cocktail.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase())) ||
      cocktail.ingredients.some(ing => ing.name.toLowerCase().includes(search.toLowerCase())) ||
      cocktail.glass.toLowerCase().includes(search.toLowerCase());

    // Filtrage par tags sélectionnés
    const tagMatch = selectedTags.length === 0 || (() => {
      const cocktailFilterableProperties = [
        cocktail.category,
        ...cocktail.tags,
        ...cocktail.ingredients.map(ing => ing.name),
        cocktail.glass,
        cocktail.alcoholic.toString()
      ];
      return selectedTags.some(selectedTag =>
        cocktailFilterableProperties.includes(selectedTag)
      );
    })();

    return searchMatch && tagMatch;
  });

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <IconButton
            icon="magnify"
            size={20}
            iconColor="#666"
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search cocktails..."
            style={styles.input}
            value={search}
            onChangeText={setSearch}
            clearButtonMode="while-editing"
          />
        </View>
        <FilterButton />
      </View>
      <FlatList
        data={filteredCocktails}
        renderItem={({ item }) => <Card data={item} key1={item.id} />}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#0a7ea4']} // Android
            tintColor="#0a7ea4" // iOS
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 40,
    paddingHorizontal: 8,
    margin: 0,
    fontSize: 16,
  },
  searchIcon: {
    margin: 0,
    padding: 0,
  },
  clearIcon: {
    margin: 0,
    padding: 0,
  },
});