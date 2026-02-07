// Community Bracket — Aggregate view of group members' bracket predictions
// Shows per-matchup voting bars, champion picks, and team search
// Navigate to TeamFate for deep dive on any team

import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getGroupBracketsWithProfiles, getGroup } from '../utils/firestore';
import { BRACKET_STRUCTURE, getTeamByCode, ROUND_LABELS, getAllWorldCupTeams } from '../constants/worldcup';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import EmptyState from '../components/EmptyState';

export default function CommunityBracketScreen({ route, navigation }) {
  const { groupId } = route.params || {};
  const [loading, setLoading] = useState(true);
  const [brackets, setBrackets] = useState([]);
  const [group, setGroup] = useState(null);
  const [activeRound, setActiveRound] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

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
      console.warn('Failed to load community brackets:', e);
    } finally {
      setLoading(false);
    }
  };

  // Aggregate predictions by match ID
  const aggregated = useMemo(() => {
    const agg = {};
    brackets.forEach((bracket) => {
      if (!bracket.bracketPredictions) return;
      Object.entries(bracket.bracketPredictions).forEach(([matchId, teamCode]) => {
        if (!agg[matchId]) agg[matchId] = {};
        agg[matchId][teamCode] = (agg[matchId][teamCode] || 0) + 1;
      });
    });
    return agg;
  }, [brackets]);

  // Champion picks
  const championPicks = useMemo(() => {
    const picks = {};
    brackets.forEach((bracket) => {
      const champ = bracket.bracketPredictions?.['R4-M0'];
      if (champ) {
        if (!picks[champ]) picks[champ] = { count: 0, users: [] };
        picks[champ].count += 1;
        picks[champ].users.push(bracket.displayName);
      }
    });
    return Object.entries(picks)
      .map(([code, data]) => ({ code, ...data, team: getTeamByCode(code) }))
      .sort((a, b) => b.count - a.count);
  }, [brackets]);

  // Team search
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return getAllWorldCupTeams()
      .filter(t => !t.isTBD && (t.name.toLowerCase().includes(q) || t.code.toLowerCase().includes(q)))
      .slice(0, 8);
  }, [searchQuery]);

  // Get matchups for a specific round
  const getRoundMatchups = (roundIndex) => {
    const count = BRACKET_STRUCTURE.matchesPerRound[roundIndex];
    const matchups = [];
    for (let m = 0; m < count; m++) {
      const matchId = `R${roundIndex}-M${m}`;
      const teams = aggregated[matchId] || {};
      matchups.push({ matchId, teams });
    }
    return matchups;
  };

  const renderMatchupBar = (matchId, teams) => {
    const total = brackets.length || 1;
    const sorted = Object.entries(teams).sort((a, b) => b[1] - a[1]);

    if (sorted.length === 0) {
      return (
        <View key={matchId} style={styles.matchupCard}>
          <Text style={styles.matchLabel}>{matchId}</Text>
          <Text style={styles.noPicksText}>No picks yet</Text>
        </View>
      );
    }

    return (
      <View key={matchId} style={styles.matchupCard}>
        <Text style={styles.matchLabel}>{matchId}</Text>
        {sorted.map(([teamCode, count]) => {
          const pct = Math.round((count / total) * 100);
          const team = getTeamByCode(teamCode);
          return (
            <TouchableOpacity
              key={teamCode}
              style={styles.teamRow}
              onPress={() => navigation.navigate('TeamFate', { groupId, teamCode })}
            >
              <View style={styles.teamInfo}>
                <Text style={styles.teamFlag}>{team?.flag}</Text>
                <Text style={styles.teamCode}>{teamCode}</Text>
                <Text style={styles.teamCount}>{count}/{total}</Text>
              </View>
              <View style={styles.barBg}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${pct}%`,
                      backgroundColor: pct >= 50 ? colors.gold : colors.textMuted,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.pctText, pct >= 50 && { color: colors.gold }]}>
                {pct}%
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.gold} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Group Brackets</Text>
          <Text style={styles.headerSub}>
            {brackets.length} of {group?.members?.length || 0} submitted
          </Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Champion Picks */}
        {championPicks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>CHAMPION PICKS</Text>
            {championPicks.map(({ code, count, users, team }) => {
              const pct = Math.round((count / brackets.length) * 100);
              return (
                <TouchableOpacity
                  key={code}
                  style={styles.champRow}
                  onPress={() => navigation.navigate('TeamFate', { groupId, teamCode: code })}
                >
                  <Text style={styles.champFlag}>{team?.flag}</Text>
                  <View style={styles.champInfo}>
                    <Text style={styles.champName}>{team?.name || code}</Text>
                    <Text style={styles.champUsers}>{users.join(', ')}</Text>
                  </View>
                  <View style={styles.champPct}>
                    <Text style={styles.champPctText}>{pct}%</Text>
                    <Text style={styles.champCount}>{count}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Team Search */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>FIND A TEAM</Text>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search by team name or code..."
            placeholderTextColor={colors.textMuted}
          />
          {searchResults.map((team) => (
            <TouchableOpacity
              key={team.code}
              style={styles.searchResultRow}
              onPress={() => {
                setSearchQuery('');
                navigation.navigate('TeamFate', { groupId, teamCode: team.code });
              }}
            >
              <Text style={styles.searchFlag}>{team.flag}</Text>
              <Text style={styles.searchName}>{team.name}</Text>
              <Text style={styles.searchCode}>{team.code}</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Round filter chips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BY ROUND</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.roundChips}
          >
            {ROUND_LABELS.map((label, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.roundChip, activeRound === idx && styles.roundChipActive]}
                onPress={() => setActiveRound(activeRound === idx ? null : idx)}
              >
                <Text style={[styles.roundChipText, activeRound === idx && styles.roundChipTextActive]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Round matchups */}
        {activeRound !== null && (
          <View style={styles.section}>
            {getRoundMatchups(activeRound).map(({ matchId, teams }) =>
              renderMatchupBar(matchId, teams)
            )}
          </View>
        )}

        {/* Empty state */}
        {brackets.length === 0 && (
          <EmptyState
            title="No brackets submitted yet"
            message="Have group members fill out and share their brackets"
          />
        )}

        <View style={{ height: spacing.listBottomPadding }} />
      </ScrollView>
    </SafeAreaView>
  );
}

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
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  headerSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 1,
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginBottom: 10,
  },
  // Champion picks
  champRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
  },
  champFlag: {
    fontSize: 20,
    marginRight: 10,
  },
  champInfo: {
    flex: 1,
  },
  champName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  champUsers: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  champPct: {
    alignItems: 'flex-end',
  },
  champPctText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.gold,
  },
  champCount: {
    fontSize: 10,
    color: colors.textMuted,
  },
  // Search
  searchInput: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.inputBorderRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  searchResultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    padding: 10,
    marginBottom: 4,
    gap: 8,
  },
  searchFlag: {
    fontSize: 18,
  },
  searchName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
  },
  searchCode: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
  },
  // Round chips
  roundChips: {
    gap: 6,
    paddingBottom: 4,
  },
  roundChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: spacing.chipBorderRadius,
    backgroundColor: colors.cardBackground,
  },
  roundChipActive: {
    backgroundColor: colors.gold,
  },
  roundChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
  },
  roundChipTextActive: {
    color: colors.buttonText,
  },
  // Matchup bars
  matchupCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 12,
    marginBottom: 8,
  },
  matchLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  noPicksText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  teamInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
    gap: 4,
  },
  teamFlag: {
    fontSize: 14,
  },
  teamCode: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  teamCount: {
    fontSize: 10,
    color: colors.textMuted,
  },
  barBg: {
    flex: 1,
    height: 6,
    backgroundColor: colors.surface,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  pctText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    width: 36,
    textAlign: 'right',
  },
  headerSpacer: {
    width: 24,
  },
});
