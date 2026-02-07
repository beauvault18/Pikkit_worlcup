// World Cup Home tab — Your Team overview
// Shows: team card, group bracket predictions, historical WC stats

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useWorldCup } from '../context/WorldCupContext';
import { useSocial } from '../context/SocialContext';
import { getTeamByCode, ROUND_LABELS, ROUND_FULL_LABELS, BRACKET_STRUCTURE } from '../constants/worldcup';
import { getGroupBracketsWithProfiles } from '../utils/firestore';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import EmptyState from '../components/EmptyState';

// Lazy import — file created by background agent
let WORLD_CUP_HISTORY = null;
let getTeamHistory = null;
let ROUND_ORDER = null;
try {
  const hist = require('../data/worldcup_history');
  WORLD_CUP_HISTORY = hist.WORLD_CUP_HISTORY;
  getTeamHistory = hist.getTeamHistory;
  ROUND_ORDER = hist.ROUND_ORDER;
} catch (e) {
  // Will be created
}

export default function WorldCupHomeScreen() {
  const { getChampion, bracketPredictions } = useWorldCup();
  const { groups } = useSocial();
  const [groupBrackets, setGroupBrackets] = useState([]);

  const myTeamCode = getChampion();
  const myTeam = myTeamCode ? getTeamByCode(myTeamCode) : null;

  // Load group brackets
  useEffect(() => {
    loadGroupBrackets();
  }, [groups]);

  const loadGroupBrackets = async () => {
    if (groups.length === 0) return;
    const group = groups[0]; // Primary group
    if (!group?.members?.length) return;
    const brackets = await getGroupBracketsWithProfiles(group.members);
    setGroupBrackets(brackets);
  };

  // Analyze how the group sees your team
  const analyzeGroupPredictions = () => {
    if (!myTeamCode || groupBrackets.length === 0) return null;

    const totalMembers = groupBrackets.length;
    let inFinal = 0;
    let champion = 0;
    // Count per round: how many have the team winning that round
    const roundCounts = [0, 0, 0, 0, 0]; // R32, R16, QF, SF, Final

    groupBrackets.forEach(bracket => {
      const picks = bracket.bracketPredictions || {};
      let furthestRound = -1;

      // Check each round
      BRACKET_STRUCTURE.rounds.forEach((_, roundIdx) => {
        const matchCount = BRACKET_STRUCTURE.matchesPerRound[roundIdx];
        for (let m = 0; m < matchCount; m++) {
          if (picks[`R${roundIdx}-M${m}`] === myTeamCode) {
            furthestRound = roundIdx;
          }
        }
      });

      if (furthestRound >= 0) {
        for (let r = 0; r <= furthestRound; r++) {
          roundCounts[r]++;
        }
      }

      // Check if team is in the final (R4 = Final)
      if (picks['R4-M0'] === myTeamCode) {
        champion++;
        inFinal++;
      } else if (picks['R3-M0'] === myTeamCode || picks['R3-M1'] === myTeamCode) {
        // In semi-final but not champion — could be in final if they check SF winner
        // Actually R4-M0 is the final winner. Let's check if they're in semi-finals
      }
    });

    // For "in finals" — count anyone who has the team in SF or Final
    let inSemisOrBetter = roundCounts[3] || 0;

    return {
      totalMembers,
      champion,
      inSemisOrBetter,
      roundCounts,
    };
  };

  const groupAnalysis = analyzeGroupPredictions();

  // Historical data
  const history = myTeamCode && getTeamHistory ? getTeamHistory(myTeamCode) : null;
  const historyYears = [2022, 2018, 2014, 2010];

  // Calculate % of past WCs making each round
  const getHistoricalRoundPcts = () => {
    if (!history || !ROUND_ORDER) return null;

    const roundLabels = ['Group Stage', 'R16', 'QF', 'SF+'];
    const counts = [0, 0, 0, 0]; // GS+, R16+, QF+, SF+
    let tournaments = 0;

    historyYears.forEach(year => {
      const entry = history[year];
      if (!entry || entry.round === 'DNQ') return;
      tournaments++;
      const idx = ROUND_ORDER.indexOf(entry.round);
      if (idx >= 1) counts[0]++; // Made it to at least Group Stage
      if (idx >= 2) counts[1]++; // R16+
      if (idx >= 3) counts[2]++; // QF+
      if (idx >= 4) counts[3]++; // SF+
    });

    if (tournaments === 0) return null;

    return roundLabels.map((label, i) => ({
      label,
      count: counts[i],
      pct: Math.round((counts[i] / 4) * 100),
    }));
  };

  const historicalPcts = getHistoricalRoundPcts();

  // No team selected
  if (!myTeam) {
    return (
      <EmptyState
        title="Pick your champion"
        message="Complete your bracket to see your team's stats here"
        icon="🏆"
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Your Team Card */}
      <View style={styles.teamCard}>
        <Text style={styles.teamFlag}>{myTeam.flag}</Text>
        <View style={styles.teamInfo}>
          <Text style={styles.sectionLabel}>YOUR TEAM</Text>
          <Text style={styles.teamName}>{myTeam.name}</Text>
          <Text style={styles.teamMeta}>Group {myTeam.group}</Text>
        </View>
      </View>

      {/* Group Predictions Section */}
      {groupAnalysis && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>GROUP PREDICTIONS</Text>
          <View style={styles.card}>
            {/* Champion picks */}
            <View style={styles.champRow}>
              <Text style={styles.champValue}>
                {Math.round((groupAnalysis.champion / groupAnalysis.totalMembers) * 100)}%
              </Text>
              <Text style={styles.champLabel}>
                of your group picked {myTeam.name} as champion
              </Text>
            </View>
            <Text style={styles.champSub}>
              {groupAnalysis.champion} of {groupAnalysis.totalMembers} members
            </Text>

            {/* Round-by-round breakdown */}
            <View style={styles.divider} />
            <Text style={styles.cardSubtitle}>How far they think {myTeam.name} goes</Text>
            {ROUND_LABELS.map((label, i) => {
              const count = groupAnalysis.roundCounts[i] || 0;
              const pct = groupAnalysis.totalMembers > 0
                ? count / groupAnalysis.totalMembers
                : 0;
              return (
                <View key={label} style={styles.barRow}>
                  <Text style={styles.barLabel}>{label}</Text>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, {
                      flex: pct || 0.001,
                      backgroundColor: colors.gold,
                    }]} />
                    <View style={{ flex: 1 - pct }} />
                  </View>
                  <Text style={styles.barValue}>{count}/{groupAnalysis.totalMembers}</Text>
                </View>
              );
            })}
          </View>
        </View>
      )}

      {/* Historical Stats Section */}
      {history && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PAST WORLD CUPS</Text>
          <View style={styles.card}>
            {/* Tournament history table */}
            <View style={styles.historyHeader}>
              <Text style={[styles.histCol, styles.histColYear]}>Year</Text>
              <Text style={[styles.histCol, styles.histColRound]}>Result</Text>
              <Text style={[styles.histCol, styles.histColGoals]}>Goals</Text>
              <Text style={[styles.histCol, styles.histColGP]}>GP</Text>
            </View>
            {historyYears.map(year => {
              const entry = history[year];
              if (!entry) return null;
              const isDNQ = entry.round === 'DNQ';
              const isChampion = entry.round === 'Champion';
              const isRunnerUp = entry.round === 'Runner-Up';
              const isThird = entry.round === 'Third Place';
              const isMedal = isChampion || isRunnerUp || isThird;
              return (
                <View key={year} style={styles.historyRow}>
                  <Text style={[styles.histCol, styles.histColYear, styles.histYear]}>{year}</Text>
                  <View style={[styles.histCol, styles.histColRound]}>
                    <Text style={[
                      styles.histRound,
                      isDNQ && styles.histRoundDNQ,
                      isMedal && styles.histRoundMedal,
                    ]}>
                      {entry.round}
                    </Text>
                  </View>
                  <Text style={[styles.histCol, styles.histColGoals, styles.histStat]}>
                    {isDNQ ? '-' : entry.goals}
                  </Text>
                  <Text style={[styles.histCol, styles.histColGP, styles.histStat]}>
                    {isDNQ ? '-' : entry.gamesPlayed}
                  </Text>
                </View>
              );
            })}
          </View>

          {/* Historical round advancement % */}
          {historicalPcts && (
            <View style={[styles.card, { marginTop: 8 }]}>
              <Text style={styles.cardSubtitle}>
                Advancement rate (last 4 World Cups)
              </Text>
              {historicalPcts.map(({ label, pct, count }) => (
                <View key={label} style={styles.barRow}>
                  <Text style={styles.barLabel}>{label}</Text>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, {
                      flex: (pct / 100) || 0.001,
                      backgroundColor: colors.primary,
                    }]} />
                    <View style={{ flex: 1 - (pct / 100) }} />
                  </View>
                  <Text style={styles.barValue}>{pct}%</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}

      <View style={{ height: spacing.listBottomPadding }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 16,
  },
  // Team Card
  teamCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 16,
    marginBottom: 20,
    gap: 14,
  },
  teamFlag: {
    fontSize: 40,
  },
  teamInfo: {
    flex: 1,
  },
  sectionLabel: {
    ...typography.sectionLabel,
    color: colors.gold,
    marginBottom: 2,
  },
  teamName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  teamMeta: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  // Sections
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginBottom: 10,
  },
  // Card
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 14,
  },
  cardSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 10,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  // Champion stat
  champRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  champValue: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.gold,
  },
  champLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    flex: 1,
  },
  champSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 4,
  },
  // Bar chart rows
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  barLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    width: 40,
  },
  barTrack: {
    flex: 1,
    flexDirection: 'row',
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.surfaceElevated,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  barValue: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    width: 36,
    textAlign: 'right',
  },
  // History table
  historyHeader: {
    flexDirection: 'row',
    paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    marginBottom: 4,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  histCol: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
  },
  histColYear: {
    width: 50,
  },
  histColRound: {
    flex: 1,
  },
  histColGoals: {
    width: 45,
    textAlign: 'center',
  },
  histColGP: {
    width: 35,
    textAlign: 'center',
  },
  histYear: {
    color: colors.textSecondary,
    fontWeight: '700',
  },
  histRound: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  histRoundDNQ: {
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  histRoundMedal: {
    color: colors.gold,
    fontWeight: '700',
  },
  histStat: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
