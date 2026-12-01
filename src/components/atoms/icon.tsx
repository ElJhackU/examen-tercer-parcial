import { Image, type ImageProps } from 'expo-image';

import { theme } from '../../theme/tokens';

export type IconProps = {
  source: NonNullable<ImageProps['source']>;
  size?: number;
  color?: string;
  accessibilityLabel?: string;
};

export function Icon({
  source,
  size = theme.size.icon,
  color,
  accessibilityLabel,
}: IconProps) {
  return (
    <Image
      source={source}
      contentFit="contain"
      tintColor={color}
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
      }}
    />
  );
}