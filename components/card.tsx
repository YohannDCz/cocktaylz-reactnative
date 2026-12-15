import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { SimplifiedCocktail } from '@/types/cocktail';
import { Description } from './description';
import SavedButton from './saved-button';
import ThemedTags from './themed-tags';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

function Card({ cocktail }: { cocktail: SimplifiedCocktail }) {
  return (
    <ThemedView style={styles.container} lightColor="#fff" darkColor="#1f2224">
      <Image
        style={styles.image}
        source={cocktail.image}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={300}
        accessibilityLabel={cocktail.title}
      />
      <SavedButton cocktail={cocktail} />

      <View style={styles.content}>
        <ThemedText style={styles.title} type="title">
          {cocktail.title}
        </ThemedText>
        {!!cocktail.category && (
          <ThemedText style={styles.category} type="subtitle">
            {cocktail.category}
          </ThemedText>
        )}
        <ThemedTags tags={cocktail.tags} />
        {!!cocktail.instructions && (
          <Description text={cocktail.instructions} numberOfLines={3} style={styles.description} />
        )}
        <Link href={{ pathname: '/cocktail', params: { id: cocktail.id } }} asChild>
          <Pressable style={styles.button} accessibilityRole="button">
            <ThemedText type="link">View details</ThemedText>
          </Pressable>
        </Link>
      </View>
    </ThemedView>
  );
}

export default memo(Card);

const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderRadius: 16,
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.25)',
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
    lineHeight: 24,
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 8,
  },
  description: {
    marginVertical: 8,
  },
  button: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
});
