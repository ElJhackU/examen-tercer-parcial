export const theme = {
  colors: {
    background: '#F6F6F6',
    surface: '#FFFFFF',
    text: '#28323C',
    textSecondary: '#7B8188',
    notification: '#F54B4B',
    notificationText: '#FFFFFF',
    selected: '#2DB879',
    pressed: '#EEEEEE',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
  },

  radius: {
    card: 12,
    round: 999,
  },

  fontSize: {
    caption: 11,
    body: 14,
    title: 16,
    badge: 9,
  },

  size: {
    avatar: 40,
    icon: 22,
    touchTarget: 44,
    badge: 14,
  },

  shadow: {
    card: '0 2px 6px rgba(0, 0, 0, 0.06)',
  },
} as const;