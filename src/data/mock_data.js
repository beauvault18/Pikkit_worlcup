// Mock data — 10 bot users + "you", all in a group
// Each bot has 3 bets and a random bracket
// Used for dev/demo when Firebase is not connected

import { WORLD_CUP_2026, BRACKET_STRUCTURE } from '../constants/worldcup';
import { worldcupTeams } from './worldcup_teams';

// ── Seeded random (deterministic) ──────────────────
let _seed = 42;
const seededRandom = () => {
  _seed = (_seed * 16807 + 0) % 2147483647;
  return (_seed - 1) / 2147483646;
};
const pick = (arr) => arr[Math.floor(seededRandom() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ── Your user ──────────────────────────────────────
export const MOCK_ME = {
  uid: 'me-user-001',
  displayName: 'You',
  email: 'you@lockitin.app',
  createdAt: '2025-12-01T00:00:00.000Z',
  stats: { totalPicks: 9, bracketComplete: true },
  friends: [],
  groups: ['mock-group-001'],
};

// ── 10 Bot users ───────────────────────────────────
const BOT_NAMES = [
  'Jake Martinez',
  'Tyler Wilson',
  'Aiden Brooks',
  'Marcus Johnson',
  'Dylan Patel',
  'Chris Thompson',
  'Nate Rodriguez',
  'Jordan Lee',
  'Ryan Kim',
  'Brandon Davis',
];

export const MOCK_USERS = BOT_NAMES.map((name, i) => ({
  uid: `bot-user-${String(i + 1).padStart(3, '0')}`,
  displayName: name,
  email: `${name.split(' ')[0].toLowerCase()}@lockitin.app`,
  createdAt: '2025-12-15T00:00:00.000Z',
  stats: {
    totalPicks: Math.floor(seededRandom() * 8) + 1,
    bracketComplete: true,
  },
  friends: ['me-user-001'],
  groups: ['mock-group-001'],
}));

// Add friends list to me
MOCK_ME.friends = MOCK_USERS.map(u => u.uid);

// ── Group ──────────────────────────────────────────
export const MOCK_GROUP = {
  id: 'mock-group-001',
  name: 'World Cup Squad',
  inviteCode: 'WC2026',
  createdBy: 'me-user-001',
  createdAt: '2025-12-01T00:00:00.000Z',
  members: ['me-user-001', ...MOCK_USERS.map(u => u.uid)],
};

// ── Generate random brackets ───────────────────────
const groupIds = Object.keys(WORLD_CUP_2026.groups);
const confirmedTeams = worldcupTeams.filter(t => !t.isTBD);

const generateRandomBracket = () => {
  const groupPredictions = {};
  const bracketPredictions = {};

  // Pick 3 random advancers per group (top 2 + 3rd-place qualifier)
  groupIds.forEach(gid => {
    const groupTeams = confirmedTeams.filter(t => t.group === gid);
    const shuffled = shuffle(groupTeams);
    groupPredictions[gid] = shuffled.slice(0, Math.min(3, shuffled.length)).map(t => t.code);
  });

  // Build top-2 advancers list for R32 matchups 0-11
  const advancers = [];
  groupIds.forEach(gid => {
    const preds = groupPredictions[gid] || [];
    advancers.push(preds[0] || null);
    advancers.push(preds[1] || null);
  });

  // Build 3rd-place teams for R32 matchups 12-15
  const thirdPlace = [];
  groupIds.forEach(gid => {
    const preds = groupPredictions[gid] || [];
    if (preds[2]) thirdPlace.push(preds[2]);
  });

  // R32 matchups 0-11: top-2 advancers
  const r32Teams = [];
  for (let i = 0; i < 12; i++) {
    const teamA = advancers[i * 2] || null;
    const teamB = advancers[i * 2 + 1] || null;
    const winner = seededRandom() > 0.5 ? teamA : teamB;
    if (winner) {
      bracketPredictions[`R0-M${i}`] = winner;
    }
    r32Teams.push(winner);
  }

  // R32 matchups 12-15: 3rd-place qualifiers
  for (let i = 0; i < 4 && i * 2 + 1 < thirdPlace.length; i++) {
    const teamA = thirdPlace[i * 2];
    const teamB = thirdPlace[i * 2 + 1];
    const winner = seededRandom() > 0.5 ? teamA : teamB;
    if (winner) {
      bracketPredictions[`R0-M${12 + i}`] = winner;
    }
    r32Teams.push(winner);
  }

  // Subsequent rounds
  let prevWinners = r32Teams;
  for (let roundIdx = 1; roundIdx < BRACKET_STRUCTURE.rounds.length; roundIdx++) {
    const count = BRACKET_STRUCTURE.matchesPerRound[roundIdx];
    const roundWinners = [];
    for (let m = 0; m < count; m++) {
      const teamA = prevWinners[m * 2] || null;
      const teamB = prevWinners[m * 2 + 1] || null;
      let winner = null;
      if (teamA && teamB) {
        winner = seededRandom() > 0.5 ? teamA : teamB;
      } else {
        winner = teamA || teamB;
      }
      if (winner) {
        bracketPredictions[`R${roundIdx}-M${m}`] = winner;
      }
      roundWinners.push(winner);
    }
    prevWinners = roundWinners;
  }

  return { groupPredictions, bracketPredictions };
};

// Generate bracket for each bot
export const MOCK_BRACKETS = {};
MOCK_USERS.forEach(user => {
  MOCK_BRACKETS[user.uid] = {
    uid: user.uid,
    ...generateRandomBracket(),
    updatedAt: '2026-01-15T00:00:00.000Z',
  };
});

// ── Generate 3 bets per bot ────────────────────────
const BET_TEMPLATES = [
  // Match Result
  (i) => ({
    betType: 'match_result',
    team: pick(['USA', 'Brazil', 'Argentina', 'Germany', 'France', 'England', 'Spain', 'Netherlands']),
    opponent: pick(['Mexico', 'Morocco', 'Japan', 'South Korea', 'Switzerland', 'Belgium', 'Portugal', 'Uruguay']),
    matchResult: pick(['home', 'draw', 'away']),
    odds: pick(['-110', '+120', '+150', '-130', '+200', '+250']),
    confidence: Math.ceil(seededRandom() * 5),
    status: 'pending',
  }),
  // Over/Under Goals
  (i) => ({
    betType: 'over_under_goals',
    team: pick(['Brazil', 'Argentina', 'Germany', 'France', 'Spain']),
    opponent: pick(['Morocco', 'Japan', 'Mexico', 'Netherlands', 'England']),
    goalsLine: pick(['1.5', '2.5', '3.5']),
    goalsOverUnder: pick(['over', 'under']),
    odds: pick(['-115', '-105', '+100', '-120', '+110']),
    confidence: Math.ceil(seededRandom() * 5),
    status: 'pending',
  }),
  // BTTS
  (i) => ({
    betType: 'btts',
    team: pick(['England', 'Spain', 'Portugal', 'Belgium', 'Germany']),
    opponent: pick(['Croatia', 'Uruguay', 'Colombia', 'Egypt', 'Senegal']),
    btts: seededRandom() > 0.5,
    odds: pick(['-110', '+100', '-105', '+110', '-115']),
    confidence: Math.ceil(seededRandom() * 5),
    status: 'pending',
  }),
  // Correct Score
  (i) => ({
    betType: 'correct_score',
    team: pick(['USA', 'France', 'Argentina', 'Brazil']),
    opponent: pick(['Paraguay', 'Senegal', 'Algeria', 'Morocco']),
    correctScore: pick(['2-1', '1-0', '3-1', '2-0', '1-1']),
    odds: pick(['+450', '+550', '+600', '+800', '+400']),
    confidence: Math.ceil(seededRandom() * 5),
    status: 'pending',
  }),
  // First Goalscorer
  (i) => ({
    betType: 'first_goalscorer',
    team: pick(['France', 'Argentina', 'Brazil', 'England', 'Germany']),
    opponent: pick(['Senegal', 'Algeria', 'Morocco', 'Croatia', 'Ecuador']),
    firstGoalscorer: pick(['Mbappé', 'Messi', 'Vinicius Jr.', 'Kane', 'Musiala', 'Haaland']),
    odds: pick(['+300', '+400', '+350', '+500', '+250']),
    confidence: Math.ceil(seededRandom() * 5),
    status: 'pending',
  }),
  // Player Prop
  (i) => ({
    betType: 'player_prop',
    team: pick(['Argentina', 'France', 'Brazil', 'Spain', 'Portugal']),
    opponent: pick(['Algeria', 'Senegal', 'Haiti', 'Cape Verde', 'Colombia']),
    playerName: pick(['Messi', 'Mbappé', 'Neymar', 'Pedri', 'Bruno Fernandes']),
    statCategory: pick(['goals', 'assists', 'shots_on_target']),
    statLine: pick(['0.5', '1.5', '2.5']),
    overUnder: pick(['over', 'under']),
    odds: pick(['-120', '+130', '-110', '+150', '-105']),
    confidence: Math.ceil(seededRandom() * 5),
    status: 'pending',
  }),
];

export const MOCK_BOT_PICKS = {};
MOCK_USERS.forEach((user, userIdx) => {
  const picks = [];
  for (let b = 0; b < 3; b++) {
    const template = BET_TEMPLATES[(userIdx * 3 + b) % BET_TEMPLATES.length];
    const betData = template(userIdx);
    const daysAgo = Math.floor(seededRandom() * 30) + 1;
    const createdAt = new Date(Date.now() - daysAgo * 86400000).toISOString();
    picks.push({
      id: `mock-pick-${user.uid}-${b}`,
      sport: 'worldcup',
      createdAt,
      resolvedAt: null,
      isPublic: true,
      notes: null,
      matchResult: null,
      goalsLine: null,
      goalsOverUnder: null,
      btts: null,
      correctScore: null,
      firstGoalscorer: null,
      handicapLine: null,
      playerName: null,
      statCategory: null,
      statLine: null,
      overUnder: null,
      ...betData,
    });
  }
  MOCK_BOT_PICKS[user.uid] = picks;
});

// ── My picks (pre-seeded) ──────────────────────────
export const MOCK_MY_PICKS = [
  {
    id: 'my-pick-001',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-01-20T14:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'match_result',
    team: 'United States',
    opponent: 'Paraguay',
    matchResult: 'home',
    odds: '-130',
    confidence: 4,
    notes: 'USA home opener, crowd factor',
    goalsLine: null, goalsOverUnder: null, btts: null, correctScore: null,
    firstGoalscorer: null, handicapLine: null, playerName: null,
    statCategory: null, statLine: null, overUnder: null,
  },
  {
    id: 'my-pick-002',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-01-22T10:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'over_under_goals',
    team: 'Brazil',
    opponent: 'Morocco',
    goalsLine: '2.5',
    goalsOverUnder: 'over',
    odds: '-110',
    confidence: 3,
    notes: null,
    matchResult: null, btts: null, correctScore: null,
    firstGoalscorer: null, handicapLine: null, playerName: null,
    statCategory: null, statLine: null, overUnder: null,
  },
  {
    id: 'my-pick-003',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-01-25T08:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'first_goalscorer',
    team: 'France',
    opponent: 'Senegal',
    firstGoalscorer: 'Mbappé',
    odds: '+300',
    confidence: 2,
    notes: 'Mbappé always starts strong',
    matchResult: null, goalsLine: null, goalsOverUnder: null,
    btts: null, correctScore: null, handicapLine: null,
    playerName: null, statCategory: null, statLine: null, overUnder: null,
  },
  {
    id: 'my-pick-004',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-01-28T12:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'btts',
    team: 'England',
    opponent: 'Croatia',
    btts: true,
    odds: '-105',
    confidence: 4,
    notes: null,
    matchResult: null, goalsLine: null, goalsOverUnder: null,
    correctScore: null, firstGoalscorer: null, handicapLine: null,
    playerName: null, statCategory: null, statLine: null, overUnder: null,
  },
  {
    id: 'my-pick-005',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-02-01T09:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'player_prop',
    team: 'Argentina',
    opponent: 'Algeria',
    playerName: 'Messi',
    statCategory: 'assists',
    statLine: '0.5',
    overUnder: 'over',
    odds: '+120',
    confidence: 5,
    notes: 'Last WC, he\'ll be dishing',
    matchResult: null, goalsLine: null, goalsOverUnder: null,
    btts: null, correctScore: null, firstGoalscorer: null, handicapLine: null,
  },
  {
    id: 'my-pick-006',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-02-03T15:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'correct_score',
    team: 'Germany',
    opponent: 'Curaçao',
    correctScore: '3-0',
    odds: '+500',
    confidence: 2,
    notes: null,
    matchResult: null, goalsLine: null, goalsOverUnder: null,
    btts: null, firstGoalscorer: null, handicapLine: null,
    playerName: null, statCategory: null, statLine: null, overUnder: null,
  },
  {
    id: 'my-pick-007',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-02-04T11:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'match_result',
    team: 'Spain',
    opponent: 'Cape Verde',
    matchResult: 'home',
    odds: '-200',
    confidence: 5,
    notes: 'Easy money',
    goalsLine: null, goalsOverUnder: null, btts: null, correctScore: null,
    firstGoalscorer: null, handicapLine: null, playerName: null,
    statCategory: null, statLine: null, overUnder: null,
  },
  {
    id: 'my-pick-008',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-02-05T08:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'over_under_goals',
    team: 'Netherlands',
    opponent: 'Japan',
    goalsLine: '3.5',
    goalsOverUnder: 'over',
    odds: '+140',
    confidence: 3,
    notes: null,
    matchResult: null, btts: null, correctScore: null,
    firstGoalscorer: null, handicapLine: null, playerName: null,
    statCategory: null, statLine: null, overUnder: null,
  },
  {
    id: 'my-pick-009',
    sport: 'worldcup',
    status: 'pending',
    createdAt: '2026-02-06T16:00:00.000Z',
    resolvedAt: null,
    isPublic: true,
    betType: 'match_result',
    team: 'Argentina',
    opponent: 'Algeria',
    matchResult: 'home',
    odds: '-180',
    confidence: 5,
    notes: 'Messi\'s last dance',
    goalsLine: null, goalsOverUnder: null, btts: null, correctScore: null,
    firstGoalscorer: null, handicapLine: null, playerName: null,
    statCategory: null, statLine: null, overUnder: null,
  },
];

// ── Lookup maps ────────────────────────────────────
const allUsers = [MOCK_ME, ...MOCK_USERS];
export const MOCK_USER_MAP = {};
allUsers.forEach(u => { MOCK_USER_MAP[u.uid] = u; });

export const MOCK_GROUP_MAP = { [MOCK_GROUP.id]: MOCK_GROUP };
