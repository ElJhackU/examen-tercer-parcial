import {
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '../../theme/tokens';
import { AppText } from '../atoms/app-text';
import { Avatar, type AvatarProps } from '../atoms/avatar';

export type UserIdentityProps = {
  name: string;
  email: string;
  avatarSource: AvatarProps['source'];
  style?: StyleProp<ViewStyle>;
};

export function UserIdentity({
  name,
  email,
  avatarSource,
  style,
}: UserIdentityProps) {
  return (
    <View style={[styles.container, style]}>
      <Avatar
        source={avatarSource}
        accessibilityLabel={`Foto de ${name}`}
      />

      <View style={styles.details}>
        <AppText variant="title" selectable>
          {name}
        </AppText>

        <AppText variant="caption" selectable>
          {email}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },

  details: {
    flex: 1,
    minWidth: 0,
    gap: theme.spacing.xs,
  },
});