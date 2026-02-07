// Soccer player prop stat categories for World Cup betting

export const playerPropStats = [
  { id: 'goals', name: 'Goals', unit: 'G', inputType: 'number' },
  { id: 'assists', name: 'Assists', unit: 'A', inputType: 'number' },
  { id: 'shots_on_target', name: 'Shots on Target', unit: 'SOT', inputType: 'number' },
  { id: 'tackles', name: 'Tackles', unit: 'T', inputType: 'number' },
  { id: 'saves', name: 'Saves (GK)', unit: 'SV', inputType: 'number' },
  { id: 'anytime_scorer', name: 'Anytime Goalscorer', unit: '', inputType: 'boolean' },
  { id: 'cards', name: 'Cards Received', unit: 'C', inputType: 'number' },
  { id: 'passes', name: 'Passes Completed', unit: 'P', inputType: 'number' },
];

export const getStatById = (id) => playerPropStats.find(s => s.id === id) || playerPropStats[0];
