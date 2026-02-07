// Form validation helpers for pick creation

export const validatePick = (pickData) => {
  const errors = [];

  // Common: need at least a team for most bet types
  if (pickData.betType !== 'outright_winner' && pickData.betType !== 'player_prop') {
    if (!pickData.team) errors.push('Team is required.');
    if (!pickData.opponent) errors.push('Opponent is required.');
  }

  // Odds required
  if (!pickData.odds) errors.push('Odds are required.');

  // Bet-type specific validation
  switch (pickData.betType) {
    case 'match_result':
      if (!pickData.matchResult) errors.push('Select Home, Draw, or Away.');
      break;

    case 'over_under_goals':
      if (!pickData.goalsLine) errors.push('Goals line is required.');
      if (!pickData.goalsOverUnder) errors.push('Select Over or Under.');
      break;

    case 'btts':
      if (pickData.btts == null) errors.push('Select Yes or No for BTTS.');
      break;

    case 'correct_score':
      if (!pickData.correctScore) errors.push('Enter the predicted score.');
      break;

    case 'first_goalscorer':
      if (!pickData.firstGoalscorer) errors.push('Enter the goalscorer name.');
      break;

    case 'asian_handicap':
      if (!pickData.team) errors.push('Team is required.');
      if (!pickData.handicapLine) errors.push('Handicap line is required.');
      break;

    case 'outright_winner':
      if (!pickData.team) errors.push('Select a team.');
      break;

    case 'player_prop':
      if (!pickData.playerName) errors.push('Player name is required.');
      if (!pickData.statCategory) errors.push('Stat category is required.');
      // For numeric stats, need line and direction
      if (pickData.statCategory && pickData.statCategory !== 'anytime_goalscorer') {
        if (!pickData.statLine) errors.push('Stat line is required.');
        if (!pickData.overUnder) errors.push('Select Over or Under.');
      }
      break;

    default:
      break;
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate odds format (American: +150, -110 or decimal: 1.50, 2.25)
export const isValidOdds = (odds) => {
  if (!odds) return false;
  const trimmed = odds.trim();
  // American odds: +100, -110, etc
  if (/^[+-]\d+$/.test(trimmed)) return true;
  // Decimal odds: 1.5, 2.25, etc
  if (/^\d+(\.\d+)?$/.test(trimmed)) return true;
  return false;
};
