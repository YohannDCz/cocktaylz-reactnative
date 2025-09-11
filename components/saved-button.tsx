import { StyleSheet, View } from "react-native";
import { IconSymbol } from "./ui/icon-symbol";

export default function SavedButton() {
  return (
    <View style={styles.container}>
      <IconSymbol name="heart" color="black" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 99,
  },
});