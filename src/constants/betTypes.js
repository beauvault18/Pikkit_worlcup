// Soccer-specific bet types for FIFA World Cup 2026

export const betTypes = [
  {
    id: 'match_result',
    name: 'Match Result',
    shortName: '1X2',
    description: 'Predict the match outcome: Home win, Draw, or Away win',
    icon: '1X2',
  },
  {
    id: 'over_under_goals',
    name: 'Over/Under Goals',
    shortName: 'O/U',
    description: 'Predict if total goals will be over or under a line',
    icon: 'O/U',
  },
  {
    id: 'btts',
    name: 'Both Teams to Score',
    shortName: 'BTTS',
    description: 'Will both teams score at least one goal?',
    icon: 'GG',
  },
  {
    id: 'correct_score',
    name: 'Correct Score',
    shortName: 'CS',
    description: 'Predict the exact final score',
    icon: 'CS',
  },
  {
    id: 'first_goalscorer',
    name: 'First Goalscorer',
    shortName: 'FGS',
    description: 'Predict which player scores the first goal',
    icon: 'FG',
  },
  {
    id: 'asian_handicap',
    name: 'Asian Handicap',
    shortName: 'AH',
    description: 'Bet with a goal handicap applied to one team',
    icon: 'AH',
  },
  {
    id: 'outright_winner',
    name: 'Outright Winner',
    shortName: 'OW',
    description: 'Predict the tournament winner',
    icon: 'OW',
  },
  {
    id: 'player_prop',
    name: 'Player Prop',
    shortName: 'PP',
    description: 'Bet on individual player performance stats',
    icon: 'PP',
  },
];

// Common goal lines for over/under
export const goalLines = ['0.5', '1.5', '2.5', '3.5', '4.5'];

// Match result options
export const matchResultOptions = [
  { id: '1', label: 'Home Win', shortLabel: '1' },
  { id: 'X', label: 'Draw', shortLabel: 'X' },
  { id: '2', label: 'Away Win', shortLabel: '2' },
];

// Get bet type by ID
export const getBetTypeById = (id) => {
  return betTypes.find(bt => bt.id === id) || betTypes[0];
};
