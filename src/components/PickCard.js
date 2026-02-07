// Displays a single pick card in the feed
// Pikkit-style: left accent bar, data-dense layout, embedded bet slip feel

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { getBetTypeById } from '../constants/betTypes';
import { getStatById } from '../data/player_props_config';

export default function PickCard({ pick, onDelete }) {
  const betType = getBetTypeById(pick.betType);
  const accentColor = colors.betType[pick.betType] || colors.textSecondary;

  // Left bar color = bet type accent
  const getBarColor = () => accentColor;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleLongPress = () => {
    Alert.alert(
      'Delete Pick',
      'Are you sure you want to delete this pick?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(pick.id) },
      ]
    );
  };

  const matchupLine = pick.opponent
    ? `${pick.team} vs ${pick.opponent}`
    : pick.team;

  // Compact prediction text
  const getPredictionText = () => {
    switch (pick.betType) {
      case 'match_result': {
        const labelMap = { '1': 'Home Win', 'X': 'Draw', '2': 'Away Win' };
        return labelMap[pick.matchResult] || pick.matchResult || '--';
      }
      case 'over_under_goals': {
        const dir = pick.goalsOverUnder
          ? pick.goalsOverUnder.charAt(0).toUpperCase() + pick.goalsOverUnder.slice(1)
          : '--';
        return `${dir} ${pick.goalsLine || '?'} Goals`;
      }
      case 'btts':
        return `BTTS ${pick.btts === true ? 'Yes' : pick.btts === false ? 'No' : '--'}`;
      case 'correct_score':
        return pick.correctScore || '--';
      case 'first_goalscorer':
        return pick.firstGoalscorer || '--';
      case 'asian_handicap': {
        const line = pick.handicapLine || '?';
        const sign = parseFloat(line) > 0 ? '+' : '';
        return `${pick.team} (${sign}${line})`;
      }
      case 'outright_winner':
        return 'Tournament Winner';
      case 'player_prop': {
        const stat = pick.statCategory ? getStatById(pick.statCategory) : null;
        const statName = stat ? stat.name : pick.statCategory || 'stat';
        if (stat && stat.inputType === 'boolean') {
          return `${pick.playerName || '--'} - ${statName}`;
        }
        const dir = pick.overUnder
          ? pick.overUnder.charAt(0).toUpperCase() + pick.overUnder.slice(1)
          : '--';
        return `${pick.playerName || '--'} ${dir} ${pick.statLine || '?'} ${statName}`;
      }
      default:
        return '';
    }
  };

  const getHeadline = () => {
    if (pick.betType === 'outright_winner') return pick.team || '--';
    if (pick.betType === 'player_prop' && pick.team && pick.opponent) return matchupLine;
    if (pick.betType === 'player_prop') return null;
    return matchupLine;
  };

  const headline = getHeadline();

  return (
    <TouchableOpacity
      style={styles.card}
      onLongPress={handleLongPress}
      activeOpacity={0.7}
    >
      {/* Left accent bar */}
      <View style={[styles.accentBar, { backgroundColor: getBarColor() }]} />

      <View style={styles.cardBody}>
        {/* Top row: bet type + date + status */}
        <View style={styles.topRow}>
          <Text style={[styles.betTypeLabel, { color: accentColor }]}>
            {betType.shortName}
          </Text>
          <Text style={styles.date}>{formatDate(pick.createdAt)}</Text>
        </View>

        {/* Matchup headline */}
        {headline && (
          <Text style={styles.headline} numberOfLines={1}>{headline}</Text>
        )}

        {/* Prediction detail */}
        <Text style={styles.prediction} numberOfLines={1}>
          {getPredictionText()}
        </Text>

        {/* Bottom row: odds + confidence + actions */}
        <View style={styles.bottomRow}>
          <Text style={styles.odds}>{pick.odds}</Text>

          <View style={styles.confidenceRow}>
            {[1, 2, 3, 4, 5].map((level) => (
              <View
                key={level}
                style={[
                  styles.confidenceDot,
                  level <= pick.confidence && {
                    backgroundColor: colors.confidence[pick.confidence],
                  },
                ]}
              />
            ))}
          </View>

        </View>

        {/* Notes */}
        {pick.notes ? (
          <Text style={styles.notes} numberOfLines={1}>{pick.notes}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    marginBottom: 8,
    overflow: 'hidden',
  },
  accentBar: {
    width: 3,
  },
  cardBody: {
    flex: 1,
    paddingVertical: 12,
    paddingLeft: 12,
    paddingRight: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  betTypeLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  date: {
    color: colors.textMuted,
    fontSize: 11,
  },
  headline: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  prediction: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  odds: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
    marginRight: 12,
  },
  confidenceRow: {
    flexDirection: 'row',
    gap: 3,
    flex: 1,
  },
  confidenceDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.border,
  },
  notes: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 6,
  },
});
