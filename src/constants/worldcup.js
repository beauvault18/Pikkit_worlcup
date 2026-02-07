// FIFA World Cup 2026 — Complete tournament data
// 48 teams, 12 groups, hosted by USA/Canada/Mexico
// June 11 - July 19, 2026

export const WORLD_CUP_2026 = {
  name: 'FIFA World Cup 2026',
  startDate: '2026-06-11',
  endDate: '2026-07-19',
  hosts: ['United States', 'Canada', 'Mexico'],
  totalTeams: 48,

  groups: {
    A: [
      { name: 'Mexico', code: 'MEX', flag: '\u{1F1F2}\u{1F1FD}', confederation: 'CONCACAF' },
      { name: 'South Africa', code: 'RSA', flag: '\u{1F1FF}\u{1F1E6}', confederation: 'CAF' },
      { name: 'South Korea', code: 'KOR', flag: '\u{1F1F0}\u{1F1F7}', confederation: 'AFC' },
      { name: 'UEFA Playoff D Winner', code: 'TBD', flag: '\u{1F3F3}\u{FE0F}', confederation: 'UEFA', isTBD: true },
    ],
    B: [
      { name: 'Canada', code: 'CAN', flag: '\u{1F1E8}\u{1F1E6}', confederation: 'CONCACAF' },
      { name: 'Switzerland', code: 'SUI', flag: '\u{1F1E8}\u{1F1ED}', confederation: 'UEFA' },
      { name: 'Qatar', code: 'QAT', flag: '\u{1F1F6}\u{1F1E6}', confederation: 'AFC' },
      { name: 'UEFA Playoff A Winner', code: 'TBD', flag: '\u{1F3F3}\u{FE0F}', confederation: 'UEFA', isTBD: true },
    ],
    C: [
      { name: 'Brazil', code: 'BRA', flag: '\u{1F1E7}\u{1F1F7}', confederation: 'CONMEBOL' },
      { name: 'Morocco', code: 'MAR', flag: '\u{1F1F2}\u{1F1E6}', confederation: 'CAF' },
      { name: 'Haiti', code: 'HAI', flag: '\u{1F1ED}\u{1F1F9}', confederation: 'CONCACAF' },
      { name: 'Scotland', code: 'SCO', flag: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}', confederation: 'UEFA' },
    ],
    D: [
      { name: 'United States', code: 'USA', flag: '\u{1F1FA}\u{1F1F8}', confederation: 'CONCACAF' },
      { name: 'Paraguay', code: 'PAR', flag: '\u{1F1F5}\u{1F1FE}', confederation: 'CONMEBOL' },
      { name: 'Australia', code: 'AUS', flag: '\u{1F1E6}\u{1F1FA}', confederation: 'AFC' },
      { name: 'UEFA Playoff C Winner', code: 'TBD', flag: '\u{1F3F3}\u{FE0F}', confederation: 'UEFA', isTBD: true },
    ],
    E: [
      { name: 'Germany', code: 'GER', flag: '\u{1F1E9}\u{1F1EA}', confederation: 'UEFA' },
      { name: 'Cura\u00E7ao', code: 'CUW', flag: '\u{1F1E8}\u{1F1FC}', confederation: 'CONCACAF' },
      { name: 'Ivory Coast', code: 'CIV', flag: '\u{1F1E8}\u{1F1EE}', confederation: 'CAF' },
      { name: 'Ecuador', code: 'ECU', flag: '\u{1F1EA}\u{1F1E8}', confederation: 'CONMEBOL' },
    ],
    F: [
      { name: 'Netherlands', code: 'NED', flag: '\u{1F1F3}\u{1F1F1}', confederation: 'UEFA' },
      { name: 'Japan', code: 'JPN', flag: '\u{1F1EF}\u{1F1F5}', confederation: 'AFC' },
      { name: 'UEFA Playoff B Winner', code: 'TBD', flag: '\u{1F3F3}\u{FE0F}', confederation: 'UEFA', isTBD: true },
      { name: 'Tunisia', code: 'TUN', flag: '\u{1F1F9}\u{1F1F3}', confederation: 'CAF' },
    ],
    G: [
      { name: 'Belgium', code: 'BEL', flag: '\u{1F1E7}\u{1F1EA}', confederation: 'UEFA' },
      { name: 'Egypt', code: 'EGY', flag: '\u{1F1EA}\u{1F1EC}', confederation: 'CAF' },
      { name: 'Iran', code: 'IRN', flag: '\u{1F1EE}\u{1F1F7}', confederation: 'AFC' },
      { name: 'New Zealand', code: 'NZL', flag: '\u{1F1F3}\u{1F1FF}', confederation: 'OFC' },
    ],
    H: [
      { name: 'Spain', code: 'ESP', flag: '\u{1F1EA}\u{1F1F8}', confederation: 'UEFA' },
      { name: 'Cape Verde', code: 'CPV', flag: '\u{1F1E8}\u{1F1FB}', confederation: 'CAF' },
      { name: 'Saudi Arabia', code: 'KSA', flag: '\u{1F1F8}\u{1F1E6}', confederation: 'AFC' },
      { name: 'Uruguay', code: 'URU', flag: '\u{1F1FA}\u{1F1FE}', confederation: 'CONMEBOL' },
    ],
    I: [
      { name: 'France', code: 'FRA', flag: '\u{1F1EB}\u{1F1F7}', confederation: 'UEFA' },
      { name: 'Senegal', code: 'SEN', flag: '\u{1F1F8}\u{1F1F3}', confederation: 'CAF' },
      { name: 'Norway', code: 'NOR', flag: '\u{1F1F3}\u{1F1F4}', confederation: 'UEFA' },
      { name: 'Playoff 2 Winner', code: 'TBD', flag: '\u{1F3F3}\u{FE0F}', confederation: 'TBD', isTBD: true },
    ],
    J: [
      { name: 'Argentina', code: 'ARG', flag: '\u{1F1E6}\u{1F1F7}', confederation: 'CONMEBOL' },
      { name: 'Algeria', code: 'ALG', flag: '\u{1F1E9}\u{1F1FF}', confederation: 'CAF' },
      { name: 'Austria', code: 'AUT', flag: '\u{1F1E6}\u{1F1F9}', confederation: 'UEFA' },
      { name: 'Jordan', code: 'JOR', flag: '\u{1F1EF}\u{1F1F4}', confederation: 'AFC' },
    ],
    K: [
      { name: 'Portugal', code: 'POR', flag: '\u{1F1F5}\u{1F1F9}', confederation: 'UEFA' },
      { name: 'Colombia', code: 'COL', flag: '\u{1F1E8}\u{1F1F4}', confederation: 'CONMEBOL' },
      { name: 'Uzbekistan', code: 'UZB', flag: '\u{1F1FA}\u{1F1FF}', confederation: 'AFC' },
      { name: 'Playoff 1 Winner', code: 'TBD', flag: '\u{1F3F3}\u{FE0F}', confederation: 'TBD', isTBD: true },
    ],
    L: [
      { name: 'England', code: 'ENG', flag: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}', confederation: 'UEFA' },
      { name: 'Croatia', code: 'CRO', flag: '\u{1F1ED}\u{1F1F7}', confederation: 'UEFA' },
      { name: 'Ghana', code: 'GHA', flag: '\u{1F1EC}\u{1F1ED}', confederation: 'CAF' },
      { name: 'Panama', code: 'PAN', flag: '\u{1F1F5}\u{1F1E6}', confederation: 'CONCACAF' },
    ],
  },

  // Key schedule dates
  schedule: {
    openingMatch: { date: '2026-06-11', match: 'Mexico vs South Africa', venue: 'Estadio Azteca, Mexico City' },
    usaOpener: { date: '2026-06-12', match: 'USA vs Paraguay', venue: 'SoFi Stadium, Los Angeles' },
    groupStageEnd: '2026-06-27',
    knockoutStart: '2026-06-28',
    final: { date: '2026-07-19', venue: 'MetLife Stadium, New Jersey' },
  },

  // Notable group stage matches
  keyMatches: [
    { date: '2026-06-11', teamA: 'Mexico', teamB: 'South Africa', venue: 'Estadio Azteca', group: 'A' },
    { date: '2026-06-12', teamA: 'United States', teamB: 'Paraguay', venue: 'SoFi Stadium', group: 'D' },
    { date: '2026-06-13', teamA: 'Brazil', teamB: 'Morocco', venue: 'MetLife Stadium', group: 'C' },
    { date: '2026-06-14', teamA: 'Germany', teamB: 'Cura\u00E7ao', venue: 'NRG Stadium', group: 'E' },
    { date: '2026-06-14', teamA: 'Netherlands', teamB: 'Japan', venue: 'AT&T Stadium', group: 'F' },
    { date: '2026-06-15', teamA: 'Spain', teamB: 'Cape Verde', venue: 'Hard Rock Stadium', group: 'H' },
    { date: '2026-06-15', teamA: 'France', teamB: 'Senegal', venue: 'Mercedes-Benz Stadium', group: 'I' },
    { date: '2026-06-16', teamA: 'Argentina', teamB: 'Algeria', venue: 'MetLife Stadium', group: 'J' },
    { date: '2026-06-16', teamA: 'England', teamB: 'Croatia', venue: 'Lincoln Financial Field', group: 'L' },
    { date: '2026-06-17', teamA: 'Portugal', teamB: 'Colombia', venue: 'Levi\'s Stadium', group: 'K' },
    { date: '2026-06-19', teamA: 'United States', teamB: 'Australia', venue: 'Lumen Field', group: 'D' },
  ],
};

