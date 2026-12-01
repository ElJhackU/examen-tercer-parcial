import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '../../theme/tokens';
import { NavigationItem } from '../molecules/navigation-item';

type BottomNavigationProps = {
  onProfilePress: () => void;
};

export function BottomNavigation({
  onProfilePress,
}: BottomNavigationProps) {
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <View style={styles.bar}>
        <NavigationItem
          label="Inicio"
          iconSource={require('../../../assets/icons/home.png')}
        />

        <NavigationItem
          label="Reservas"
          iconSource={require('../../../assets/icons/bookings.png')}
        />

        <NavigationItem
          label="Perfil"
          iconSource={require('../../../assets/icons/profile.png')}
          selected
          onPress={onProfilePress}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radius.card,
    borderTopRightRadius: theme.radius.card,
    boxShadow: theme.shadow.card,
  },

  bar: {
    minHeight:
      theme.size.touchTarget +
      theme.spacing.lg +
      theme.spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
});