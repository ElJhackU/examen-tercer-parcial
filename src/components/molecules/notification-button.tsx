import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '../../theme/tokens';
import { Icon, type IconProps } from '../atoms/icon';
import { NotificationBadge } from '../atoms/notification-badge';

export type NotificationButtonProps = {
  iconSource: IconProps['source'];
  notificationCount?: number;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function NotificationButton({
  iconSource,
  notificationCount = 0,
  onPress,
  disabled = false,
  style,
}: NotificationButtonProps) {
  const total = Number.isFinite(notificationCount)
    ? Math.max(0, Math.floor(notificationCount))
    : 0;

  const label =
    total === 1
      ? 'Notificaciones: 1 sin leer'
      : `Notificaciones: ${total} sin leer`;

  return (
    <Pressable
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Icon source={iconSource} />

      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.badge}
      >
        <NotificationBadge count={total} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: theme.size.touchTarget,
    minHeight: theme.size.touchTarget,
    borderRadius: theme.radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  pressed: {
    backgroundColor: theme.colors.pressed,
  },

  disabled: {
    opacity: 0.5,
  },

  badge: {
    position: 'absolute',
    top: theme.spacing.xs,
    right: theme.spacing.xs,
  },
});