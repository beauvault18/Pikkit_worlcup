// Social context — friends, groups, real-time Firestore listeners

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import {
  searchUsers,
  addFriend,
  removeFriend,
  createGroup,
  getGroup,
  joinGroupByCode,
  getUserProfile,
  getUserPicks,
} from '../utils/firestore';

const SocialContext = createContext();

export const useSocial = () => {
  const context = useContext(SocialContext);
  if (!context) {
    throw new Error('useSocial must be used within a SocialProvider');
  }
  return context;
};

export const SocialProvider = ({ children }) => {
  const { user } = useAuth();
  const [friends, setFriends] = useState([]);
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load friends and groups when user changes
  useEffect(() => {
    if (user?.profile) {
      loadFriends();
      loadGroups();
    } else {
      setFriends([]);
      setGroups([]);
    }
  }, [user?.uid]);

  const loadFriends = async () => {
    if (!user?.profile?.friends?.length) {
      setFriends([]);
      return;
    }
    try {
      const friendProfiles = await Promise.all(
        user.profile.friends.map(uid => getUserProfile(uid))
      );
      setFriends(friendProfiles.filter(Boolean));
    } catch (e) {
      console.warn('Failed to load friends:', e);
    }
  };

  const loadGroups = async () => {
    if (!user?.profile?.groups?.length) {
      setGroups([]);
      return;
    }
    try {
      const groupData = await Promise.all(
        user.profile.groups.map(gid => getGroup(gid))
      );
      setGroups(groupData.filter(Boolean));
    } catch (e) {
      console.warn('Failed to load groups:', e);
    }
  };

  const handleSearchUsers = async (query) => {
    if (!query.trim()) return [];
    return searchUsers(query);
  };

  const handleAddFriend = async (friendUid) => {
    if (!user?.uid) return;
    await addFriend(user.uid, friendUid);
    await loadFriends();
  };

  const handleRemoveFriend = async (friendUid) => {
    if (!user?.uid) return;
    await removeFriend(user.uid, friendUid);
    await loadFriends();
  };

  const handleCreateGroup = async (name) => {
    if (!user?.uid) return null;
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const groupId = await createGroup({
      name,
      inviteCode,
      createdBy: user.uid,
    });
    await loadGroups();
    return { id: groupId, inviteCode };
  };

  const handleJoinGroup = async (inviteCode) => {
    if (!user?.uid) return null;
    const group = await joinGroupByCode(inviteCode, user.uid);
    if (group) await loadGroups();
    return group;
  };

  const getFriendPicks = async (friendUid) => {
    return getUserPicks(friendUid);
  };

  const value = {
    friends,
    groups,
    isLoading,
    searchUsers: handleSearchUsers,
    addFriend: handleAddFriend,
    removeFriend: handleRemoveFriend,
    createGroup: handleCreateGroup,
    joinGroup: handleJoinGroup,
    getFriendPicks,
    refreshFriends: loadFriends,
    refreshGroups: loadGroups,
  };

  return (
    <SocialContext.Provider value={value}>
      {children}
    </SocialContext.Provider>
  );
};
