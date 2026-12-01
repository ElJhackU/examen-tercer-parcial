import { Image, type ImageProps } from 'expo-image';
import { StyleSheet } from 'react-native';

import { theme } from '../../theme/tokens';

export type AvatarProps = {
  source: NonNullable<ImageProps['source']>;
  size?: number;
  accessibilityLabel?: string;
};

export function Avatar({
  source,
  size = theme.size.avatar,
  accessibilityLabel = 'Foto de perfil',
}: AvatarProps) {
  return (
    <Image
      source={source}
      contentFit="cover"
      accessible
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.image,
        {
          width: size,
          height: size,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: theme.radius.round,
    backgroundColor: theme.colors.pressed,
    flexShrink: 0,
  },
});