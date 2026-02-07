/**
 * worldcup_history.js
 *
 * Historical FIFA World Cup results for all 42 teams participating in the
 * 2026 World Cup (United States, Mexico, Canada).
 *
 * Covers the four most recent tournaments:
 *   - 2022 (Qatar)
 *   - 2018 (Russia)
 *   - 2014 (Brazil)
 *   - 2010 (South Africa)
 *
 * Each entry contains:
 *   round        - Furthest round reached:
 *                   'Champion', 'Runner-Up', 'Third Place', 'QF',
 *                   'R16', 'Group Stage', or 'DNQ' (did not qualify)
 *   goals        - Total goals scored in the tournament (0 if DNQ)
 *   gamesPlayed  - Total games played in the tournament (0 if DNQ)
 */

// Helper shorthand for teams that did not qualify
const DNQ = { round: 'DNQ', goals: 0, gamesPlayed: 0 };

export const WORLD_CUP_HISTORY = {

  // -----------------------------------------------------------------------
  // MEX - Mexico
  // -----------------------------------------------------------------------
  MEX: {
    2022: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2018: { round: 'R16',         goals: 3, gamesPlayed: 4 },
    2014: { round: 'R16',         goals: 5, gamesPlayed: 4 },
    2010: { round: 'R16',         goals: 4, gamesPlayed: 4 },
  },

  // -----------------------------------------------------------------------
  // RSA - South Africa
  // -----------------------------------------------------------------------
  RSA: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { round: 'Group Stage', goals: 3, gamesPlayed: 3 },
  },

  // -----------------------------------------------------------------------
  // KOR - South Korea
  // -----------------------------------------------------------------------
  KOR: {
    2022: { round: 'R16',         goals: 5, gamesPlayed: 4 },
    2018: { round: 'Group Stage', goals: 3, gamesPlayed: 3 },
    2014: { round: 'Group Stage', goals: 3, gamesPlayed: 3 },
    2010: { round: 'R16',         goals: 6, gamesPlayed: 4 },
  },

  // -----------------------------------------------------------------------
  // CAN - Canada
  // -----------------------------------------------------------------------
  CAN: {
    2022: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // SUI - Switzerland
  // -----------------------------------------------------------------------
  SUI: {
    2022: { round: 'R16',         goals: 5, gamesPlayed: 4 },
    2018: { round: 'R16',         goals: 5, gamesPlayed: 4 },
    2014: { round: 'R16',         goals: 7, gamesPlayed: 4 },
    2010: { round: 'Group Stage', goals: 1, gamesPlayed: 3 },
  },

  // -----------------------------------------------------------------------
  // QAT - Qatar
  // -----------------------------------------------------------------------
  QAT: {
    2022: { round: 'Group Stage', goals: 1, gamesPlayed: 3 },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // BRA - Brazil
  // -----------------------------------------------------------------------
  BRA: {
    2022: { round: 'QF',          goals: 8,  gamesPlayed: 5 },
    2018: { round: 'QF',          goals: 8,  gamesPlayed: 5 },
    2014: { round: 'Third Place', goals: 11, gamesPlayed: 7 },
    2010: { round: 'QF',          goals: 9,  gamesPlayed: 5 },
  },

  // -----------------------------------------------------------------------
  // MAR - Morocco
  // -----------------------------------------------------------------------
  MAR: {
    2022: { round: 'Third Place', goals: 6, gamesPlayed: 7 },
    2018: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // HAI - Haiti
  // -----------------------------------------------------------------------
  HAI: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // SCO - Scotland
  // -----------------------------------------------------------------------
  SCO: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // USA - United States
  // -----------------------------------------------------------------------
  USA: {
    2022: { round: 'R16',  goals: 3, gamesPlayed: 4 },
    2018: { ...DNQ },
    2014: { round: 'R16',  goals: 5, gamesPlayed: 4 },
    2010: { round: 'R16',  goals: 5, gamesPlayed: 4 },
  },

  // -----------------------------------------------------------------------
  // PAR - Paraguay
  // -----------------------------------------------------------------------
  PAR: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { round: 'QF', goals: 3, gamesPlayed: 5 },
  },

  // -----------------------------------------------------------------------
  // AUS - Australia
  // -----------------------------------------------------------------------
  AUS: {
    2022: { round: 'R16',         goals: 4, gamesPlayed: 4 },
    2018: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2014: { round: 'Group Stage', goals: 3, gamesPlayed: 3 },
    2010: { round: 'Group Stage', goals: 3, gamesPlayed: 3 },
  },

  // -----------------------------------------------------------------------
  // GER - Germany
  // -----------------------------------------------------------------------
  GER: {
    2022: { round: 'Group Stage', goals: 6,  gamesPlayed: 3 },
    2018: { round: 'Group Stage', goals: 2,  gamesPlayed: 3 },
    2014: { round: 'Champion',    goals: 18, gamesPlayed: 7 },
    2010: { round: 'Third Place', goals: 16, gamesPlayed: 7 },
  },

  // -----------------------------------------------------------------------
  // CUW - Curacao
  // -----------------------------------------------------------------------
  CUW: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // CIV - Ivory Coast (Cote d'Ivoire)
  // -----------------------------------------------------------------------
  CIV: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { round: 'Group Stage', goals: 4, gamesPlayed: 3 },
    2010: { round: 'Group Stage', goals: 4, gamesPlayed: 3 },
  },

  // -----------------------------------------------------------------------
  // ECU - Ecuador
  // -----------------------------------------------------------------------
  ECU: {
    2022: { round: 'Group Stage', goals: 4, gamesPlayed: 3 },
    2018: { ...DNQ },
    2014: { round: 'Group Stage', goals: 3, gamesPlayed: 3 },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // NED - Netherlands
  // -----------------------------------------------------------------------
  NED: {
    2022: { round: 'QF',         goals: 10, gamesPlayed: 5 },
    2018: { ...DNQ },
    2014: { round: 'Third Place', goals: 15, gamesPlayed: 7 },
    2010: { round: 'Runner-Up',   goals: 12, gamesPlayed: 7 },
  },

  // -----------------------------------------------------------------------
  // JPN - Japan
  // -----------------------------------------------------------------------
  JPN: {
    2022: { round: 'R16',         goals: 5, gamesPlayed: 4 },
    2018: { round: 'R16',         goals: 6, gamesPlayed: 4 },
    2014: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2010: { round: 'R16',         goals: 4, gamesPlayed: 4 },
  },

  // -----------------------------------------------------------------------
  // TUN - Tunisia
  // -----------------------------------------------------------------------
  TUN: {
    2022: { round: 'Group Stage', goals: 1, gamesPlayed: 3 },
    2018: { round: 'Group Stage', goals: 5, gamesPlayed: 3 },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // BEL - Belgium
  // -----------------------------------------------------------------------
  BEL: {
    2022: { round: 'Group Stage', goals: 1,  gamesPlayed: 3 },
    2018: { round: 'Third Place', goals: 16, gamesPlayed: 7 },
    2014: { round: 'QF',          goals: 6,  gamesPlayed: 5 },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // EGY - Egypt
  // -----------------------------------------------------------------------
  EGY: {
    2022: { ...DNQ },
    2018: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // IRN - Iran
  // -----------------------------------------------------------------------
  IRN: {
    2022: { round: 'Group Stage', goals: 4, gamesPlayed: 3 },
    2018: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2014: { round: 'Group Stage', goals: 1, gamesPlayed: 3 },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // NZL - New Zealand
  // -----------------------------------------------------------------------
  NZL: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
  },

  // -----------------------------------------------------------------------
  // ESP - Spain
  // -----------------------------------------------------------------------
  ESP: {
    2022: { round: 'R16',         goals: 9, gamesPlayed: 4 },
    2018: { round: 'R16',         goals: 7, gamesPlayed: 4 },
    2014: { round: 'Group Stage', goals: 4, gamesPlayed: 3 },
    2010: { round: 'Champion',    goals: 8, gamesPlayed: 7 },
  },

  // -----------------------------------------------------------------------
  // CPV - Cape Verde
  // -----------------------------------------------------------------------
  CPV: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // KSA - Saudi Arabia
  // -----------------------------------------------------------------------
  KSA: {
    2022: { round: 'Group Stage', goals: 3, gamesPlayed: 3 },
    2018: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // URU - Uruguay
  // -----------------------------------------------------------------------
  URU: {
    2022: { round: 'Group Stage', goals: 2,  gamesPlayed: 3 },
    2018: { round: 'QF',          goals: 7,  gamesPlayed: 5 },
    2014: { round: 'R16',         goals: 4,  gamesPlayed: 4 },
    2010: { round: 'Third Place', goals: 11, gamesPlayed: 7 },
  },

  // -----------------------------------------------------------------------
  // FRA - France
  // -----------------------------------------------------------------------
  FRA: {
    2022: { round: 'Runner-Up',   goals: 16, gamesPlayed: 7 },
    2018: { round: 'Champion',    goals: 14, gamesPlayed: 7 },
    2014: { round: 'QF',          goals: 10, gamesPlayed: 5 },
    2010: { round: 'Group Stage', goals: 1,  gamesPlayed: 3 },
  },

  // -----------------------------------------------------------------------
  // SEN - Senegal
  // -----------------------------------------------------------------------
  SEN: {
    2022: { round: 'R16',         goals: 5, gamesPlayed: 4 },
    2018: { round: 'Group Stage', goals: 4, gamesPlayed: 3 },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // NOR - Norway
  // -----------------------------------------------------------------------
  NOR: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // ARG - Argentina
  // -----------------------------------------------------------------------
  ARG: {
    2022: { round: 'Champion',   goals: 15, gamesPlayed: 7 },
    2018: { round: 'R16',        goals: 6,  gamesPlayed: 4 },
    2014: { round: 'Runner-Up',  goals: 8,  gamesPlayed: 7 },
    2010: { round: 'QF',         goals: 10, gamesPlayed: 5 },
  },

  // -----------------------------------------------------------------------
  // ALG - Algeria
  // -----------------------------------------------------------------------
  ALG: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { round: 'R16',         goals: 6, gamesPlayed: 4 },
    2010: { round: 'Group Stage', goals: 0, gamesPlayed: 3 },
  },

  // -----------------------------------------------------------------------
  // AUT - Austria
  // -----------------------------------------------------------------------
  AUT: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // JOR - Jordan
  // -----------------------------------------------------------------------
  JOR: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // POR - Portugal
  // -----------------------------------------------------------------------
  POR: {
    2022: { round: 'QF',          goals: 12, gamesPlayed: 5 },
    2018: { round: 'R16',         goals: 6,  gamesPlayed: 4 },
    2014: { round: 'Group Stage', goals: 4,  gamesPlayed: 3 },
    2010: { round: 'R16',         goals: 7,  gamesPlayed: 4 },
  },

  // -----------------------------------------------------------------------
  // COL - Colombia
  // -----------------------------------------------------------------------
  COL: {
    2022: { ...DNQ },
    2018: { round: 'R16', goals: 6,  gamesPlayed: 4 },
    2014: { round: 'QF',  goals: 12, gamesPlayed: 5 },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // UZB - Uzbekistan
  // -----------------------------------------------------------------------
  UZB: {
    2022: { ...DNQ },
    2018: { ...DNQ },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // ENG - England
  // -----------------------------------------------------------------------
  ENG: {
    2022: { round: 'QF',          goals: 13, gamesPlayed: 5 },
    2018: { round: 'Third Place', goals: 12, gamesPlayed: 7 },
    2014: { round: 'Group Stage', goals: 2,  gamesPlayed: 3 },
    2010: { round: 'R16',         goals: 3,  gamesPlayed: 4 },
  },

  // -----------------------------------------------------------------------
  // CRO - Croatia
  // -----------------------------------------------------------------------
  CRO: {
    2022: { round: 'Third Place', goals: 8, gamesPlayed: 7 },
    2018: { round: 'Runner-Up',   goals: 14, gamesPlayed: 7 },
    2014: { round: 'Group Stage', goals: 6, gamesPlayed: 3 },
    2010: { ...DNQ },
  },

  // -----------------------------------------------------------------------
  // GHA - Ghana
  // -----------------------------------------------------------------------
  GHA: {
    2022: { round: 'Group Stage', goals: 5, gamesPlayed: 3 },
    2018: { ...DNQ },
    2014: { round: 'Group Stage', goals: 4, gamesPlayed: 3 },
    2010: { round: 'QF',          goals: 5, gamesPlayed: 5 },
  },

  // -----------------------------------------------------------------------
  // PAN - Panama
  // -----------------------------------------------------------------------
  PAN: {
    2022: { round: 'Group Stage', goals: 1, gamesPlayed: 3 },
    2018: { round: 'Group Stage', goals: 2, gamesPlayed: 3 },
    2014: { ...DNQ },
    2010: { ...DNQ },
  },
};

/**
 * Retrieve the World Cup history object for a given team code.
 * @param {string} code - Three-letter FIFA team code (e.g. 'ARG', 'FRA')
 * @returns {Object|null} History object keyed by year, or null if not found
 */
export const getTeamHistory = (code) => WORLD_CUP_HISTORY[code] || null;

/**
 * Ordered list of tournament rounds from worst to best result.
 * Useful for comparing/sorting teams by their best historical finish.
 */
export const ROUND_ORDER = [
  'DNQ',
  'Group Stage',
  'R16',
  'QF',
  'Third Place',
  'Runner-Up',
  'Champion',
];

/**
 * Get the numeric index of a round within ROUND_ORDER.
 * Higher index = better result. Returns -1 if the round string is not found.
 * @param {string} round - One of the ROUND_ORDER values
 * @returns {number} Index (0-6), or -1 if invalid
 */
export const getRoundIndex = (round) => ROUND_ORDER.indexOf(round);
