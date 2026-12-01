import { StyleSheet, Text, type TextProps } from 'react-native';

import { theme } from '../../theme/tokens';

type AppTextProps = TextProps & {
  variant?: 'body' | 'title' | 'caption' | 'badge';
};

export function AppText({
  variant = 'body',
  style,
  ...props
}: AppTextProps) {
  return <Text {...props} style={[styles[variant], style]} />;
}

const styles = StyleSheet.create({
  body: {
    color: theme.colors.text,
    fontSize: theme.fontSize.body,
  },

  title: {
    color: theme.colors.text,
    fontSize: theme.fontSize.title,
    fontWeight: '500',
  },

  caption: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.caption,
  },

  badge: {
    color: theme.colors.notificationText,
    fontSize: theme.fontSize.badge,
    fontWeight: '600',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
});