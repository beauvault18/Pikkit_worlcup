// Color palette — Pikkit-aligned dark theme
// Ultra-dark surfaces, minimal borders, green/red status accents

// Utility: convert hex + decimal opacity to rgba
export const withAlpha = (hex, opacity) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export const colors = {
  // Backgrounds — true black base
  background: '#0A0A0A',
  cardBackground: '#141414',
  cardBackgroundLight: '#1C1C1C',

  // Surface hierarchy
  surface: '#111111',
  surfaceElevated: '#181818',
  surfacePressed: '#222222',

  // Primary actions
  primary: '#00D26A',
  primaryDark: '#00A854',

  // World Cup accent
  gold: '#FFD700',
  goldDark: '#DAA520',

  // Status colors — bright green/red
  win: '#00D26A',
  loss: '#FF3B30',
  pending: '#FF9500',
  push: '#5E5CE6',
  draw: '#5E5CE6',

  // Text — high contrast hierarchy
  textPrimary: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#48484A',

  // Button text (dark text on colored backgrounds)
  buttonText: '#000000',

  // Borders — ultra-subtle
  border: '#1C1C1E',
  borderLight: '#2C2C2E',
  divider: '#1C1C1E',

  // Social
  online: '#00D26A',
  offline: '#48484A',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.6)',

  // Leaderboard medals
  silver: '#C0C0C0',
  bronze: '#CD7F32',

  // Confidence levels
  confidence: {
    1: '#48484A',
    2: '#8E8E93',
    3: '#FF9500',
    4: '#FF6B00',
    5: '#FF3B30',
  },

  // Bet type accents — left-bar colors
  betType: {
    match_result: '#5E5CE6',
    over_under_goals: '#FF9500',
    btts: '#30D158',
    correct_score: '#BF5AF2',
    first_goalscorer: '#FFD60A',
    asian_handicap: '#64D2FF',
    outright_winner: '#FFD60A',
    player_prop: '#FF6B6B',
  },
};
