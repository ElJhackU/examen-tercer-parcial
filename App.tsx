import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { ProfileHeader } from './src/components/organisms/profile-header';
import { theme } from './src/theme/tokens';

export default function App() {
  const [notificationCount, setNotificationCount] = useState(1);

  function handleNotificationsPress() {
    if (notificationCount === 0) {
      Alert.alert(
        'Notificaciones',
        'No tienes notificaciones pendientes.',
      );
      return;
    }

    const message =
      notificationCount === 1
        ? 'Tienes 1 notificación sin leer.'
        : `Tienes ${notificationCount} notificaciones sin leer.`;

    Alert.alert('Notificaciones', message, [
      {
        text: 'Cerrar',
        style: 'cancel',
      },
      {
        text: 'Marcar como leídas',
        onPress: () => setNotificationCount(0),
      },
    ]);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="dark" />

        <View style={styles.content}>
          <ProfileHeader
            name="Sadek Hossen"
            email="sadekbranding@gmail.com"
            avatarSource={require('./assets/images/avatar.png')}
            bellSource={require('./assets/images/bell.png')}
            notificationCount={notificationCount}
            onNotificationsPress={handleNotificationsPress}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xxl,
  },
});