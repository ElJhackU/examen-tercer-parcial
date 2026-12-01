import {
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '../../theme/tokens';
import {
  SettingsRow,
  type SettingsRowProps,
} from '../molecules/settings-row';

export type SettingsMenuItem = Omit<
  SettingsRowProps,
  'style'
> & {
  id: string;
};

type SettingsMenuProps = {
  accountItem: SettingsMenuItem;
  items: readonly SettingsMenuItem[];
  style?: StyleProp<ViewStyle>;
};

export function SettingsMenu({
  accountItem,
  items,
  style,
}: SettingsMenuProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <SettingsRow
            {...accountItem}
            style={styles.accountRow}
          />
        </View>
      </View>

      {items.length > 0 ? (
        <View style={styles.card}>
          <View style={styles.cardContent}>
            {items.map(({ id, ...item }) => (
              <SettingsRow key={id} {...item} />
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: theme.spacing.md,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderCurve: 'continuous',
    boxShadow: theme.shadow.card,
  },

  cardContent: {
    borderRadius: theme.radius.card,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },

  accountRow: {
    minHeight:
      theme.size.touchTarget + theme.spacing.xl,
  },
});