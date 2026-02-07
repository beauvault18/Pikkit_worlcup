// All 48 FIFA World Cup 2026 teams — flat array for autocomplete
// Includes group assignment, flag, and country code

export const worldcupTeams = [
  // Group A
  { name: 'Mexico', code: 'MEX', flag: '\u{1F1F2}\u{1F1FD}', group: 'A' },
  { name: 'South Africa', code: 'RSA', flag: '\u{1F1FF}\u{1F1E6}', group: 'A' },
  { name: 'South Korea', code: 'KOR', flag: '\u{1F1F0}\u{1F1F7}', group: 'A' },
  { name: 'UEFA Playoff D Winner', code: 'TBD-A4', flag: '\u{1F3F3}\u{FE0F}', group: 'A', isTBD: true },

  // Group B
  { name: 'Canada', code: 'CAN', flag: '\u{1F1E8}\u{1F1E6}', group: 'B' },
  { name: 'Switzerland', code: 'SUI', flag: '\u{1F1E8}\u{1F1ED}', group: 'B' },
  { name: 'Qatar', code: 'QAT', flag: '\u{1F1F6}\u{1F1E6}', group: 'B' },
  { name: 'UEFA Playoff A Winner', code: 'TBD-B4', flag: '\u{1F3F3}\u{FE0F}', group: 'B', isTBD: true },

  // Group C
  { name: 'Brazil', code: 'BRA', flag: '\u{1F1E7}\u{1F1F7}', group: 'C' },
  { name: 'Morocco', code: 'MAR', flag: '\u{1F1F2}\u{1F1E6}', group: 'C' },
  { name: 'Haiti', code: 'HAI', flag: '\u{1F1ED}\u{1F1F9}', group: 'C' },
  { name: 'Scotland', code: 'SCO', flag: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}', group: 'C' },

  // Group D
  { name: 'United States', code: 'USA', flag: '\u{1F1FA}\u{1F1F8}', group: 'D' },
  { name: 'Paraguay', code: 'PAR', flag: '\u{1F1F5}\u{1F1FE}', group: 'D' },
  { name: 'Australia', code: 'AUS', flag: '\u{1F1E6}\u{1F1FA}', group: 'D' },
  { name: 'UEFA Playoff C Winner', code: 'TBD-D4', flag: '\u{1F3F3}\u{FE0F}', group: 'D', isTBD: true },

  // Group E
  { name: 'Germany', code: 'GER', flag: '\u{1F1E9}\u{1F1EA}', group: 'E' },
  { name: 'Cura\u00E7ao', code: 'CUW', flag: '\u{1F1E8}\u{1F1FC}', group: 'E' },
  { name: 'Ivory Coast', code: 'CIV', flag: '\u{1F1E8}\u{1F1EE}', group: 'E' },
  { name: 'Ecuador', code: 'ECU', flag: '\u{1F1EA}\u{1F1E8}', group: 'E' },

  // Group F
  { name: 'Netherlands', code: 'NED', flag: '\u{1F1F3}\u{1F1F1}', group: 'F' },
  { name: 'Japan', code: 'JPN', flag: '\u{1F1EF}\u{1F1F5}', group: 'F' },
  { name: 'UEFA Playoff B Winner', code: 'TBD-F3', flag: '\u{1F3F3}\u{FE0F}', group: 'F', isTBD: true },
  { name: 'Tunisia', code: 'TUN', flag: '\u{1F1F9}\u{1F1F3}', group: 'F' },

  // Group G
  { name: 'Belgium', code: 'BEL', flag: '\u{1F1E7}\u{1F1EA}', group: 'G' },
  { name: 'Egypt', code: 'EGY', flag: '\u{1F1EA}\u{1F1EC}', group: 'G' },
  { name: 'Iran', code: 'IRN', flag: '\u{1F1EE}\u{1F1F7}', group: 'G' },
  { name: 'New Zealand', code: 'NZL', flag: '\u{1F1F3}\u{1F1FF}', group: 'G' },

  // Group H
  { name: 'Spain', code: 'ESP', flag: '\u{1F1EA}\u{1F1F8}', group: 'H' },
  { name: 'Cape Verde', code: 'CPV', flag: '\u{1F1E8}\u{1F1FB}', group: 'H' },
  { name: 'Saudi Arabia', code: 'KSA', flag: '\u{1F1F8}\u{1F1E6}', group: 'H' },
  { name: 'Uruguay', code: 'URU', flag: '\u{1F1FA}\u{1F1FE}', group: 'H' },

  // Group I
  { name: 'France', code: 'FRA', flag: '\u{1F1EB}\u{1F1F7}', group: 'I' },
  { name: 'Senegal', code: 'SEN', flag: '\u{1F1F8}\u{1F1F3}', group: 'I' },
  { name: 'Norway', code: 'NOR', flag: '\u{1F1F3}\u{1F1F4}', group: 'I' },
  { name: 'Playoff 2 Winner', code: 'TBD-I4', flag: '\u{1F3F3}\u{FE0F}', group: 'I', isTBD: true },

  // Group J
  { name: 'Argentina', code: 'ARG', flag: '\u{1F1E6}\u{1F1F7}', group: 'J' },
  { name: 'Algeria', code: 'ALG', flag: '\u{1F1E9}\u{1F1FF}', group: 'J' },
  { name: 'Austria', code: 'AUT', flag: '\u{1F1E6}\u{1F1F9}', group: 'J' },
  { name: 'Jordan', code: 'JOR', flag: '\u{1F1EF}\u{1F1F4}', group: 'J' },

  // Group K
  { name: 'Portugal', code: 'POR', flag: '\u{1F1F5}\u{1F1F9}', group: 'K' },
  { name: 'Colombia', code: 'COL', flag: '\u{1F1E8}\u{1F1F4}', group: 'K' },
  { name: 'Uzbekistan', code: 'UZB', flag: '\u{1F1FA}\u{1F1FF}', group: 'K' },
  { name: 'Playoff 1 Winner', code: 'TBD-K4', flag: '\u{1F3F3}\u{FE0F}', group: 'K', isTBD: true },

  // Group L
  { name: 'England', code: 'ENG', flag: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}', group: 'L' },
  { name: 'Croatia', code: 'CRO', flag: '\u{1F1ED}\u{1F1F7}', group: 'L' },
  { name: 'Ghana', code: 'GHA', flag: '\u{1F1EC}\u{1F1ED}', group: 'L' },
  { name: 'Panama', code: 'PAN', flag: '\u{1F1F5}\u{1F1E6}', group: 'L' },
];

// Get confirmed teams only (exclude TBD)
export const getConfirmedTeams = () => worldcupTeams.filter(t => !t.isTBD);

// Get teams by group
export const getTeamsByGroup = (group) => worldcupTeams.filter(t => t.group === group);
