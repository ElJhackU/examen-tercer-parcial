import { useRef, useState } from 'react';
import {
  Alert,
  type ScrollViewInstance,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '../theme/tokens';
import { AppText } from '../components/atoms/app-text';
import { ActionButton } from '../components/molecules/action-button';
import { BottomNavigation } from '../components/organisms/bottom-navigation';
import {
  ProfileHeader,
  type ProfileHeaderProps,
} from '../components/organisms/profile-header';
import {
  SettingsMenu,
  type SettingsMenuItem,
} from '../components/organisms/settings-menu';
import { ProfileTemplate } from '../components/templates/profile-template';

type ProfileScreenProps = {
  header: ProfileHeaderProps;
  accountItem: SettingsMenuItem;
  items: readonly SettingsMenuItem[];
  logoutLabel?: string;
  onLogout: () => void;
};

export function ProfileScreen({
  header,
  accountItem,
  items,
  logoutLabel = 'Logout',
  onLogout,
}: ProfileScreenProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [signedOut, setSignedOut] = useState(false);

  function handleLogout() {
    Alert.alert('Cerrar sesión', '¿Quieres salir de la demo?', [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Salir',
        style: 'destructive',
        onPress: () => {
          onLogout();
          setSignedOut(true);
        },
      },
    ]);
  }

  if (signedOut) {
    return (
      <SafeAreaView style={styles.signedOut}>
        <AppText variant="title">
          Sesión cerrada
        </AppText>

        <ActionButton
          label="Volver a la demo"
          onPress={() => setSignedOut(false)}
        />
      </SafeAreaView>
    );
  }

  return (
    <ProfileTemplate
      scrollRef={scrollRef}
      footer={
        <BottomNavigation
          onProfilePress={() =>
            scrollRef.current?.scrollTo({
              y: 0,
              animated: false,
            })
          }
        />
      }
    >
      <ProfileHeader {...header} />

      <SettingsMenu
        accountItem={accountItem}
        items={items}
      />

      <View style={styles.logout}>
        <ActionButton
          label={logoutLabel}
          onPress={handleLogout}
        />
      </View>
    </ProfileTemplate>
  );
}

const styles = StyleSheet.create({
  logout: {
    alignItems: 'center',
  },

  signedOut: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    gap: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
});
