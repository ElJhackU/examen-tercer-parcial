import {
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '../../theme/tokens';
import {
  NotificationButton,
  type NotificationButtonProps,
} from '../molecules/notification-button';
import {
  UserIdentity,
  type UserIdentityProps,
} from '../molecules/user-identity';

export type ProfileHeaderProps = {
  name: string;
  email: string;
  avatarSource: UserIdentityProps['avatarSource'];
  bellSource: NotificationButtonProps['iconSource'];
  notificationCount?: number;
  onNotificationsPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export function ProfileHeader({
  name,
  email,
  avatarSource,
  bellSource,
  notificationCount = 0,
  onNotificationsPress,
  style,
}: ProfileHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <UserIdentity
        name={name}
        email={email}
        avatarSource={avatarSource}
      />

      <NotificationButton
        iconSource={bellSource}
        notificationCount={notificationCount}
        onPress={onNotificationsPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderCurve: 'continuous',
    boxShadow: theme.shadow.card,
  },
});