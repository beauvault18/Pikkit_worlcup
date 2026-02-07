// Soccer-specific bet type selector
// Horizontal scrollable chips + conditional fields per bet type

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { colors, withAlpha } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { betTypes, goalLines, matchResultOptions } from '../constants/betTypes';

export default function SoccerBetTypeSelector({
  selectedBetType,
  onSelectBetType,
  // Match Result (1X2)
  matchResult,
  onMatchResultChange,
  // Over/Under Goals
  goalsLine,
  onGoalsLineChange,
  goalsOverUnder,
  onGoalsOverUnderChange,
  // BTTS
  btts,
  onBttsChange,
  // Correct Score
  scoreA,
  onScoreAChange,
  scoreB,
  onScoreBChange,
  // First Goalscorer
  firstGoalscorer,
  onFirstGoalscorerChange,
  // Asian Handicap
  handicapLine,
  onHandicapLineChange,
}) {
  return (
    <View style={styles.container}>
      {/* Bet Type Chips */}
      <Text style={styles.label}>Bet Type *</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipList}
      >
        {betTypes.map((bt) => (
          <TouchableOpacity
            key={bt.id}
            style={[
              styles.chip,
              selectedBetType === bt.id && {
                backgroundColor: withAlpha(colors.betType[bt.id] || colors.primary, 0.19),
                borderColor: colors.betType[bt.id] || colors.primary,
              },
            ]}
            onPress={() => onSelectBetType(bt.id)}
          >
            <Text
              style={[
                styles.chipText,
                selectedBetType === bt.id && {
                  color: colors.betType[bt.id] || colors.primary,
                },
              ]}
            >
              {bt.shortName}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Conditional Fields */}
      {selectedBetType === 'match_result' && (
        <View style={styles.fieldSection}>
          <Text style={styles.fieldLabel}>Your Prediction</Text>
          <View style={styles.toggleRow}>
            {matchResultOptions.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.toggleButton,
                  matchResult === opt.id && styles.toggleButtonActive,
                ]}
                onPress={() => onMatchResultChange(opt.id)}
              >
                <Text style={[
                  styles.toggleText,
                  matchResult === opt.id && styles.toggleTextActive,
                ]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {selectedBetType === 'over_under_goals' && (
        <View style={styles.fieldSection}>
          <Text style={styles.fieldLabel}>Goal Line</Text>
          <View style={styles.toggleRow}>
            {goalLines.map((line) => (
              <TouchableOpacity
                key={line}
                style={[
                  styles.lineChip,
                  goalsLine === line && styles.lineChipActive,
                ]}
                onPress={() => onGoalsLineChange(line)}
              >
                <Text style={[
                  styles.lineChipText,
                  goalsLine === line && styles.lineChipTextActive,
                ]}>
                  {line}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={[styles.toggleRow, { marginTop: 12 }]}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                goalsOverUnder === 'over' && { backgroundColor: withAlpha(colors.win, 0.19), borderColor: colors.win },
              ]}
              onPress={() => onGoalsOverUnderChange('over')}
            >
              <Text style={[
                styles.toggleText,
                goalsOverUnder === 'over' && { color: colors.win },
              ]}>
                Over
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                goalsOverUnder === 'under' && { backgroundColor: withAlpha(colors.loss, 0.19), borderColor: colors.loss },
              ]}
              onPress={() => onGoalsOverUnderChange('under')}
            >
              <Text style={[
                styles.toggleText,
                goalsOverUnder === 'under' && { color: colors.loss },
              ]}>
                Under
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {selectedBetType === 'btts' && (
        <View style={styles.fieldSection}>
          <Text style={styles.fieldLabel}>Both Teams to Score?</Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                btts === true && { backgroundColor: withAlpha(colors.win, 0.19), borderColor: colors.win },
              ]}
              onPress={() => onBttsChange(true)}
            >
              <Text style={[styles.toggleText, btts === true && { color: colors.win }]}>Yes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                btts === false && { backgroundColor: withAlpha(colors.loss, 0.19), borderColor: colors.loss },
              ]}
              onPress={() => onBttsChange(false)}
            >
              <Text style={[styles.toggleText, btts === false && { color: colors.loss }]}>No</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {selectedBetType === 'correct_score' && (
        <View style={styles.fieldSection}>
          <Text style={styles.fieldLabel}>Predicted Score</Text>
          <View style={styles.scoreRow}>
            <TextInput
              style={styles.scoreInput}
              value={scoreA}
              onChangeText={onScoreAChange}
              keyboardType="number-pad"
              placeholder="0"
              placeholderTextColor={colors.textMuted}
              maxLength={2}
            />
            <Text style={styles.scoreDash}>-</Text>
            <TextInput
              style={styles.scoreInput}
              value={scoreB}
              onChangeText={onScoreBChange}
              keyboardType="number-pad"
              placeholder="0"
              placeholderTextColor={colors.textMuted}
              maxLength={2}
            />
          </View>
        </View>
      )}

      {selectedBetType === 'first_goalscorer' && (
        <View style={styles.fieldSection}>
          <Text style={styles.fieldLabel}>Player Name</Text>
          <TextInput
            style={styles.textInput}
            value={firstGoalscorer}
            onChangeText={onFirstGoalscorerChange}
            placeholder="e.g., Mbapp\u00E9"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="words"
          />
        </View>
      )}

      {selectedBetType === 'asian_handicap' && (
        <View style={styles.fieldSection}>
          <Text style={styles.fieldLabel}>Handicap Line</Text>
          <TextInput
            style={styles.textInput}
            value={handicapLine}
            onChangeText={onHandicapLineChange}
            placeholder="e.g., -1.5 or +0.5"
            placeholderTextColor={colors.textMuted}
            keyboardType="numbers-and-punctuation"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  chipList: {
    gap: 6,
    paddingBottom: 4,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: spacing.chipBorderRadius,
    backgroundColor: colors.cardBackground,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
  },
  fieldSection: {
    marginTop: 16,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: withAlpha(colors.draw, 0.15),
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
  },
  toggleTextActive: {
    color: colors.draw,
  },
  lineChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
  },
  lineChipActive: {
    backgroundColor: withAlpha(colors.betType.over_under_goals, 0.15),
  },
  lineChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textMuted,
  },
  lineChipTextActive: {
    color: colors.betType.over_under_goals,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  scoreInput: {
    backgroundColor: colors.cardBackground,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
    width: 72,
  },
  scoreDash: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textMuted,
  },
  textInput: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.inputBorderRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
  },
});
