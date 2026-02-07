// World Cup group card — Pikkit-style: flat, minimal, gold accents

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, withAlpha } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function GroupCard({ groupId, teams, advancers = [], onToggle }) {
  return (
    <View style={styles.card}>
      <Text style={styles.groupLabel}>Group {groupId}</Text>
      {teams.map((team) => {
        const position = advancers.indexOf(team.code);
        const isAdvancer = position === 0 || position === 1;
        const isThirdPlace = position === 2;
        return (
          <TouchableOpacity
            key={team.code}
            style={[
              styles.teamRow,
              isAdvancer && styles.teamRowSelected,
              isThirdPlace && styles.teamRowThird,
            ]}
            onPress={() => onToggle(groupId, team.code)}
            disabled={team.isTBD}
          >
            <Text style={styles.flag}>{team.flag}</Text>
            <Text
              style={[
                styles.teamName,
                isAdvancer && styles.teamNameSelected,
                isThirdPlace && styles.teamNameThird,
                team.isTBD && styles.teamNameTBD,
              ]}
              numberOfLines={1}
            >
              {team.name}
            </Text>
            {isAdvancer && (
              <View style={styles.advanceBadge}>
                <Text style={styles.advanceBadgeText}>ADV</Text>
              </View>
            )}
            {isThirdPlace && (
              <View style={styles.thirdBadge}>
                <Text style={styles.thirdBadgeText}>3RD</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 12,
  },
  groupLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.gold,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 6,
    marginBottom: 1,
  },
  teamRowSelected: {
    backgroundColor: withAlpha(colors.gold, 0.1),
  },
  teamRowThird: {
    backgroundColor: withAlpha(colors.textSecondary, 0.08),
  },
  flag: {
    fontSize: 18,
    marginRight: 8,
  },
  teamName: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  teamNameSelected: {
    color: colors.gold,
  },
  teamNameThird: {
    color: colors.textSecondary,
  },
  teamNameTBD: {
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  advanceBadge: {
    backgroundColor: colors.gold,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  advanceBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.buttonText,
  },
  thirdBadge: {
    backgroundColor: colors.textMuted,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  thirdBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.buttonText,
  },
});
