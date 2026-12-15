import { useCallback } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';

import { selectIsSaved, useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleSavedCocktail } from '@/store/savedCocktailsSlice';
import type { SimplifiedCocktail } from '@/types/cocktail';
import { ThemedText } from './themed-text';

type Props = {
  cocktail: SimplifiedCocktail;
  /** `icon` is the heart overlaid on cards, `text` the link on the detail screen. */
  variant?: 'icon' | 'text';
};

export default function SavedButton({ cocktail, variant = 'icon' }: Props) {
  const dispatch = useAppDispatch();
  const isSaved = useAppSelector(selectIsSaved(cocktail.id));
  const toggle = useCallback(() => dispatch(toggleSavedCocktail(cocktail)), [dispatch, cocktail]);
  const label = isSaved ? `Remove ${cocktail.title} from favorites` : `Save ${cocktail.title}`;

  if (variant === 'icon') {
    return (
      <IconButton
        style={styles.icon}
        icon={isSaved ? 'heart' : 'heart-outline'}
        iconColor={isSaved ? '#ff4444' : '#666'}
        size={24}
        onPress={toggle}
        accessibilityLabel={label}
      />
    );
  }

  return (
    <Pressable style={styles.text} onPress={toggle} accessibilityRole="button" accessibilityLabel={label}>
      <ThemedText type="link">{isSaved ? '✅ Saved' : 'Add to favorites'}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: {
    position: 'absolute',
    top: 8,
    right: 8,
    margin: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  text: {
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
});
