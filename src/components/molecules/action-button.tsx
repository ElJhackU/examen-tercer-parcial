import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '../../theme/tokens';
import { AppText } from '../atoms/app-text';

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function ActionButton({
  label,
  onPress,
  disabled = false,
  style,
}: ActionButtonProps) {
  return (
    <Pressable
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.touchArea,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.content}>
        <AppText style={styles.label}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  touchArea: {
    minWidth:
      theme.size.touchTarget * 2 + theme.spacing.xl,
    minHeight: theme.size.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    alignSelf: 'stretch',
    minHeight:
      theme.size.touchTarget - theme.spacing.sm,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.card,
    borderCurve: 'continuous',
    backgroundColor: theme.colors.notification,
    boxShadow: theme.shadow.card,
    alignItems: 'center',
    justifyContent: 'center',
  },

  label: {
    color: theme.colors.notificationText,
  },

  pressed: {
    opacity: 0.7,
  },

  disabled: {
    opacity: 0.5,
  },
});