// Friends Hub — Pikkit-style social feed
// Clean header, compact cards, minimal borders

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSocial } from '../context/SocialContext';
import { getBracket } from '../utils/firestore';
import FriendCard from '../components/FriendCard';
import { colors, withAlpha } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';
import EmptyState from '../components/EmptyState';

export default function FriendsHubScreen({ navigation }) {
  const {
    friends,
    groups,
    searchUsers,
    addFriend,
    createGroup,
    joinGroup,
  } = useSocial();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [friendChampions, setFriendChampions] = useState({});

  // Load each friend's champion pick from their bracket
  useEffect(() => {
    if (friends.length === 0) return;
    const loadChampions = async () => {
      const champs = {};
      await Promise.all(
        friends.map(async (f) => {
          const bracket = await getBracket(f.uid);
          if (bracket?.bracketPredictions?.['R4-M0']) {
            champs[f.uid] = bracket.bracketPredictions['R4-M0'];
          }
        })
      );
      setFriendChampions(champs);
    };
    loadChampions();
  }, [friends]);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.length >= 2) {
      const results = await searchUsers(query);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleAddFriend = async (friendUid) => {
    try {
      await addFriend(friendUid);
      Alert.alert('Friend added!');
      setSearchResults([]);
      setSearchQuery('');
      setShowSearch(false);
    } catch (e) {
      Alert.alert('Error', 'Could not add friend.');
    }
  };

  const handleCreateGroup = () => {
    Alert.prompt('Create Group', 'Enter a name for your group:', async (name) => {
      if (!name?.trim()) return;
      try {
        const result = await createGroup(name.trim());
        if (result) {
          Alert.alert('Group Created!', `Invite code: ${result.inviteCode}\nShare this code with friends.`);
        }
      } catch (e) {
        Alert.alert('Error', 'Could not create group.');
      }
    });
  };

  const handleJoinGroup = () => {
    Alert.prompt('Join Group', 'Enter the invite code:', async (code) => {
      if (!code?.trim()) return;
      try {
        const group = await joinGroup(code.trim().toUpperCase());
        if (group) {
          Alert.alert('Joined!', `You joined ${group.name}`);
        } else {
          Alert.alert('Not Found', 'No group found with that code.');
        }
      } catch (e) {
        Alert.alert('Error', 'Could not join group.');
      }
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Social</Text>
        <TouchableOpacity
          style={styles.searchBtn}
          onPress={() => setShowSearch(!showSearch)}
        >
          <Ionicons
            name={showSearch ? 'close' : 'search'}
            size={20}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      {/* Search */}
      {showSearch && (
        <View style={styles.searchSection}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={handleSearch}
            placeholder="Search users..."
            placeholderTextColor={colors.textMuted}
            autoFocus
          />
          {searchResults.map((user) => (
            <TouchableOpacity
              key={user.uid}
              style={styles.searchResult}
              onPress={() => handleAddFriend(user.uid)}
            >
              <Text style={styles.searchResultName}>{user.displayName}</Text>
              <Ionicons name="person-add" size={16} color={colors.primary} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Action buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionButton} onPress={handleCreateGroup}>
          <Ionicons name="add" size={18} color={colors.primary} />
          <Text style={styles.actionText}>Create</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleJoinGroup}>
          <Ionicons name="enter-outline" size={18} color={colors.primary} />
          <Text style={styles.actionText}>Join</Text>
        </TouchableOpacity>
      </View>

      {/* Groups */}
      {groups.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>GROUPS</Text>
          {groups.map((group) => (
            <TouchableOpacity
              key={group.id}
              style={styles.groupCard}
              onPress={() => navigation.navigate('GroupDetail', { groupId: group.id })}
            >
              <View style={styles.groupAvatar}>
                <Ionicons name="people" size={16} color={colors.gold} />
              </View>
              <View style={styles.groupInfo}>
                <Text style={styles.groupName}>{group.name}</Text>
                <Text style={styles.groupMeta}>
                  {group.members?.length || 0} members
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Friends list */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>FRIENDS ({friends.length})</Text>
      </View>
      <FlatList
        data={friends}
        keyExtractor={(item) => item.uid}
        renderItem={({ item }) => (
          <FriendCard friend={item} championCode={friendChampions[item.uid]} onPress={() => {}} />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            title="No friends yet"
            message="Search to find and add friends"
          />
        }
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: spacing.headerPaddingBottom,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  searchBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchSection: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.inputBorderRadius,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  searchResult: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    padding: 10,
    borderRadius: 8,
    marginBottom: 4,
  },
  searchResultName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  actionRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.cardBackground,
    paddingVertical: 12,
    borderRadius: spacing.cardBorderRadius,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginBottom: 10,
  },
  groupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.cardBorderRadius,
    padding: 12,
    marginBottom: 6,
  },
  groupAvatar: {
    width: spacing.avatarSize,
    height: spacing.avatarSize,
    borderRadius: spacing.avatarBorderRadius,
    backgroundColor: withAlpha(colors.gold, 0.1),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  groupMeta: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 1,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: spacing.listBottomPadding,
  },
});
