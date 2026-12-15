import { Pressable, StyleSheet, View } from 'react-native';

import { selectSelectedTags, useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleSelectedTag } from '@/store/selectedTagsSlice';
import { ThemedText } from './themed-text';

const TAG_BACKGROUND = '#DCDCDC';
const TAG_TEXT = '#11181C';
const SELECTED_BACKGROUND = '#0a7ea4';

function Tag({ label }: { label: string }) {
  return (
    <View style={styles.tag}>
      <ThemedText type="tags" style={{ color: TAG_TEXT }}>
        {label}
      </ThemedText>
    </View>
  );
}

function SelectableTag({ label }: { label: string }) {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state) => selectSelectedTags(state).includes(label));

  return (
    <Pressable
      style={[styles.tag, selected && styles.selected]}
      onPress={() => dispatch(toggleSelectedTag(label))}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}>
      <ThemedText type="tags" style={{ color: selected ? '#fff' : TAG_TEXT }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

/** A wrapping row of pill-shaped tags; `selectable` tags toggle the home screen filters. */
export default function ThemedTags({ tags, selectable = false }: { tags: string[]; selectable?: boolean }) {
  if (tags.length === 0) return null;
  const TagComponent = selectable ? SelectableTag : Tag;

  return (
    <View style={styles.container}>
      {tags.map((tag) => (
        <TagComponent key={tag} label={tag} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 99,
    backgroundColor: TAG_BACKGROUND,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: SELECTED_BACKGROUND,
  },
});
