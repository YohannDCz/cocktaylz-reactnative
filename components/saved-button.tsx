import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addSavedCocktail, removeSavedCocktail } from "@/store/savedCocktailsSlice";
import { SimplifiedCocktail } from "@/types/cockatils";
import { Pressable, StyleSheet } from "react-native";
import { IconButton } from "react-native-paper";
import { ThemedText } from "./themed-text";

export default function SavedButton({ cocktail, long }: { cocktail: SimplifiedCocktail, long?: boolean }) {
  const dispatch = useAppDispatch();
  const isSaved = useAppSelector((state) =>
    state.savedCocktails.savedCocktails.some((saved) => saved.id === cocktail.id)
  );

  const handleToggleSaved = () => {
    if (isSaved) {
      dispatch(removeSavedCocktail(cocktail.id));
    } else {
      dispatch(addSavedCocktail(cocktail));
    }
  }

  if (!long) {

    return (
      <IconButton
        style={styles.container}
        icon={isSaved ? "heart" : "heart-outline"}
        iconColor={isSaved ? "#ff4444" : "#666"}
        size={24}
        onPress={handleToggleSaved}
      />
    )
  } else {
    return (
      <Pressable style={styles.pressable} onPress={handleToggleSaved}>
        <ThemedText style={styles.text} type="link">{isSaved ? "✅ Saved " : "Add to favorites"}</ThemedText>
      </Pressable>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    margin: 0,
  },
  icon: {
    marginRight: 4,
  },
  pressable: {
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
});