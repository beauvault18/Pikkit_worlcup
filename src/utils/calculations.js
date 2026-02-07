// Functions to calculate pre-bet prediction stats from picks array

/**
 * Calculate all stats from an array of picks (pre-betting — no results yet)
 * @param {Array} picks - Array of pick objects
 * @returns {Object} Stats object
 */
export const calculateStats = (picks) => {
  const totalPicks = picks.length;

  // Bet type breakdown
  const betTypeCounts = {};
  picks.forEach(p => {
    betTypeCounts[p.betType] = (betTypeCounts[p.betType] || 0) + 1;
  });

  // Average confidence
  const avgConfidence = totalPicks > 0
    ? parseFloat((picks.reduce((sum, p) => sum + (p.confidence || 0), 0) / totalPicks).toFixed(1))
    : 0;

  // Most used bet type
  let topBetType = null;
  let topBetTypeCount = 0;
  Object.entries(betTypeCounts).forEach(([type, count]) => {
    if (count > topBetTypeCount) {
      topBetType = type;
      topBetTypeCount = count;
    }
  });

  // Unique teams picked
  const teams = new Set();
  picks.forEach(p => {
    if (p.team) teams.add(p.team);
  });

  return {
    totalPicks,
    betTypeCounts,
    avgConfidence,
    topBetType,
    topBetTypeCount,
    uniqueTeams: teams.size,
  };
};

/**
 * Generate a unique ID
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
