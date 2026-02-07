// Friend card — Pikkit-style: compact, avatar with initials, inline record

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { getTeamByCode } from '../constants/worldcup';

export default function FriendCard({ friend, championCode, onPress }) {
  const initials = (friend.displayName || 'U')
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const stats = friend.stats || {};
  const pickCount = stats.totalPicks || 0;
  const championTeam = championCode ? getTeamByCode(championCode) : null;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress?.(friend)}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {friend.displayName || 'User'}
        </Text>
        <Text style={styles.subtitle}>
          {pickCount} {pickCount === 1 ? 'pick' : 'picks'}
          {stats.bracketComplete ? '  •  Bracket done' : ''}
        </Text>
      </View>
      {championTeam && (
        <View style={styles.championPick}>
          <Text style={styles.championFlag}>{championTeam.flag}</Text>
          <Text style={styles.championCode}>{championTeam.code}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 12,
    marginBottom: 6,
  },
  avatar: {
    width: spacing.avatarSize,
    height: spacing.avatarSize,
    borderRadius: spacing.avatarBorderRadius,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  championPick: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 8,
  },
  championFlag: {
    fontSize: 18,
  },
  championCode: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.gold,
  },
});
