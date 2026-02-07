// My World Cup Bets feed
// Pikkit-style: compact header, inline record, scrollable filters

import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePicks } from '../context/PicksContext';
import { calculateStats } from '../utils/calculations';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import PickCard from '../components/PickCard';
import EmptyState from '../components/EmptyState';

const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: '1x2', label: '1X2', betTypes: ['match_result'] },
  { key: 'ou', label: 'O/U', betTypes: ['over_under_goals'] },
  { key: 'btts', label: 'BTTS', betTypes: ['btts'] },
  { key: 'props', label: 'Props', betTypes: ['first_goalscorer', 'player_prop'] },
  { key: 'other', label: 'Other', betTypes: ['correct_score', 'asian_handicap', 'outright_winner'] },
];

export default function HomeScreen() {
  const { picks, isLoading, deletePick } = usePicks();
  const [activeFilter, setActiveFilter] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const stats = calculateStats(picks);

  const filteredPicks = activeFilter === 'all'
    ? picks
    : picks.filter(pick => {
        const activeOption = FILTER_OPTIONS.find(f => f.key === activeFilter);
        return activeOption?.betTypes?.includes(pick.betType);
      });

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleDelete = (pickId) => deletePick(pickId);

  const renderPick = ({ item }) => (
    <PickCard
      pick={item}
      onDelete={handleDelete}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header with inline record */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>My Bets</Text>
          <View style={styles.recordBadge}>
            <Text style={styles.recordText}>{stats.totalPicks}</Text>
            <Text style={styles.recordLabel}>picks</Text>
          </View>
        </View>
      </View>

      {/* Filter chips */}
      <View style={styles.filterContainer}>
        {FILTER_OPTIONS.map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterChip,
              activeFilter === filter.key && styles.filterChipActive,
            ]}
            onPress={() => setActiveFilter(filter.key)}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === filter.key && styles.filterTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Picks List */}
      {filteredPicks.length === 0 ? (
        <EmptyState
          title={activeFilter === 'all' ? "No bets yet" : `No ${FILTER_OPTIONS.find(f => f.key === activeFilter)?.label} bets`}
          message={
            activeFilter === 'all'
              ? "Tap + to add your first World Cup bet."
              : `No ${FILTER_OPTIONS.find(f => f.key === activeFilter)?.label} bets yet.`
          }
          icon={"\u26BD"}
        />
      ) : (
        <FlatList
          data={filteredPicks}
          renderItem={renderPick}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: spacing.headerPaddingBottom,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  recordBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  recordText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  recordLabel: {
    color: colors.textMuted,
    fontSize: 12,
    marginLeft: 4,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 6,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: spacing.chipBorderRadius,
    backgroundColor: colors.cardBackground,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  filterTextActive: {
    color: colors.buttonText,
  },
  listContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.listBottomPadding,
  },
});
