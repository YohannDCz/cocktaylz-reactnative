import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type NativeSyntheticEvent,
  type StyleProp,
  type TextLayoutEventData,
  type ViewStyle,
} from 'react-native';

import { ThemedText } from './themed-text';

export type DescriptionProps = {
  text: string;
  numberOfLines?: number;
  style?: StyleProp<ViewStyle>;
};

/** Text clamped to a few lines, with a "Show more" toggle when it overflows. */
export function Description({ text, numberOfLines = 3, style }: DescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncatable, setIsTruncatable] = useState(false);

  const onTextLayout = (event: NativeSyntheticEvent<TextLayoutEventData>) => {
    if (!isTruncatable && event.nativeEvent.lines.length > numberOfLines) {
      setIsTruncatable(true);
    }
  };

  return (
    <View style={style}>
      <ThemedText
        style={styles.text}
        numberOfLines={isExpanded ? undefined : numberOfLines}
        onTextLayout={onTextLayout}>
        {text}
      </ThemedText>
      {isTruncatable && (
        <Pressable
          onPress={() => setIsExpanded((expanded) => !expanded)}
          style={styles.toggle}
          accessibilityRole="button">
          <ThemedText type="link" style={styles.toggleText}>
            {isExpanded ? 'Show less' : 'Show more...'}
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
  toggle: {
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  toggleText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
});