// Bracket structure for 48-team World Cup
// Top 2 from each group (24) + 8 best 3rd-place teams = 32 advance
export const BRACKET_STRUCTURE = {
  rounds: ['Round of 32', 'Round of 16', 'Quarter-Finals', 'Semi-Finals', 'Final'],
  matchesPerRound: [16, 8, 4, 2, 1],
  totalMatches: 31,
};

// Get all teams as a flat array (for autocomplete)
export const getAllWorldCupTeams = () => {
  const teams = [];
  Object.entries(WORLD_CUP_2026.groups).forEach(([groupId, groupTeams]) => {
    groupTeams.forEach(team => {
      teams.push({ ...team, group: groupId });
    });
  });
  return teams;
};

// Get teams by group
export const getTeamsByGroup = (groupId) => {
  return WORLD_CUP_2026.groups[groupId] || [];
};

// Get all group IDs
export const getGroupIds = () => Object.keys(WORLD_CUP_2026.groups);

// Lookup a team by its 3-letter code (cached)
const _teamIndex = {};
export const getTeamByCode = (code) => {
  if (!code) return null;
  if (_teamIndex[code]) return _teamIndex[code];
  const allTeams = getAllWorldCupTeams();
  allTeams.forEach(t => { _teamIndex[t.code] = t; });
  return _teamIndex[code] || { code, flag: '', name: code, group: '?' };
};

// Round short labels
export const ROUND_LABELS = ['R32', 'R16', 'QF', 'SF', 'Final'];
export const ROUND_FULL_LABELS = ['Round of 32', 'Round of 16', 'Quarter-Finals', 'Semi-Finals', 'Final'];
