import { StyleSheet, View } from "react-native";
import { Icon } from "react-native-paper";
import { ThemedText } from "./themed-text";

export default function FilterButton() {
  return (
    <View style={styles.container}>
      <ThemedText>Filter</ThemedText>
      <Icon size={24} source="filter" color="black" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});