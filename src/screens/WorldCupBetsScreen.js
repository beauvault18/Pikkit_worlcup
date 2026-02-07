// World Cup Bets — Pikkit-style: flat filter chips, data-dense feed

import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';
import PickCard from '../components/PickCard';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import EmptyState from '../components/EmptyState';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: '1x2', label: '1X2', betTypes: ['match_result'] },
  { id: 'ou', label: 'O/U', betTypes: ['over_under_goals'] },
  { id: 'btts', label: 'BTTS', betTypes: ['btts'] },
  { id: 'props', label: 'Props', betTypes: ['first_goalscorer', 'player_prop'] },
];

export default function WorldCupBetsScreen() {
  const { picks, deletePick } = usePicks();
  const navigation = useNavigation();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredPicks = picks.filter(pick => {
    if (activeFilter === 'all') return true;
    const activeOption = FILTERS.find(f => f.id === activeFilter);
    return activeOption?.betTypes?.includes(pick.betType);
  });

  const renderItem = ({ item }) => (
    <PickCard
      pick={item}
      onDelete={deletePick}
    />
  );

  return (
    <View style={styles.container}>
      {/* Filter chips */}
      <View style={styles.filterRow}>
        {FILTERS.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterChip,
              activeFilter === filter.id && styles.filterChipActive,
            ]}
            onPress={() => setActiveFilter(filter.id)}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === filter.id && styles.filterTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Picks list */}
      <FlatList
        data={filteredPicks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            title="No bets yet"
            message="Tap + to add a World Cup bet"
            icon="⚽"
          />
        }
      />

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddPick')}
      >
        <Ionicons name="add" size={24} color={colors.buttonText} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: 10,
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
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  filterTextActive: {
    color: colors.buttonText,
  },
  list: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: 80,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
