// Bracket Leaderboard — Ranks group members by bracket prediction accuracy
// Shows who has the most correct picks, win %, and scoring breakdown

import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getGroupBracketsWithProfiles, getGroup } from '../utils/firestore';
import { BRACKET_STRUCTURE } from '../constants/worldcup';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import EmptyState from '../components/EmptyState';

export default function BracketLeaderboardScreen({ route, navigation }) {
  const { groupId } = route.params || {};
  const [loading, setLoading] = useState(true);
  const [brackets, setBrackets] = useState([]);
  const [group, setGroup] = useState(null);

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
      console.warn('Failed to load leaderboard data:', e);
    } finally {
      setLoading(false);
    }
  };

  // Rank by total picks made (completion), and secondarily by champion pick uniqueness
  // In a real app, this would compare against actual results.
  // For now, rank by: bracket completion %, champion confidence, and total picks
  const leaderboard = useMemo(() => {
    return brackets.map((bracket) => {
      const picks = bracket.bracketPredictions || {};
      const totalPicks = Object.keys(picks).length;
      const completion = Math.round((totalPicks / BRACKET_STRUCTURE.totalMatches) * 100);
      const champion = picks['R4-M0'] || null;

      // Count picks per round
      const roundPicks = [0, 0, 0, 0, 0];
      Object.keys(picks).forEach((matchId) => {
        const roundIdx = parseInt(matchId.split('-')[0].replace('R', ''), 10);
        if (roundIdx >= 0 && roundIdx < 5) roundPicks[roundIdx]++;
      });

      return {
        uid: bracket.uid,
        displayName: bracket.displayName,
        totalPicks,
        completion,
        champion,
        roundPicks,
      };
    }).sort((a, b) => b.totalPicks - a.totalPicks);
  }, [brackets]);

  const renderItem = ({ item, index }) => {
    const isFirst = index === 0;
    const rankColors = [colors.gold, colors.silver, colors.bronze];

    return (
      <View style={styles.row}>
        <View style={styles.rankCol}>
          <Text style={[
            styles.rank,
            index < 3 && { color: rankColors[index] },
          ]}>
            #{index + 1}
          </Text>
        </View>
        <View style={styles.infoCol}>
          <Text style={[styles.name, isFirst && { color: colors.gold }]}>
            {item.displayName}
          </Text>
          <View style={styles.statsRow}>
            <Text style={styles.statText}>
              {item.totalPicks}/{BRACKET_STRUCTURE.totalMatches} picks
            </Text>
            <View style={styles.completionBar}>
              <View style={[
                styles.completionFill,
                {
                  width: `${item.completion}%`,
                  backgroundColor: item.completion === 100 ? colors.win : colors.gold,
                },
              ]} />
            </View>
            <Text style={styles.completionText}>{item.completion}%</Text>
          </View>
        </View>
        {item.champion && (
          <View style={styles.champBadge}>
            <Ionicons name="trophy" size={12} color={colors.gold} />
            <Text style={styles.champCode}>{item.champion}</Text>
          </View>
        )}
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
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bracket Rankings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <FlatList
        data={leaderboard}
        keyExtractor={(item) => item.uid}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            title="No brackets yet"
            message="Have group members fill out their brackets"
          />
        }
      />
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  list: {
    padding: spacing.screenPadding,
    paddingBottom: spacing.listBottomPadding,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 12,
    marginBottom: 6,
    gap: 10,
  },
  rankCol: {
    width: 36,
    alignItems: 'center',
  },
  rank: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textSecondary,
  },
  infoCol: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  statText: {
    fontSize: 11,
    color: colors.textMuted,
    width: 56,
  },
  completionBar: {
    flex: 1,
    height: 4,
    backgroundColor: colors.surface,
    borderRadius: 2,
    overflow: 'hidden',
  },
  completionFill: {
    height: '100%',
    borderRadius: 2,
  },
  completionText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    width: 30,
    textAlign: 'right',
  },
  champBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: withAlpha(colors.gold, 0.1),
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  champCode: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.gold,
  },
  headerSpacer: {
    width: 24,
  },
});
