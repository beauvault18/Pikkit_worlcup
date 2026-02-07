// World Cup Groups — Pikkit-style: flat grid, tight spacing

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { WORLD_CUP_2026, getGroupIds } from '../constants/worldcup';
import { useWorldCup } from '../context/WorldCupContext';
import GroupCard from '../components/GroupCard';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function WorldCupGroupsScreen() {
  const { groupPredictions, toggleGroupAdvancer, getGroupsCompleted } = useWorldCup();
  const groupIds = getGroupIds();
  const { completed, total } = getGroupsCompleted();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Progress */}
      <View style={styles.progressRow}>
        <Text style={styles.progressText}>{completed}/{total} groups</Text>
        <Text style={styles.instruction}>Tap 2 to advance, 3rd optional</Text>
      </View>

      {/* Groups grid */}
      <View style={styles.grid}>
        {groupIds.map((groupId) => (
          <View key={groupId} style={styles.gridItem}>
            <GroupCard
              groupId={groupId}
              teams={WORLD_CUP_2026.groups[groupId]}
              advancers={groupPredictions[groupId] || []}
              onToggle={toggleGroupAdvancer}
            />
          </View>
        ))}
      </View>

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
    padding: spacing.screenPadding,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gold,
  },
  instruction: {
    fontSize: 11,
    color: colors.textMuted,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridItem: {
    width: '48%',
    flexGrow: 1,
  },
});
