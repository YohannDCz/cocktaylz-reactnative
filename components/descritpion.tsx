import { useThemeColor } from '@/hooks/use-theme-color';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle, type TextProps } from 'react-native';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
};

export type ExpandableDescriptionProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  text: string;
  numberOfLines?: number;
};

export function Description({
  style,
  lightColor,
  darkColor,
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        styles.default,
        style,
      ]}
      {...rest}
    />
  );
}

export function ExpandableDescription({
  style,
  lightColor,
  darkColor,
  text,
  numberOfLines = 3,
  ...rest
}: ExpandableDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const linkColor = useThemeColor({}, 'tint');

  const onTextLayout = (e: any) => {
    if (e.nativeEvent.lines.length > numberOfLines && !isExpanded) {
      setShowReadMore(true);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View style={[styles.container, style as ViewStyle]}>
      <Text
        style={[
          { color },
          styles.default,
        ]}
        numberOfLines={isExpanded ? undefined : numberOfLines}
        onTextLayout={onTextLayout}
        {...rest}
      >
        {text}
      </Text>

      {showReadMore && (
        <TouchableOpacity onPress={toggleExpanded} style={styles.readMoreButton}>
          <Text style={[styles.readMoreText, { color: linkColor }]}>
            {isExpanded ? 'Show less' : 'Show more...'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 14,
    lineHeight: 20,
  },
  container: {
    marginTop: 4,
    marginLeft: 16,
    marginRight: 16,
  },
  readMoreButton: {
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  readMoreText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
