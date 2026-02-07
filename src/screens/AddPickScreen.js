// Form to add a new World Cup 2026 bet
// Soccer-specific bet types, team autocomplete, player props, odds, confidence

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { usePicks } from '../context/PicksContext';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import AutocompleteInput from '../components/AutocompleteInput';
import SoccerBetTypeSelector from '../components/SoccerBetTypeSelector';
import PlayerPropFields from '../components/PlayerPropFields';
import { worldcupTeams } from '../data/worldcup_teams';
import { filterTeams } from '../utils/search';

// Valid team names for validation (WC teams only)
const validTeamNames = new Set(
  worldcupTeams.filter(t => !t.isTBD).map(t => t.name.toLowerCase())
);

export default function AddPickScreen() {
  const navigation = useNavigation();
  const { addPick } = usePicks();

  // ── Team autocomplete state ──
  const [team, setTeam] = useState('');
  const [opponent, setOpponent] = useState('');

  // ── Bet type state ──
  const [betType, setBetType] = useState('match_result');

  // ── Bet-type-specific fields ──
  const [matchResult, setMatchResult] = useState(null);
  const [goalsLine, setGoalsLine] = useState(null);
  const [goalsOverUnder, setGoalsOverUnder] = useState(null);
  const [btts, setBtts] = useState(null);
  const [scoreA, setScoreA] = useState('');
  const [scoreB, setScoreB] = useState('');
  const [firstGoalscorer, setFirstGoalscorer] = useState('');
  const [handicapLine, setHandicapLine] = useState('');

  // ── Player prop fields ──
  const [playerName, setPlayerName] = useState('');
  const [selectedStat, setSelectedStat] = useState(null);
  const [statLine, setStatLine] = useState('');
  const [overUnder, setOverUnder] = useState(null);

  // ── Common fields ──
  const [odds, setOdds] = useState('');
  const [confidence, setConfidence] = useState(3);
  const [notes, setNotes] = useState('');

  // ── Computed suggestions ──
  const teamSuggestions = filterTeams(worldcupTeams, team);
  const opponentSuggestions = filterTeams(worldcupTeams, opponent);

  // Determine which sections to display based on bet type
  const isOutright = betType === 'outright_winner';
  const isPlayerProp = betType === 'player_prop';
  const needsOpponent = !isOutright && !isPlayerProp;

  // ── Validation ──
  const validate = () => {
    // Player prop: needs player name, stat, etc. but NOT team pickers
    if (isPlayerProp) {
      if (!playerName.trim()) {
        Alert.alert('Missing Info', 'Please enter a player name');
        return false;
      }
      if (!selectedStat) {
        Alert.alert('Missing Info', 'Please select a stat category');
        return false;
      }
    } else {
      // All other bet types need at least one team
      if (!team.trim()) {
        Alert.alert('Missing Info', 'Please enter a team');
        return false;
      }
      if (!validTeamNames.has(team.trim().toLowerCase())) {
        Alert.alert('Invalid Team', 'Please select a FIFA World Cup 2026 team');
        return false;
      }
      // Match-based bets need an opponent
      if (needsOpponent && !opponent.trim()) {
        Alert.alert('Missing Info', 'Please enter an opponent');
        return false;
      }
      if (needsOpponent && !validTeamNames.has(opponent.trim().toLowerCase())) {
        Alert.alert('Invalid Team', 'Please select a FIFA World Cup 2026 opponent');
        return false;
      }
    }

    // Odds always required
    if (!odds.trim()) {
      Alert.alert('Missing Info', 'Please enter the odds');
      return false;
    }
    const oddsNum = parseInt(odds, 10);
    if (isNaN(oddsNum)) {
      Alert.alert('Invalid Odds', 'Please enter valid American odds (e.g., -110 or +150)');
      return false;
    }

    // Bet-type-specific validation
    if (betType === 'match_result' && !matchResult) {
      Alert.alert('Missing Info', 'Please select a match result prediction (1, X, or 2)');
      return false;
    }
    if (betType === 'over_under_goals') {
      if (!goalsLine) {
        Alert.alert('Missing Info', 'Please select a goal line');
        return false;
      }
      if (!goalsOverUnder) {
        Alert.alert('Missing Info', 'Please select Over or Under');
        return false;
      }
    }
    if (betType === 'btts' && btts === null) {
      Alert.alert('Missing Info', 'Please select Yes or No for BTTS');
      return false;
    }
    if (betType === 'correct_score') {
      if (scoreA === '' || scoreB === '') {
        Alert.alert('Missing Info', 'Please enter the predicted score for both teams');
        return false;
      }
    }
    if (betType === 'first_goalscorer' && !firstGoalscorer.trim()) {
      Alert.alert('Missing Info', 'Please enter the first goalscorer name');
      return false;
    }
    if (betType === 'asian_handicap' && !handicapLine.trim()) {
      Alert.alert('Missing Info', 'Please enter the handicap line');
      return false;
    }

    return true;
  };

  // ── Submit ──
  const handleSubmit = () => {
    if (!validate()) return;

    const oddsNum = parseInt(odds, 10);
    const formattedOdds = oddsNum > 0 ? `+${oddsNum}` : `${oddsNum}`;

    const pickData = {
      team: team.trim() || null,
      opponent: needsOpponent ? (opponent.trim() || null) : null,
      odds: formattedOdds,
      confidence,
      notes: notes.trim() || null,
      betType,
      // Match Result
      matchResult: betType === 'match_result' ? matchResult : null,
      // Over/Under Goals
      goalsLine: betType === 'over_under_goals' ? goalsLine : null,
      goalsOverUnder: betType === 'over_under_goals' ? goalsOverUnder : null,
      // BTTS
      btts: betType === 'btts' ? btts : null,
      // Correct Score
      correctScore: betType === 'correct_score' ? `${scoreA}-${scoreB}` : null,
      // First Goalscorer
      firstGoalscorer: betType === 'first_goalscorer' ? firstGoalscorer.trim() : null,
      // Asian Handicap
      handicapLine: betType === 'asian_handicap' ? handicapLine.trim() : null,
      // Player Prop
      playerName: isPlayerProp ? playerName.trim() : null,
      statCategory: isPlayerProp ? selectedStat : null,
      statLine: isPlayerProp ? statLine.trim() : null,
      overUnder: isPlayerProp ? overUnder : null,
    };

    addPick(pickData);

    // Reset form
    setTeam('');
    setOpponent('');
    setBetType('match_result');
    setMatchResult(null);
    setGoalsLine(null);
    setGoalsOverUnder(null);
    setBtts(null);
    setScoreA('');
    setScoreB('');
    setFirstGoalscorer('');
    setHandicapLine('');
    setPlayerName('');
    setSelectedStat(null);
    setStatLine('');
    setOverUnder(null);
    setOdds('');
    setConfidence(3);
    setNotes('');

    Alert.alert('Pick Added!', 'Your bet has been saved.', [
      { text: 'OK', onPress: () => navigation.navigate('Home') },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Add Bet</Text>
            <Text style={styles.subtitle}>FIFA World Cup 2026</Text>
          </View>

          {/* Bet Type Selector */}
          <View style={styles.section}>
            <SoccerBetTypeSelector
              selectedBetType={betType}
              onSelectBetType={setBetType}
              matchResult={matchResult}
              onMatchResultChange={setMatchResult}
              goalsLine={goalsLine}
              onGoalsLineChange={setGoalsLine}
              goalsOverUnder={goalsOverUnder}
              onGoalsOverUnderChange={setGoalsOverUnder}
              btts={btts}
              onBttsChange={setBtts}
              scoreA={scoreA}
              onScoreAChange={setScoreA}
              scoreB={scoreB}
              onScoreBChange={setScoreB}
              firstGoalscorer={firstGoalscorer}
              onFirstGoalscorerChange={setFirstGoalscorer}
              handicapLine={handicapLine}
              onHandicapLineChange={setHandicapLine}
            />
          </View>

          {/* Player Prop Fields (shown only for player_prop bet type) */}
          {isPlayerProp && (
            <View style={styles.section}>
              <PlayerPropFields
                playerName={playerName}
                onPlayerNameChange={setPlayerName}
                selectedStat={selectedStat}
                onStatSelect={setSelectedStat}
                statLine={statLine}
                onStatLineChange={setStatLine}
                overUnder={overUnder}
                onOverUnderChange={setOverUnder}
              />
            </View>
          )}

          {/* Team Autocomplete (hidden for player_prop) */}
          {!isPlayerProp && (
            <View style={[styles.section, { zIndex: 20 }]}>
              <AutocompleteInput
                label={isOutright ? 'Team to Win *' : 'Team A *'}
                value={team}
                onChangeText={setTeam}
                suggestions={teamSuggestions}
                onSelectSuggestion={(item) => {
                  setTeam(item.name);
                }}
                placeholder={isOutright ? 'e.g., Brazil' : 'e.g., Argentina'}
              />
            </View>
          )}

          {/* Opponent Autocomplete (hidden for outright_winner and player_prop) */}
          {needsOpponent && (
            <View style={[styles.section, { zIndex: 10 }]}>
              <AutocompleteInput
                label="Team B *"
                value={opponent}
                onChangeText={setOpponent}
                suggestions={opponentSuggestions}
                onSelectSuggestion={(item) => {
                  setOpponent(item.name);
                }}
                placeholder="e.g., France"
              />
            </View>
          )}

          {/* Odds Input */}
          <View style={styles.section}>
            <Text style={styles.label}>Odds *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., -110 or +150"
              placeholderTextColor={colors.textMuted}
              value={odds}
              onChangeText={setOdds}
              keyboardType="numbers-and-punctuation"
            />
            <Text style={styles.helperText}>
              Enter American odds (negative for favorites, positive for underdogs)
            </Text>
          </View>

          {/* Confidence Selector */}
          <View style={styles.section}>
            <Text style={styles.label}>Confidence Level</Text>
            <View style={styles.confidenceContainer}>
              {[1, 2, 3, 4, 5].map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.confidenceButton,
                    confidence >= level && {
                      backgroundColor: colors.confidence[confidence],
                    },
                  ]}
                  onPress={() => setConfidence(level)}
                >
                  <Text
                    style={[
                      styles.confidenceText,
                      confidence >= level && styles.confidenceTextActive,
                    ]}
                  >
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.helperText}>
              {confidence === 1 && 'Low confidence - risky play'}
              {confidence === 2 && 'Below average confidence'}
              {confidence === 3 && 'Average confidence'}
              {confidence === 4 && 'High confidence - strong pick'}
              {confidence === 5 && 'Lock of the week!'}
            </Text>
          </View>

          {/* Notes Input */}
          <View style={styles.section}>
            <Text style={styles.label}>Notes (optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Why are you making this bet?"
              placeholderTextColor={colors.textMuted}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Lock It In</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.listBottomPadding,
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
  subtitle: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: spacing.screenPadding,
    marginBottom: 20,
  },
  label: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.inputBorderRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
  },
  textArea: {
    minHeight: 72,
    paddingTop: 12,
  },
  helperText: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 6,
  },
  confidenceContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  confidenceButton: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confidenceText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textMuted,
  },
  confidenceTextActive: {
    color: colors.background,
  },
  submitButton: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: colors.primary,
    borderRadius: spacing.buttonBorderRadius,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitButtonText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
