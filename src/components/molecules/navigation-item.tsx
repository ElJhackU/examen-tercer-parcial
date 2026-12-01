import { Pressable, StyleSheet } from 'react-native';

import { theme } from '../../theme/tokens';
import { Icon, type IconProps } from '../atoms/icon';

type NavigationItemProps = {
  label: string;
  iconSource: IconProps['source'];
  selected?: boolean;
  onPress?: () => void;
};

export function NavigationItem({
  label,
  iconSource,
  selected = false,
  onPress,
}: NavigationItemProps) {
  const disabled = !onPress;

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.item,
        pressed && styles.pressed,
      ]}
    >
      <Icon
        source={iconSource}
        color={
          selected
            ? theme.colors.selected
            : theme.colors.textSecondary
        }
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    minHeight: theme.size.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.round,
  },

  pressed: {
    backgroundColor: theme.colors.pressed,
  },
});