// Global state management for World Cup picks
// Extended data model for soccer-specific bet types + player props

import React, { createContext, useContext, useState, useEffect } from 'react';
import { savePicks, loadPicks } from '../utils/storage';
import { generateId } from '../utils/calculations';
import { MOCK_MY_PICKS } from '../data/mock_data';

// DEV: Seed with mock picks when storage is empty
const USE_MOCK = true;

const PicksContext = createContext();

export const usePicks = () => {
  const context = useContext(PicksContext);
  if (!context) {
    throw new Error('usePicks must be used within a PicksProvider');
  }
  return context;
};

export const PicksProvider = ({ children }) => {
  const [picks, setPicks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializePicks = async () => {
      const storedPicks = await loadPicks();
      if (storedPicks.length === 0 && USE_MOCK) {
        setPicks(MOCK_MY_PICKS);
      } else {
        setPicks(storedPicks);
      }
      setIsLoading(false);
    };
    initializePicks();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      savePicks(picks);
    }
  }, [picks, isLoading]);

  const addPick = (pickData) => {
    const newPick = {
      id: generateId(),
      sport: 'worldcup',
      status: 'pending',
      createdAt: new Date().toISOString(),
      resolvedAt: null,
      isPublic: true,
      // Core fields
      team: pickData.team || null,
      opponent: pickData.opponent || null,
      odds: pickData.odds || null,
      confidence: pickData.confidence || 3,
      notes: pickData.notes || null,
      // Bet type
      betType: pickData.betType || 'match_result',
      // Match Result (1X2)
      matchResult: pickData.matchResult || null,
      // Over/Under Goals
      goalsLine: pickData.goalsLine || null,
      goalsOverUnder: pickData.goalsOverUnder || null,
      // BTTS
      btts: pickData.btts != null ? pickData.btts : null,
      // Correct Score
      correctScore: pickData.correctScore || null,
      // First Goalscorer
      firstGoalscorer: pickData.firstGoalscorer || null,
      // Asian Handicap
      handicapLine: pickData.handicapLine || null,
      // Player Prop
      playerName: pickData.playerName || null,
      statCategory: pickData.statCategory || null,
      statLine: pickData.statLine || null,
      overUnder: pickData.overUnder || null,
    };
    setPicks(currentPicks => [newPick, ...currentPicks]);
    return newPick;
  };

  const updatePickStatus = (pickId, status) => {
    setPicks(currentPicks =>
      currentPicks.map(pick =>
        pick.id === pickId
          ? { ...pick, status, resolvedAt: new Date().toISOString() }
          : pick
      )
    );
  };

  const deletePick = (pickId) => {
    setPicks(currentPicks => currentPicks.filter(pick => pick.id !== pickId));
  };

  const editPick = (pickId, updates) => {
    setPicks(currentPicks =>
      currentPicks.map(pick =>
        pick.id === pickId ? { ...pick, ...updates } : pick
      )
    );
  };

  const getPicksByStatus = (status) => {
    return picks.filter(pick => pick.status === status);
  };

  const getPicksByBetType = (betType) => {
    return picks.filter(pick => pick.betType === betType);
  };

  const value = {
    picks,
    isLoading,
    addPick,
    deletePick,
    editPick,
    getPicksByBetType,
  };

  return (
    <PicksContext.Provider value={value}>
      {children}
    </PicksContext.Provider>
  );
};
