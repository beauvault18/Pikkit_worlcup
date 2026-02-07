// Player prop bet fields for soccer
// Player name input, stat category selector, stat line, over/under toggle

import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { colors, withAlpha } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { playerPropStats } from '../data/player_props_config';

export default function PlayerPropFields({
  playerName,
  onPlayerNameChange,
  selectedStat,
  onStatSelect,
  statLine,
  onStatLineChange,
  overUnder,
  onOverUnderChange,
}) {
  const currentStat = playerPropStats.find(s => s.id === selectedStat);
  const isBoolean = currentStat?.inputType === 'boolean';

  return (
    <View style={styles.container}>
      {/* Player Name */}
      <Text style={styles.label}>Player Name *</Text>
      <TextInput
        style={styles.input}
        value={playerName}
        onChangeText={onPlayerNameChange}
        placeholder="e.g., Mbapp\u00E9, Messi, Ronaldo"
        placeholderTextColor={colors.textMuted}
        autoCapitalize="words"
      />

      {/* Stat Category */}
      <Text style={[styles.label, { marginTop: 20 }]}>Stat Category *</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.statChips}
      >
        {playerPropStats.map((stat) => (
          <TouchableOpacity
            key={stat.id}
            style={[
              styles.statChip,
              selectedStat === stat.id && styles.statChipActive,
            ]}
            onPress={() => onStatSelect(stat.id)}
          >
            <Text style={[
              styles.statChipText,
              selectedStat === stat.id && styles.statChipTextActive,
            ]}>
              {stat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stat Line + Over/Under (for numeric stats) */}
      {selectedStat && !isBoolean && (
        <View style={styles.lineSection}>
          <Text style={styles.label}>Line *</Text>
          <TextInput
            style={styles.lineInput}
            value={statLine}
            onChangeText={onStatLineChange}
            placeholder="e.g., 0.5, 1.5, 2.5"
            placeholderTextColor={colors.textMuted}
            keyboardType="decimal-pad"
          />
          <View style={styles.overUnderRow}>
            <TouchableOpacity
              style={[
                styles.ouButton,
                overUnder === 'over' && { backgroundColor: withAlpha(colors.win, 0.19), borderColor: colors.win },
              ]}
              onPress={() => onOverUnderChange('over')}
            >
              <Text style={[
                styles.ouText,
                overUnder === 'over' && { color: colors.win },
              ]}>
                Over
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.ouButton,
                overUnder === 'under' && { backgroundColor: withAlpha(colors.loss, 0.19), borderColor: colors.loss },
              ]}
              onPress={() => onOverUnderChange('under')}
            >
              <Text style={[
                styles.ouText,
                overUnder === 'under' && { color: colors.loss },
              ]}>
                Under
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Boolean stat (e.g., Anytime Goalscorer) — no line needed */}
      {selectedStat && isBoolean && (
        <View style={styles.lineSection}>
          <Text style={styles.booleanNote}>
            This is a Yes/No bet. No line needed.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.inputBorderRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
  },
  statChips: {
    gap: 6,
    paddingBottom: 4,
  },
  statChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: spacing.chipBorderRadius,
    backgroundColor: colors.cardBackground,
  },
  statChipActive: {
    backgroundColor: withAlpha(colors.betType.player_prop, 0.15),
  },
  statChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  statChipTextActive: {
    color: colors.betType.player_prop,
  },
  lineSection: {
    marginTop: 16,
  },
  lineInput: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.inputBorderRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  overUnderRow: {
    flexDirection: 'row',
    gap: 8,
  },
  ouButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
  },
  ouText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textMuted,
  },
  booleanNote: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
});
