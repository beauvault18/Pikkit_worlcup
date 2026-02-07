// Team Fate — Shows where each friend predicts a team gets eliminated
// "3 have USA in Final, 2 in Semis, 4 in QF, 1 out in R16"
// Lists each person's pick for this team

import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getGroupBracketsWithProfiles, getGroup } from '../utils/firestore';
import { BRACKET_STRUCTURE, getTeamByCode, ROUND_FULL_LABELS } from '../constants/worldcup';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';

// Determine the furthest round a team reaches in a bracket
const getTeamFurthestRound = (bracketPredictions, teamCode) => {
  if (!bracketPredictions) return -1;
  let furthest = -1;
  Object.entries(bracketPredictions).forEach(([matchId, winner]) => {
    // If the team won this match, they advanced past this round
    if (winner === teamCode) {
      const roundIdx = parseInt(matchId.split('-')[0].replace('R', ''), 10);
      if (roundIdx > furthest) furthest = roundIdx;
    }
  });
  return furthest;
};

// Get the round label for where a team gets eliminated
const getEliminationLabel = (furthestRound) => {
  if (furthestRound < 0) return 'Not in bracket';
  if (furthestRound === 4) return 'Champion';
  // They won in round X, so they get eliminated in round X+1
  return `Out in ${ROUND_FULL_LABELS[furthestRound + 1] || 'next round'}`;
};

const getFurthestLabel = (furthestRound) => {
  if (furthestRound < 0) return 'Groups';
  if (furthestRound === 4) return 'Champion';
  return ROUND_FULL_LABELS[furthestRound] || '?';
};

export default function TeamFateScreen({ route, navigation }) {
  const { groupId, teamCode } = route.params || {};
  const [loading, setLoading] = useState(true);
  const [brackets, setBrackets] = useState([]);
  const [group, setGroup] = useState(null);

  const team = getTeamByCode(teamCode);

  useEffect(() => {
    loadData();
  }, [groupId]);

  const loadData = async () => {
    try {
      const g = await getGroup(groupId);
      if (!g) return;
      setGroup(g);
      const memberBrackets = await getGroupBracketsWithProfiles(g.members || []);
      setBrackets(memberBrackets);
    } catch (e) {
      console.warn('Failed to load team fate data:', e);
    } finally {
      setLoading(false);
    }
  };

  // Analyze each person's prediction for this team
  const fateData = useMemo(() => {
    return brackets.map((bracket) => {
      const furthest = getTeamFurthestRound(bracket.bracketPredictions, teamCode);
      return {
        uid: bracket.uid,
        displayName: bracket.displayName,
        furthestRound: furthest,
        label: getFurthestLabel(furthest),
        isChampion: furthest === 4,
      };
    }).sort((a, b) => b.furthestRound - a.furthestRound);
  }, [brackets, teamCode]);

  // Aggregate: how many people have the team reaching each round
  const roundCounts = useMemo(() => {
    const counts = {};
    // -1 = not in bracket, 0-4 = won in that round
    fateData.forEach(({ furthestRound }) => {
      const key = furthestRound;
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }, [fateData]);

  // Build round breakdown bars (only rounds where count > 0)
  const roundBreakdown = useMemo(() => {
    const rounds = [];
    // Champion (furthest = 4)
    if (roundCounts[4]) rounds.push({ label: 'Champion', round: 4, count: roundCounts[4], color: colors.gold });
    // Final participant but not winner (furthest = 3)
    if (roundCounts[3]) rounds.push({ label: 'Semi-Finals', round: 3, count: roundCounts[3], color: colors.win });
    if (roundCounts[2]) rounds.push({ label: 'Quarter-Finals', round: 2, count: roundCounts[2], color: colors.push });
    if (roundCounts[1]) rounds.push({ label: 'Round of 16', round: 1, count: roundCounts[1], color: colors.pending });
    if (roundCounts[0]) rounds.push({ label: 'Round of 32', round: 0, count: roundCounts[0], color: colors.loss });
    if (roundCounts[-1]) rounds.push({ label: 'Not picked', round: -1, count: roundCounts[-1], color: colors.textMuted });
    return rounds;
  }, [roundCounts]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.gold} />
      </View>
    );
  }

  const total = brackets.length || 1;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.teamHeader}>
            <Text style={styles.teamFlag}>{team?.flag}</Text>
            <Text style={styles.teamName}>{team?.name || teamCode}</Text>
          </View>
          <Text style={styles.headerSub}>Group {team?.group} predictions</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Round breakdown bars */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>WHERE PEOPLE HAVE {teamCode}</Text>
          {roundBreakdown.map(({ label, count, color }) => {
            const pct = Math.round((count / total) * 100);
            return (
              <View key={label} style={styles.breakdownRow}>
                <View style={styles.breakdownLabel}>
                  <Text style={styles.breakdownName}>{label}</Text>
                  <Text style={[styles.breakdownCount, { color }]}>{count}</Text>
                </View>
                <View style={styles.breakdownBarBg}>
                  <View
                    style={[
                      styles.breakdownBarFill,
                      { width: `${pct}%`, backgroundColor: color },
                    ]}
                  />
                </View>
                <Text style={[styles.breakdownPct, { color }]}>{pct}%</Text>
              </View>
            );
          })}
        </View>

        {/* Individual predictions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EACH PERSON'S PICK</Text>
          {fateData.map((person) => (
            <View key={person.uid} style={styles.personRow}>
              <View style={styles.personAvatar}>
                <Text style={styles.personInitial}>
                  {(person.displayName || '?')[0].toUpperCase()}
                </Text>
              </View>
              <View style={styles.personInfo}>
                <Text style={styles.personName}>{person.displayName}</Text>
                <Text style={[
                  styles.personFate,
                  person.isChampion && { color: colors.gold },
                ]}>
                  {person.furthestRound < 0
                    ? 'Didn\'t pick this team'
                    : person.isChampion
                      ? 'Champion'
                      : `Eliminated in ${getEliminationLabel(person.furthestRound).replace('Out in ', '')}`
                  }
                </Text>
              </View>
              {person.isChampion && (
                <Ionicons name="trophy" size={16} color={colors.gold} />
              )}
              {person.furthestRound >= 0 && !person.isChampion && (
                <View style={[styles.roundBadge, { backgroundColor: withAlpha(getRoundColor(person.furthestRound), 0.15) }]}>
                  <Text style={[styles.roundBadgeText, { color: getRoundColor(person.furthestRound) }]}>
                    {['R32', 'R16', 'QF', 'SF', 'Final'][person.furthestRound]}
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={{ height: spacing.listBottomPadding }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const getRoundColor = (round) => {
  const roundColors = [colors.loss, colors.pending, colors.push, colors.win, colors.gold];
  return roundColors[round] || colors.textMuted;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  teamFlag: {
    fontSize: 22,
  },
  teamName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  headerSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginBottom: 12,
  },
  // Breakdown bars
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  breakdownLabel: {
    width: 100,
  },
  breakdownName: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  breakdownCount: {
    fontSize: 10,
    fontWeight: '700',
  },
  breakdownBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: colors.cardBackground,
    borderRadius: 4,
    overflow: 'hidden',
  },
  breakdownBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  breakdownPct: {
    fontSize: 13,
    fontWeight: '800',
    width: 40,
    textAlign: 'right',
  },
  // Person rows
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 12,
    marginBottom: 6,
    gap: 10,
  },
  personAvatar: {
    width: spacing.avatarSize,
    height: spacing.avatarSize,
    borderRadius: spacing.avatarBorderRadius,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personInitial: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  personFate: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  roundBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  roundBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 24,
  },
});
