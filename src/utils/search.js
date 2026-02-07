// Lightweight search/filter for team autocomplete

/**
 * Filter teams by query string
 * Case-insensitive, matches against name and code
 * Returns max 8 results
 */
export const filterTeams = (teams, query) => {
  if (!query || query.length < 1) return [];
  const lowerQuery = query.toLowerCase();
  return teams
    .filter(team => {
      if (team.isTBD) return false;
      const name = team.name.toLowerCase();
      const code = (team.code || '').toLowerCase();
      return name.includes(lowerQuery) || code.includes(lowerQuery);
    })
    .slice(0, 8);
};
