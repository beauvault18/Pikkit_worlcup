// Reusable autocomplete dropdown input
// Shows suggestions as user types, tapping a suggestion fills the input

import React from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function AutocompleteInput({
  value,
  onChangeText,
  suggestions = [],
  onSelectSuggestion,
  placeholder,
  label,
}) {
  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="words"
        />
        {suggestions.length > 0 && (
          <View style={styles.dropdown}>
            <FlatList
              data={suggestions}
              keyExtractor={(item, index) => `${item.code}-${index}`}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.suggestionRow}
                  onPress={() => onSelectSuggestion(item)}
                >
                  <Text style={styles.flag}>{item.flag}</Text>
                  <View style={styles.suggestionText}>
                    <Text style={styles.teamName}>{item.name}</Text>
                    <Text style={styles.teamMeta}>
                      {item.code} {item.group ? `\u00B7 Group ${item.group}` : ''}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    zIndex: 10,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.inputBorderRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: colors.surfaceElevated,
    borderRadius: spacing.cardBorderRadius,
    maxHeight: 200,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    marginTop: 4,
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  flag: {
    fontSize: 22,
    marginRight: 12,
  },
  suggestionText: {
    flex: 1,
  },
  teamName: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  teamMeta: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
});
