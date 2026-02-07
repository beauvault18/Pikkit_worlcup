// Group detail — member picks feed, leaderboard, brackets
// Tabs: Picks | Leaderboard | Brackets

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getGroup, getUserProfile, getGroupBracketsWithProfiles } from '../utils/firestore';
import { getTeamByCode } from '../constants/worldcup';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import EmptyState from '../components/EmptyState';

const TABS = ['Picks', 'Leaderboard', 'Brackets'];

export default function GroupDetailScreen({ route, navigation }) {
  const { groupId } = route.params;
  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);
  const [brackets, setBrackets] = useState([]);
  const [activeTab, setActiveTab] = useState('Brackets');

  useEffect(() => {
    loadGroup();
  }, [groupId]);

  const loadGroup = async () => {
    const g = await getGroup(groupId);
    if (g) {
      setGroup(g);
      const [profiles, memberBrackets] = await Promise.all([
        Promise.all((g.members || []).map(uid => getUserProfile(uid))),
        getGroupBracketsWithProfiles(g.members || []),
      ]);
      setMembers(profiles.filter(Boolean));
      setBrackets(memberBrackets);
    }
  };

  const leaderboard = [...members].sort((a, b) => {
    const aPicks = a.stats?.totalPicks || 0;
    const bPicks = b.stats?.totalPicks || 0;
    return bPicks - aPicks;
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'Picks':
        return (
          <EmptyState
            title="Group picks feed coming soon"
            message="Members' public picks will appear here"
          />
        );
      case 'Leaderboard':
        return (
          <FlatList
            data={leaderboard}
            keyExtractor={(item) => item.uid}
            renderItem={({ item, index }) => (
              <View style={styles.leaderboardRow}>
                <Text style={[styles.rank, index === 0 && { color: colors.gold }]}>
                  #{index + 1}
                </Text>
                <View style={styles.leaderboardInfo}>
                  <Text style={styles.leaderboardName}>{item.displayName}</Text>
                  <Text style={styles.leaderboardRecord}>
                    {item.stats?.totalPicks || 0} picks
                  </Text>
                </View>
              </View>
            )}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No members yet</Text>
            }
          />
        );
      case 'Brackets':
        return renderBracketsTab();
      default:
        return null;
    }
  };

  const renderBracketsTab = () => {
    const totalMembers = group?.members?.length || 0;
    const submitted = brackets.length;

    return (
      <ScrollView contentContainerStyle={styles.bracketsContent}>
        {/* Summary card */}
        <View style={styles.bracketSummary}>
          <View style={styles.bracketStatRow}>
            <View style={styles.bracketStat}>
              <Text style={styles.bracketStatValue}>{submitted}</Text>
              <Text style={styles.bracketStatLabel}>Submitted</Text>
            </View>
            <View style={styles.bracketDivider} />
            <View style={styles.bracketStat}>
              <Text style={styles.bracketStatValue}>{totalMembers}</Text>
              <Text style={styles.bracketStatLabel}>Members</Text>
            </View>
            <View style={styles.bracketDivider} />
            <View style={styles.bracketStat}>
              <Text style={[styles.bracketStatValue, { color: colors.gold }]}>
                {submitted > 0 ? Math.round((submitted / totalMembers) * 100) : 0}%
              </Text>
              <Text style={styles.bracketStatLabel}>Complete</Text>
            </View>
          </View>
        </View>

        {/* Action buttons */}
        <View style={styles.bracketActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('CommunityBracket', { groupId })}
          >
            <Ionicons name="stats-chart" size={18} color={colors.gold} />
            <Text style={styles.actionButtonText}>Compare Brackets</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('BracketLeaderboard', { groupId })}
          >
            <Ionicons name="podium" size={18} color={colors.gold} />
            <Text style={styles.actionButtonText}>Rankings</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Member bracket status */}
        <Text style={styles.bracketSectionTitle}>MEMBER BRACKETS</Text>
        {brackets.map((bracket) => {
          const picks = bracket.bracketPredictions || {};
          const totalPicks = Object.keys(picks).length;
          const champion = picks['R4-M0'];
          const champTeam = champion ? getTeamByCode(champion) : null;

          return (
            <View key={bracket.uid} style={styles.memberBracketRow}>
              <View style={styles.memberAvatar}>
                <Text style={styles.memberInitial}>
                  {(bracket.displayName || '?')[0].toUpperCase()}
                </Text>
              </View>
              <View style={styles.memberBracketInfo}>
                <Text style={styles.memberBracketName}>{bracket.displayName}</Text>
                <Text style={styles.memberBracketPicks}>{totalPicks}/31 picks</Text>
              </View>
              {champTeam && (
                <View style={styles.memberChampBadge}>
                  <Text style={styles.memberChampFlag}>{champTeam.flag}</Text>
                  <Text style={styles.memberChampCode}>{champTeam.code}</Text>
                </View>
              )}
            </View>
          );
        })}

        {/* Members who haven't submitted */}
        {members.filter(m => !brackets.find(b => b.uid === m.uid)).map((member) => (
          <View key={member.uid} style={[styles.memberBracketRow, styles.memberBracketRowDimmed]}>
            <View style={styles.memberAvatar}>
              <Text style={styles.memberInitial}>
                {(member.displayName || '?')[0].toUpperCase()}
              </Text>
            </View>
            <View style={styles.memberBracketInfo}>
              <Text style={styles.memberBracketName}>{member.displayName}</Text>
              <Text style={styles.memberBracketPicks}>Not submitted</Text>
            </View>
          </View>
        ))}

        <View style={{ height: spacing.listBottomPadding }} />
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.groupName} numberOfLines={1}>
            {group?.name || 'Group'}
          </Text>
          <Text style={styles.memberCount}>
            {members.length} members • Code: {group?.inviteCode}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Chat', {
            groupId,
            groupName: group?.name,
          })}
        >
          <Ionicons name="chatbubble-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={{ flex: 1 }}>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: 12,
    gap: 12,
  },
  headerInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  memberCount: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.screenPadding,
    gap: 8,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: withAlpha(colors.gold, 0.15),
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
  },
  tabTextActive: {
    color: colors.gold,
  },
  emptyContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 80,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.listBottomPadding,
  },
  leaderboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 14,
    marginBottom: 6,
  },
  rank: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textSecondary,
    width: 40,
    textAlign: 'center',
  },
  leaderboardInfo: {
    flex: 1,
    marginLeft: 8,
  },
  leaderboardName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  leaderboardRecord: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  // Brackets tab
  bracketsContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.listBottomPadding,
  },
  bracketSummary: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 16,
    marginBottom: 12,
  },
  bracketStatRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bracketStat: {
    flex: 1,
    alignItems: 'center',
  },
  bracketStatValue: {
    ...typography.stat,
    color: colors.textPrimary,
  },
  bracketStatLabel: {
    fontSize: 10,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  bracketDivider: {
    width: StyleSheet.hairlineWidth,
    height: 30,
    backgroundColor: colors.border,
  },
  bracketActions: {
    gap: 6,
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 10,
    padding: 14,
    gap: 10,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
  },
  bracketSectionTitle: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginBottom: 10,
  },
  memberBracketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 12,
    marginBottom: 6,
    gap: 10,
  },
  memberAvatar: {
    width: spacing.avatarSize,
    height: spacing.avatarSize,
    borderRadius: spacing.avatarBorderRadius,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInitial: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  memberBracketInfo: {
    flex: 1,
  },
  memberBracketName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  memberBracketPicks: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  memberChampBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: withAlpha(colors.gold, 0.1),
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  memberChampFlag: {
    fontSize: 14,
  },
  memberChampCode: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.gold,
  },
  memberBracketRowDimmed: {
    opacity: 0.5,
  },
});
