import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '../../theme/tokens';
import { AppText } from '../atoms/app-text';
import { Icon, type IconProps } from '../atoms/icon';

export type SettingsRowProps = {
  label: string;
  iconSource: IconProps['source'];
  trailingIconSource: IconProps['source'];
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function SettingsRow({
  label,
  iconSource,
  trailingIconSource,
  onPress,
  disabled = false,
  style,
}: SettingsRowProps) {
  return (
    <Pressable
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Icon source={iconSource} />

      <AppText style={styles.label}>
        {label}
      </AppText>

      <Icon source={trailingIconSource} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: theme.size.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },

  label: {
    flex: 1,
    minWidth: 0,
  },

  pressed: {
    backgroundColor: theme.colors.pressed,
  },

  disabled: {
    opacity: 0.5,
  },
});