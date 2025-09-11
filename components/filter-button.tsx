import { StyleSheet, View } from "react-native";
import { Icon } from "react-native-paper";
import { ThemedText } from "./themed-text";
import { useRouter } from "expo-router";

export default function FilterButton() {
  const router = useRouter();
  const showModal = () => {
    router.push('/modal');
  }

  return (
    <View style={styles.container} onPress={showModal}>
      <ThemedText>Filter</ThemedText>
      <Icon size={24} source="filter" color="black" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 8,
    marginRight: 16,
    marginTop: 16,
    height: 40,
    width: 100,
  },
});