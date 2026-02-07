// Full pick detail screen
// View full details, edit, toggle public/private

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';
import { getBetTypeById } from '../constants/betTypes';
import { getStatById } from '../data/player_props_config';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';

export default function PickDetailScreen({ route, navigation }) {
  const { pickId } = route.params;
  const { picks, editPick, deletePick } = usePicks();
  const pick = picks.find(p => p.id === pickId);

  if (!pick) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Pick not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const betType = getBetTypeById(pick.betType);
  const badgeColor = colors.betType[pick.betType] || colors.textSecondary;

  const formatDate = (dateString) => {
    if (!dateString) return '--';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const handleTogglePublic = () => {
    editPick(pick.id, { isPublic: !pick.isPublic });
  };

  const handleDelete = () => {
    Alert.alert('Delete Pick', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deletePick(pick.id);
          navigation.goBack();
        },
      },
    ]);
  };

  // Build detail rows based on bet type
  const getDetailRows = () => {
    const rows = [];

    if (pick.team) rows.push({ label: 'Team', value: pick.team });
    if (pick.opponent) rows.push({ label: 'Opponent', value: pick.opponent });

    switch (pick.betType) {
      case 'match_result': {
        const labelMap = { '1': 'Home Win', 'X': 'Draw', '2': 'Away Win' };
        rows.push({ label: 'Pick', value: labelMap[pick.matchResult] || pick.matchResult });
        break;
      }
      case 'over_under_goals':
        rows.push({ label: 'Direction', value: pick.goalsOverUnder });
        rows.push({ label: 'Line', value: `${pick.goalsLine} goals` });
        break;
      case 'btts':
        rows.push({ label: 'BTTS', value: pick.btts ? 'Yes' : 'No' });
        break;
      case 'correct_score':
        rows.push({ label: 'Score', value: pick.correctScore });
        break;
      case 'first_goalscorer':
        rows.push({ label: 'Player', value: pick.firstGoalscorer });
        break;
      case 'asian_handicap':
        rows.push({ label: 'Handicap', value: pick.handicapLine });
        break;
      case 'player_prop': {
        const stat = pick.statCategory ? getStatById(pick.statCategory) : null;
        rows.push({ label: 'Player', value: pick.playerName });
        rows.push({ label: 'Stat', value: stat ? stat.name : pick.statCategory });
        if (stat?.inputType !== 'boolean') {
          rows.push({ label: 'Line', value: pick.statLine });
          rows.push({ label: 'Direction', value: pick.overUnder });
        }
        break;
      }
    }

    rows.push({ label: 'Odds', value: pick.odds });
    rows.push({ label: 'Confidence', value: `${pick.confidence}/5` });
    if (pick.notes) rows.push({ label: 'Notes', value: pick.notes });
    rows.push({ label: 'Created', value: formatDate(pick.createdAt) });

    return rows;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pick Detail</Text>
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash-outline" size={22} color={colors.loss} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Bet type badge */}
        <View style={styles.topRow}>
          <View style={[styles.badge, { backgroundColor: withAlpha(badgeColor, 0.15) }]}>
            <Text style={[styles.badgeText, { color: badgeColor }]}>
              {betType.shortName}
            </Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: withAlpha(colors.pending, 0.13) }]}>
            <Text style={[styles.statusText, { color: colors.pending }]}>
              PREDICTION
            </Text>
          </View>
        </View>

        {/* Detail rows */}
        {getDetailRows().map((row, i) => (
          <View key={i} style={styles.detailRow}>
            <Text style={styles.detailLabel}>{row.label}</Text>
            <Text style={styles.detailValue}>{row.value || '--'}</Text>
          </View>
        ))}

        {/* Visibility toggle */}
        <TouchableOpacity style={styles.visibilityToggle} onPress={handleTogglePublic}>
          <Ionicons
            name={pick.isPublic ? 'eye' : 'eye-off'}
            size={18}
            color={colors.textSecondary}
          />
          <Text style={styles.visibilityText}>
            {pick.isPublic ? 'Public — visible to friends' : 'Private — only you can see this'}
          </Text>
        </TouchableOpacity>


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
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    fontSize: 16,
    color: colors.textMuted,
  },
  content: {
    padding: spacing.screenPadding,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: spacing.chipBorderRadius,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  detailLabel: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
    maxWidth: '60%',
    textAlign: 'right',
  },
  visibilityToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
    marginTop: 8,
  },
  visibilityText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
