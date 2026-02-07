// Stats dashboard
// Pre-betting: total picks, bet type breakdown, avg confidence, teams covered

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePicks } from '../context/PicksContext';
import { useAuth } from '../context/AuthContext';
import { calculateStats } from '../utils/calculations';
import { clearPicks } from '../utils/storage';
import { getBetTypeById } from '../constants/betTypes';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';

export default function ProfileScreen() {
  const { picks } = usePicks();
  const { user, signOut } = useAuth();
  const stats = calculateStats(picks);

  const handleReset = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete all your picks. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await clearPicks();
            Alert.alert('Done', 'All picks have been deleted. Restart the app to see changes.');
          },
        },
      ]
    );
  };

  // Build bet type breakdown bars
  const betTypeEntries = Object.entries(stats.betTypeCounts)
    .sort((a, b) => b[1] - a[1]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Stats</Text>
        </View>

        {/* Top stat row: Picks | Confidence | Teams */}
        <View style={styles.topStatsRow}>
          <View style={styles.topStat}>
            <Text style={styles.topStatValue}>{stats.totalPicks}</Text>
            <Text style={styles.topStatLabel}>PICKS</Text>
          </View>
          <View style={styles.topStatDivider} />
          <View style={styles.topStat}>
            <Text style={styles.topStatValue}>
              {stats.avgConfidence}
            </Text>
            <Text style={styles.topStatLabel}>AVG CONF</Text>
          </View>
          <View style={styles.topStatDivider} />
          <View style={styles.topStat}>
            <Text style={styles.topStatValue}>{stats.uniqueTeams}</Text>
            <Text style={styles.topStatLabel}>TEAMS</Text>
          </View>
        </View>

        {/* Bet type breakdown */}
        {betTypeEntries.length > 0 && (
          <View style={styles.section}>
            <View style={styles.breakdownCard}>
              <Text style={styles.breakdownTitle}>Bet Type Breakdown</Text>
              {betTypeEntries.map(([type, count]) => {
                const betType = getBetTypeById(type);
                const accentColor = colors.betType[type] || colors.textSecondary;
                const pct = stats.totalPicks > 0 ? count / stats.totalPicks : 0;
                return (
                  <View key={type} style={styles.breakdownRow}>
                    <Text style={[styles.breakdownLabel, { color: accentColor }]}>
                      {betType?.shortName || type}
                    </Text>
                    <View style={styles.breakdownBarTrack}>
                      <View style={[styles.breakdownBarFill, {
                        flex: pct,
                        backgroundColor: accentColor,
                      }]} />
                      <View style={{ flex: 1 - pct }} />
                    </View>
                    <Text style={styles.breakdownCount}>{count}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Confidence breakdown */}
        {stats.totalPicks > 0 && (
          <View style={styles.section}>
            <View style={styles.breakdownCard}>
              <Text style={styles.breakdownTitle}>Confidence Spread</Text>
              <View style={styles.confidenceRow}>
                {[1, 2, 3, 4, 5].map((level) => {
                  const count = picks.filter(p => p.confidence === level).length;
                  return (
                    <View key={level} style={styles.confidenceItem}>
                      <Text style={styles.confidenceCount}>{count}</Text>
                      <View style={[styles.confidenceDot, {
                        backgroundColor: count > 0 ? colors.confidence[level] : colors.border,
                      }]} />
                      <Text style={styles.confidenceLabel}>{level}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleReset}>
            <Text style={[styles.actionBtnText, { color: colors.loss }]}>Reset All Data</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => {
              Alert.alert('Sign Out', 'Are you sure?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Sign Out', onPress: signOut },
              ]);
            }}
          >
            <Text style={styles.actionBtnText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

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
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: spacing.headerPaddingBottom,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  // Top stat row
  topStatsRow: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    marginHorizontal: 16,
    borderRadius: spacing.cardBorderRadius,
    paddingVertical: 18,
    marginBottom: 16,
  },
  topStat: {
    flex: 1,
    alignItems: 'center',
  },
  topStatValue: {
    ...typography.stat,
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  topStatLabel: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginTop: 4,
  },
  topStatDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  // Sections
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  // Breakdown card
  breakdownCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 14,
  },
  breakdownTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  breakdownLabel: {
    fontSize: 11,
    fontWeight: '700',
    width: 50,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  breakdownBarTrack: {
    flex: 1,
    flexDirection: 'row',
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.surfaceElevated,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  breakdownBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  breakdownCount: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    width: 24,
    textAlign: 'right',
  },
  // Confidence spread
  confidenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  confidenceItem: {
    alignItems: 'center',
    gap: 4,
  },
  confidenceCount: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  confidenceDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  confidenceLabel: {
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '600',
  },
  // Actions
  actionsSection: {
    paddingHorizontal: 16,
    gap: 8,
  },
  actionBtn: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    paddingVertical: 14,
    alignItems: 'center',
  },
  actionBtnText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
});
