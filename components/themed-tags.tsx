import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addSelectedTag, removeSelectedTag } from "@/store/selectedTags";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

export default function ThemedTags({ tags, isSelectable }: { tags: string[], isSelectable: boolean }) {
  const selectedTags = useAppSelector((state: any) => state.selectedTags?.selectedTags) || [];
  const dispatch = useAppDispatch();
  const handleTagSelection = (tag: string) => {
    if (selectedTags.find((tagName: string) => tagName === tag)) {
      dispatch(removeSelectedTag(tag));
    } else {
      dispatch(addSelectedTag(tag));
    }
  }
  return (
    <View style={styles.container}>
      {tags && tags.map((tag: string, index: number) => {
        if (isSelectable) {
          return (
            <TouchableOpacity style={[styles.tag, index !== 0 && { marginLeft: 4 }, selectedTags.find((tagName: string) => tagName === tag) && { backgroundColor: '#0a7ea4' }]} key={tag} onPress={() => handleTagSelection(tag)}>
              <ThemedText type="tags" style={[{ color: 'black' }, (selectedTags.find((tagName: string) => tagName === tag) && { color: 'white' })]}>{tag}</ThemedText>
            </TouchableOpacity>
          )
        } else {
          return (
            <View style={[styles.tag, index !== 0 && { marginLeft: 4 }]} key={tag}>
              <ThemedText type="tags" style={{ color: 'black' }}>{tag}</ThemedText>
            </View>
          )
        }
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
    backgroundColor: '#DCDCDC',
    alignItems: 'center',
    justifyContent: 'center',
  },
})