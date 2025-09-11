import { SimplifiedCocktail } from '@/types/cockatils';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import SavedButton from './saved-button';
import ThemedTags from './themed-tags';
import { ThemedText } from './themed-text';

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export default function Card({ data, key1 }: { data: SimplifiedCocktail, key1: string }) {
  return (
    <View key={key1} style={styles.container}>
      <Image
        style={styles.image}
        source={data.image}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={1000}
      />
      <SavedButton />
      <ThemedText style={[styles.title, { marginTop: 12 }]} type="title">{data.title}</ThemedText>
      <ThemedText style={styles.title} type="subtitle">{data.category}</ThemedText>
      <ThemedTags tags={data.tags || []} />
      <ThemedText style={styles.title} type="default">{data.description}</ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    margin: 32,
    borderRadius: 16,
    shadowColor: '#000',
    height: 400,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  imageContainer: {
    position: 'relative',
  },
  title: {
    marginTop: 4,
    marginLeft: 16,
  }
});