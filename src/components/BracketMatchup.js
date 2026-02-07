// Bracket matchup — Pikkit-style: flat card, gold winner highlight

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, withAlpha } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function BracketMatchup({ matchId, teamA, teamB, winner, onPickWinner }) {
  const renderTeamSlot = (team) => {
    if (!team) {
      return (
        <View style={[styles.teamSlot, styles.emptySlot]}>
          <Text style={styles.emptyText}>TBD</Text>
        </View>
      );
    }

    const isWinner = winner === team.code;

    return (
      <TouchableOpacity
        style={[styles.teamSlot, isWinner && styles.teamSlotWinner]}
        onPress={() => onPickWinner(matchId, team.code)}
      >
        <Text style={styles.flag}>{team.flag}</Text>
        <Text
          style={[styles.teamCode, isWinner && styles.teamCodeWinner]}
          numberOfLines={1}
        >
          {team.code}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {renderTeamSlot(teamA)}
      <View style={styles.vsContainer}>
        <View style={styles.vsDot} />
      </View>
      {renderTeamSlot(teamB)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 110,
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    overflow: 'hidden',
    marginBottom: 10,
  },
  teamSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  teamSlotWinner: {
    backgroundColor: withAlpha(colors.gold, 0.1),
  },
  emptySlot: {
    justifyContent: 'center',
  },
  flag: {
    fontSize: 14,
    marginRight: 6,
  },
  teamCode: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  teamCodeWinner: {
    color: colors.gold,
  },
  emptyText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  vsContainer: {
    alignItems: 'center',
    paddingVertical: 1,
    backgroundColor: colors.surface,
  },
  vsDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.textMuted,
  },
});
