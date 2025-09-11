import { StyleSheet, View } from "react-native"
import { ThemedText } from "./themed-text"

export default function ThemedTags({ tags }: { tags: string[] }) {

  return (
    <View style={styles.container}>
      {tags && tags.map((tag: string, index: number) => {
        return (
          <View style={[styles.tag, index !== 0 && { marginLeft: 4 }]} key={tag}>
            <ThemedText type="tags">{tag}</ThemedText>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    padding: 4,
    paddingHorizontal: 12,
    borderRadius: 99,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
  },
})