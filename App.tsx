import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import appConfig from './app.json';
import { AppText } from './src/components/atoms/app-text';
import type { SettingsMenuItem } from './src/components/organisms/settings-menu';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { theme } from './src/theme/tokens';

type Editor = 'name' | 'feedback' | 'rating';

const icons = {
  account: require('./assets/icons/account.png'),
  edit: require('./assets/icons/edit.png'),
  language: require('./assets/icons/language.png'),
  feedback: require('./assets/icons/feedback.png'),
  star: require('./assets/icons/star.png'),
  version: require('./assets/icons/version.png'),
  chevron: require('./assets/icons/chevron-right.png'),
};

const editorTitles: Record<Editor, string> = {
  name: 'Nombre del perfil',
  feedback: 'Comentario',
  rating: 'Calificación del 1 al 5',
};

export default function App() {
  const [name, setName] = useState('Sadek Hossen');
  const [notificationCount, setNotificationCount] = useState(1);
  const [language, setLanguage] = useState<'en' | 'es'>('en');
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState<number | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [draft, setDraft] = useState('');

  const labels =
    language === 'en'
      ? {
          account: 'Account setting',
          language: 'Language',
          feedback: 'Feedback',
          rating: 'Rate us',
          version: 'New Version',
        }
      : {
          account: 'Ajustes de cuenta',
          language: 'Idioma',
          feedback: 'Comentarios',
          rating: 'Califícanos',
          version: 'Nueva versión',
        };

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

  function openEditor(nextEditor: Editor) {
    if (nextEditor === 'name') {
      setDraft(name);
    } else if (nextEditor === 'feedback') {
      setDraft(feedback);
    } else {
      setDraft(rating === null ? '' : String(rating));
    }

    setEditor(nextEditor);
  }

  function saveEditor() {
    if (!editor) {
      return;
    }

    const value = draft.trim();

    if (!value) {
      Alert.alert(
        'Campo vacío',
        'Escribe un valor antes de guardar.',
      );
      return;
    }

    if (editor === 'name') {
      setName(value);
    } else if (editor === 'feedback') {
      setFeedback(value);
    } else {
      const nextRating = Number(value);

      if (
        !Number.isInteger(nextRating) ||
        nextRating < 1 ||
        nextRating > 5
      ) {
        Alert.alert(
          'Calificación inválida',
          'Escribe un número del 1 al 5.',
        );
        return;
      }

      setRating(nextRating);
    }

    setEditor(null);
  }

  function handleLanguagePress() {
    Alert.alert(
      'Idioma del menú',
      language === 'en' ? 'Actual: English' : 'Actual: Español',
      [
        {
          text: 'English',
          onPress: () => setLanguage('en'),
        },
        {
          text: 'Español',
          onPress: () => setLanguage('es'),
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ],
    );
  }

  function handleLogout() {
    setName('Sadek Hossen');
    setNotificationCount(1);
    setLanguage('en');
    setFeedback('');
    setRating(null);
    setDraft('');
    setEditor(null);
  }

  const menuItems: SettingsMenuItem[] = [
    {
      id: 'language',
      label: labels.language,
      iconSource: icons.language,
      trailingIconSource: icons.chevron,
      onPress: handleLanguagePress,
    },
    {
      id: 'feedback',
      label: labels.feedback,
      iconSource: icons.feedback,
      trailingIconSource: icons.chevron,
      onPress: () => openEditor('feedback'),
    },
    {
      id: 'rating',
      label: labels.rating,
      iconSource: icons.star,
      trailingIconSource: icons.chevron,
      onPress: () => openEditor('rating'),
    },
    {
      id: 'version',
      label: labels.version,
      iconSource: icons.version,
      trailingIconSource: icons.chevron,
      onPress: () =>
        Alert.alert(
          'Versión instalada',
          appConfig.expo.version,
        ),
    },
  ];

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <ProfileScreen
        header={{
          name,
          email: 'sadekbranding@gmail.com',
          avatarSource: require('./assets/images/avatar.png'),
          bellSource: require('./assets/images/bell.png'),
          notificationCount,
          onNotificationsPress: handleNotificationsPress,
        }}
        accountItem={{
          id: 'account',
          label: labels.account,
          iconSource: icons.account,
          trailingIconSource: icons.edit,
          onPress: () => openEditor('name'),
        }}
        items={menuItems}
        logoutLabel={
          language === 'en' ? 'Logout' : 'Cerrar sesión'
        }
        onLogout={handleLogout}
      />

      <Modal
        visible={editor !== null}
        presentationStyle="fullScreen"
        onRequestClose={() => setEditor(null)}
      >
        <SafeAreaView style={styles.screen}>
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={
              process.env.EXPO_OS === 'ios'
                ? 'padding'
                : 'height'
            }
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.editorContent}
            >
              <AppText variant="title">
                {editor ? editorTitles[editor] : ''}
              </AppText>

              <TextInput
                value={draft}
                onChangeText={setDraft}
                accessibilityLabel={
                  editor ? editorTitles[editor] : 'Valor'
                }
                keyboardType={
                  editor === 'rating'
                    ? 'number-pad'
                    : 'default'
                }
                multiline={editor === 'feedback'}
                maxLength={
                  editor === 'rating' ? 1 : undefined
                }
                placeholder="Escribe aquí"
                placeholderTextColor={
                  theme.colors.textSecondary
                }
                style={[
                  styles.input,
                  editor === 'feedback' &&
                    styles.feedbackInput,
                ]}
              />

              <AppText variant="caption">
                Los cambios se guardan solo durante esta sesión.
              </AppText>

              <View style={styles.actions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setEditor(null)}
                  style={({ pressed }) => [
                    styles.action,
                    styles.cancelAction,
                    pressed && styles.actionPressed,
                  ]}
                >
                  <AppText>Cancelar</AppText>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={saveEditor}
                  style={({ pressed }) => [
                    styles.action,
                    styles.saveAction,
                    pressed && styles.actionPressed,
                  ]}
                >
                  <AppText style={styles.saveText}>
                    Guardar
                  </AppText>
                </Pressable>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  editorContent: {
    padding: theme.spacing.xl,
    gap: theme.spacing.lg,
  },

  input: {
    minHeight: theme.size.touchTarget,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.textSecondary,
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    fontSize: theme.fontSize.body,
  },

  feedbackInput: {
    minHeight: theme.size.touchTarget * 3,
    textAlignVertical: 'top',
  },

  actions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },

  action: {
    flex: 1,
    minHeight: theme.size.touchTarget,
    padding: theme.spacing.md,
    borderRadius: theme.radius.card,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelAction: {
    backgroundColor: theme.colors.pressed,
  },

  saveAction: {
    backgroundColor: theme.colors.notification,
  },

  saveText: {
    color: theme.colors.notificationText,
  },

  actionPressed: {
    opacity: 0.7,
  },
});
