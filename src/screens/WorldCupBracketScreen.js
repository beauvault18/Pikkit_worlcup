// World Cup Bracket — March Madness style
// Horizontally scrollable bracket with stacked matchups
// R32 -> R16 -> QF -> SF -> Final -> Champion
// Tap teams to advance them through rounds

import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BRACKET_STRUCTURE, getTeamByCode } from '../constants/worldcup';
import { useWorldCup } from '../context/WorldCupContext';
import { colors, withAlpha } from '../constants/colors';
import { spacing } from '../constants/spacing';

const ROUND_SHORT = ['R32', 'R16', 'QF', 'SF', 'Final'];
const SLOT_HEIGHT = 36;
const MATCHUP_GAP = 8;
const ROUND_WIDTH = 114;

export default function WorldCupBracketScreen() {
  const {
    bracketPredictions,
    setBracketWinner,
    groupPredictions,
    syncBracketToFirestore,
    getChampion,
    getTotalPicks,
  } = useWorldCup();

  const navigation = useNavigation();

  const bracketRounds = useMemo(() => {
    const rounds = [];
    BRACKET_STRUCTURE.rounds.forEach((roundName, roundIndex) => {
      const count = BRACKET_STRUCTURE.matchesPerRound[roundIndex];
      const matchups = [];
      for (let i = 0; i < count; i++) {
        matchups.push({ id: `R${roundIndex}-M${i}`, teamA: null, teamB: null });
      }
      rounds.push({ name: roundName, shortName: ROUND_SHORT[roundIndex], matchups });
    });

    // Populate R32 with group advancers
    const groupIds = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
    const advancers = [];
    groupIds.forEach(gid => {
      const preds = groupPredictions[gid] || [];
      advancers.push(preds[0] || null);
      advancers.push(preds[1] || null);
    });

    const r32 = rounds[0].matchups;
    for (let i = 0; i < r32.length && i * 2 + 1 < advancers.length; i++) {
      r32[i].teamA = advancers[i * 2] ? getTeamByCode(advancers[i * 2]) : null;
      r32[i].teamB = advancers[i * 2 + 1] ? getTeamByCode(advancers[i * 2 + 1]) : null;
    }

    // Populate remaining R32 matchups (12-15) with 3rd-place qualifiers
    // 48-team WC: top 2 per group (24) + 8 best 3rd-place teams = 32
    const thirdPlaceTeams = [];
    groupIds.forEach(gid => {
      const preds = groupPredictions[gid] || [];
      if (preds[2]) thirdPlaceTeams.push(preds[2]);
    });
    // Fill R32 matchups 12-15 with first 8 third-place teams in pairs
    for (let i = 0; i < 4 && i * 2 + 1 < thirdPlaceTeams.length; i++) {
      r32[12 + i].teamA = getTeamByCode(thirdPlaceTeams[i * 2]);
      r32[12 + i].teamB = getTeamByCode(thirdPlaceTeams[i * 2 + 1]);
    }

    // Fill subsequent rounds from bracket predictions
    for (let roundIdx = 1; roundIdx < rounds.length; roundIdx++) {
      const prevRound = rounds[roundIdx - 1];
      const currentRound = rounds[roundIdx];
      for (let i = 0; i < currentRound.matchups.length; i++) {
        const prevMatch1 = prevRound.matchups[i * 2];
        const prevMatch2 = prevRound.matchups[i * 2 + 1];
        if (prevMatch1) {
          const w1 = bracketPredictions[prevMatch1.id];
          currentRound.matchups[i].teamA = w1 ? getTeamByCode(w1) : null;
        }
        if (prevMatch2) {
          const w2 = bracketPredictions[prevMatch2.id];
          currentRound.matchups[i].teamB = w2 ? getTeamByCode(w2) : null;
        }
      }
    }

    return rounds;
  }, [groupPredictions, bracketPredictions]);

  const totalPicks = getTotalPicks();
  const champion = getChampion();
  const championTeam = champion ? getTeamByCode(champion) : null;

  const handleSync = async () => {
    if (!champion) {
      Alert.alert('Pick a Champion', 'Tap a team in the Final to choose your champion before sharing.');
      return;
    }
    await syncBracketToFirestore();
    Alert.alert('Bracket Shared!', 'Your bracket is now visible to your group.', [
      { text: 'View Home', onPress: () => navigation.jumpTo('Home') },
    ]);
  };

  const renderTeamSlot = (team, matchId, isTop) => {
    if (!team) {
      return (
        <View style={[styles.slot, isTop ? styles.slotTop : styles.slotBottom]}>
          <Text style={styles.tbdText}>TBD</Text>
        </View>
      );
    }

    const isWinner = bracketPredictions[matchId] === team.code;

    return (
      <TouchableOpacity
        style={[
          styles.slot,
          isTop ? styles.slotTop : styles.slotBottom,
          isWinner && styles.slotWinner,
        ]}
        onPress={() => setBracketWinner(matchId, team.code)}
        activeOpacity={0.7}
      >
        <Text style={styles.slotFlag}>{team.flag}</Text>
        <Text
          style={[styles.slotCode, isWinner && styles.slotCodeWinner]}
          numberOfLines={1}
        >
          {team.code}
        </Text>
        {isWinner && (
          <Ionicons name="checkmark" size={11} color={colors.gold} />
        )}
      </TouchableOpacity>
    );
  };

  const renderRound = (round, roundIndex) => {
    const spacingMultiplier = Math.pow(2, roundIndex);
    const matchupHeight = SLOT_HEIGHT * 2 + MATCHUP_GAP;

    return (
      <View key={round.shortName} style={styles.roundColumn}>
        <Text style={styles.roundLabel}>{round.shortName}</Text>
        <View style={styles.matchupList}>
          {round.matchups.map((matchup, mIdx) => (
            <View
              key={matchup.id}
              style={{
                marginTop: mIdx === 0
                  ? (spacingMultiplier - 1) * (matchupHeight / 2)
                  : (spacingMultiplier - 1) * matchupHeight,
                marginBottom: MATCHUP_GAP,
              }}
            >
              {renderTeamSlot(matchup.teamA, matchup.id, true)}
              {renderTeamSlot(matchup.teamB, matchup.id, false)}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.progressText}>
              {totalPicks} / {BRACKET_STRUCTURE.totalMatches}
            </Text>
            <Text style={styles.progressLabel}>picks made</Text>
          </View>
          {championTeam && (
            <View style={styles.championBadge}>
              <Text style={styles.championFlag}>{championTeam.flag}</Text>
              <Text style={styles.championCode}>{championTeam.code}</Text>
              <Ionicons name="trophy" size={14} color={colors.gold} />
            </View>
          )}
          <TouchableOpacity style={styles.syncButton} onPress={handleSync}>
            <Ionicons name="cloud-upload-outline" size={16} color={colors.textPrimary} />
            <Text style={styles.syncText}>Share</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.instruction}>
          Fill groups (2 + optional 3rd), then tap teams to advance
        </Text>
      </View>

      {/* Bracket — nested scrollviews for vertical + horizontal */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
        style={styles.verticalScroll}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.bracketScroll}
          nestedScrollEnabled
        >
          {bracketRounds.map((round, idx) => renderRound(round, idx))}

          {/* Champion column */}
          <View style={styles.champColumn}>
            <Text style={styles.roundLabel}>CHAMP</Text>
            <View style={styles.matchupList}>
              <View style={{
                marginTop: (Math.pow(2, 4) - 1) * ((SLOT_HEIGHT * 2 + MATCHUP_GAP) / 2),
              }}>
                {championTeam ? (
                  <View style={styles.champCard}>
                    <Text style={styles.champCardFlag}>{championTeam.flag}</Text>
                    <Text style={styles.champCardName}>{championTeam.name}</Text>
                    <Ionicons name="trophy" size={18} color={colors.gold} />
                  </View>
                ) : (
                  <View style={styles.champCardEmpty}>
                    <Ionicons name="trophy-outline" size={22} color={colors.textMuted} />
                    <Text style={styles.champEmptyText}>?</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.gold,
  },
  progressLabel: {
    fontSize: 10,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  championBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: withAlpha(colors.gold, 0.1),
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  championFlag: {
    fontSize: 16,
  },
  championCode: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.gold,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.cardBackground,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  syncText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  instruction: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 6,
  },
  verticalScroll: {
    flex: 1,
  },
  bracketScroll: {
    paddingHorizontal: 12,
    paddingBottom: spacing.listBottomPadding,
    paddingTop: 4,
  },
  roundColumn: {
    width: ROUND_WIDTH,
    marginRight: 2,
  },
  roundLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.gold,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    textAlign: 'center',
    marginBottom: 6,
  },
  matchupList: {
    flex: 1,
  },
  slot: {
    flexDirection: 'row',
    alignItems: 'center',
    height: SLOT_HEIGHT,
    paddingHorizontal: 8,
    backgroundColor: colors.cardBackground,
  },
  slotTop: {
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  slotBottom: {
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  slotWinner: {
    backgroundColor: withAlpha(colors.gold, 0.1),
  },
  slotFlag: {
    fontSize: 13,
    marginRight: 5,
  },
  slotCode: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
    flex: 1,
  },
  slotCodeWinner: {
    color: colors.gold,
  },
  tbdText: {
    fontSize: 10,
    color: colors.textMuted,
  },
  champColumn: {
    width: 100,
    alignItems: 'center',
  },
  champCard: {
    alignItems: 'center',
    backgroundColor: withAlpha(colors.gold, 0.1),
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  champCardFlag: {
    fontSize: 26,
  },
  champCardName: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.gold,
    textAlign: 'center',
  },
  champCardEmpty: {
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  champEmptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textMuted,
  },
});
