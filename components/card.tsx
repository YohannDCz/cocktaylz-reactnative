import { CocktailsContext, CocktailsContextType } from '@/app/_layout';
import { SimplifiedCocktail } from '@/types/cockatils';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import { Description } from './descritpion';
import SavedButton from './saved-button';
import ThemedTags from './themed-tags';
import { ThemedText } from './themed-text';

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export default function Card({ data, key1 }: { data: SimplifiedCocktail, key1: string }) {
  const { setSelectedCocktail } = useContext(CocktailsContext) as CocktailsContextType;
  const router = useRouter()

  return (
    <View key={key1} style={styles.container}>
      <Image
        style={styles.image}
        source={data.image}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={1000}
      />
      <SavedButton cocktail={data} />

      <View style={styles.content}>
        <ThemedText style={styles.title} type="title">
          {data.title}
        </ThemedText>

        <ThemedText style={styles.category} type="subtitle">
          {data.category}
        </ThemedText>

        <ThemedTags tags={data.tags || []} isSelectable={false} />

        <Description
          text={data.description}
          numberOfLines={3}
          style={styles.description}
        />

        <View style={styles.buttonContainer}>
          <Button
            title="View Details"
            onPress={() => {
              setSelectedCocktail(data);
              router.push('/cocktail')
            }}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 8,
  },
  description: {
    marginTop: 8,
    marginLeft: 0, // Override the default margin from Description
    marginRight: 0,
    marginBottom: 8,
  },
  buttonContainer: {
    marginTop: 12,
    alignSelf: 'flex-start',
  },
});