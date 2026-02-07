// World Cup bracket and group predictions context
// Save/load from AsyncStorage + Firestore sync for social features

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getGroupIds, BRACKET_STRUCTURE } from '../constants/worldcup';
import { useAuth } from './AuthContext';
import { saveBracket } from '../utils/firestore';

const WorldCupContext = createContext();

const STORAGE_KEY_GROUPS = '@worldcup_group_predictions';
const STORAGE_KEY_BRACKET = '@worldcup_bracket_predictions';

export const useWorldCup = () => {
  const context = useContext(WorldCupContext);
  if (!context) {
    throw new Error('useWorldCup must be used within a WorldCupProvider');
  }
  return context;
};

export const WorldCupProvider = ({ children }) => {
  const { user } = useAuth();
  // Group predictions: { A: ['MEX', 'KOR'], B: ['CAN', 'SUI'], ... }
  const [groupPredictions, setGroupPredictions] = useState({});
  // Bracket predictions: { 'R0-M0': 'MEX', 'R0-M1': 'BRA', ... }
  const [bracketPredictions, setBracketPredictions] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPredictions();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      savePredictions();
    }
  }, [groupPredictions, bracketPredictions, isLoading]);

  const loadPredictions = async () => {
    try {
      const [groupsJson, bracketJson] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEY_GROUPS),
        AsyncStorage.getItem(STORAGE_KEY_BRACKET),
      ]);
      if (groupsJson) setGroupPredictions(JSON.parse(groupsJson));
      if (bracketJson) setBracketPredictions(JSON.parse(bracketJson));
    } catch (e) {
      console.warn('Failed to load WC predictions:', e);
    }
    setIsLoading(false);
  };

  const savePredictions = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEY_GROUPS, JSON.stringify(groupPredictions)),
        AsyncStorage.setItem(STORAGE_KEY_BRACKET, JSON.stringify(bracketPredictions)),
      ]);
    } catch (e) {
      console.warn('Failed to save WC predictions:', e);
    }
  };

  // Toggle a team advancing from a group (max 2 per group)
  const toggleGroupAdvancer = (groupId, teamCode) => {
    setGroupPredictions(prev => {
      const current = prev[groupId] || [];
      if (current.includes(teamCode)) {
        return { ...prev, [groupId]: current.filter(c => c !== teamCode) };
      }
      if (current.length >= 3) {
        return { ...prev, [groupId]: [current[1], current[2], teamCode] };
      }
      return { ...prev, [groupId]: [...current, teamCode] };
    });
  };

  // Set bracket prediction for a specific match
  const setBracketWinner = (matchId, teamCode) => {
    setBracketPredictions(prev => ({ ...prev, [matchId]: teamCode }));
  };

  // Clear a bracket winner and cascade downstream
  const clearBracketWinner = useCallback((matchId) => {
    setBracketPredictions(prev => {
      const next = { ...prev };
      const clearedTeam = next[matchId];
      delete next[matchId];

      if (clearedTeam) {
        const roundIdx = parseInt(matchId.split('-')[0].replace('R', ''), 10);
        for (let r = roundIdx + 1; r < BRACKET_STRUCTURE.rounds.length; r++) {
          const count = BRACKET_STRUCTURE.matchesPerRound[r];
          for (let m = 0; m < count; m++) {
            const id = `R${r}-M${m}`;
            if (next[id] === clearedTeam) {
              delete next[id];
            }
          }
        }
      }
      return next;
    });
  }, []);

  // Get completion stats
  const getGroupsCompleted = () => {
    const groupIds = getGroupIds();
    const completed = groupIds.filter(id => (groupPredictions[id] || []).length === 2);
    return { completed: completed.length, total: groupIds.length };
  };

  // Sync bracket to Firestore for social sharing
  const syncBracketToFirestore = async () => {
    if (!user?.uid) return;
    try {
      await saveBracket(user.uid, {
        groupPredictions,
        bracketPredictions,
      });
    } catch (e) {
      console.warn('Failed to sync bracket:', e);
    }
  };

  // Get the champion team code
  const getChampion = () => bracketPredictions['R4-M0'] || null;

  // Count total bracket predictions made
  const getTotalPicks = () => Object.keys(bracketPredictions).length;

  const value = {
    groupPredictions,
    bracketPredictions,
    isLoading,
    toggleGroupAdvancer,
    setBracketWinner,
    clearBracketWinner,
    getGroupsCompleted,
    syncBracketToFirestore,
    getChampion,
    getTotalPicks,
  };

  return (
    <WorldCupContext.Provider value={value}>
      {children}
    </WorldCupContext.Provider>
  );
};
