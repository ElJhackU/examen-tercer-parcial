import { StyleSheet, View } from 'react-native';

import { theme } from '../../theme/tokens';
import { AppText } from './app-text';

type NotificationBadgeProps = {
  count: number;
};

export function NotificationBadge({
  count,
}: NotificationBadgeProps) {
  const total = Number.isFinite(count)
    ? Math.max(0, Math.floor(count))
    : 0;

  if (total === 0) {
    return null;
  }

  const label =
    total === 1
      ? '1 notificación sin leer'
      : `${total} notificaciones sin leer`;

  return (
    <View
      accessible
      accessibilityLabel={label}
      style={styles.badge}
    >
      <AppText variant="badge">
        {total > 99 ? '99+' : total}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    minWidth: theme.size.badge,
    minHeight: theme.size.badge,
    paddingHorizontal: theme.spacing.xs,
    borderRadius: theme.radius.round,
    backgroundColor: theme.colors.notification,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});