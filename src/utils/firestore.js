// Firestore CRUD helpers
// Users, friends, groups, picks, brackets
// Falls back to mock data when Firebase is not connected

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  arrayUnion,
  arrayRemove,
  orderBy,
  limit,
  onSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';
import {
  MOCK_USER_MAP,
  MOCK_GROUP_MAP,
  MOCK_GROUP,
  MOCK_USERS,
  MOCK_ME,
  MOCK_BRACKETS,
  MOCK_BOT_PICKS,
} from '../data/mock_data';

// DEV: Use mock data when Firebase is not configured
const USE_MOCK = true;

// ── Users ──────────────────────────────────────────

export const getUserProfile = async (uid) => {
  if (USE_MOCK) {
    return MOCK_USER_MAP[uid] || null;
  }
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
};

export const updateUserProfile = async (uid, data) => {
  if (USE_MOCK) return;
  await updateDoc(doc(db, 'users', uid), data);
};

export const searchUsers = async (queryText) => {
  if (USE_MOCK) {
    const q = queryText.toLowerCase();
    return MOCK_USERS.filter(u =>
      u.displayName.toLowerCase().includes(q)
    ).slice(0, 10);
  }
  const q = query(
    collection(db, 'users'),
    where('displayName', '>=', queryText),
    where('displayName', '<=', queryText + '\uf8ff'),
    limit(10)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
};

// ── Friends ────────────────────────────────────────

export const addFriend = async (uid, friendUid) => {
  if (USE_MOCK) return;
  await updateDoc(doc(db, 'users', uid), {
    friends: arrayUnion(friendUid),
  });
  await updateDoc(doc(db, 'users', friendUid), {
    friends: arrayUnion(uid),
  });
};

export const removeFriend = async (uid, friendUid) => {
  if (USE_MOCK) return;
  await updateDoc(doc(db, 'users', uid), {
    friends: arrayRemove(friendUid),
  });
  await updateDoc(doc(db, 'users', friendUid), {
    friends: arrayRemove(uid),
  });
};

// ── Groups ─────────────────────────────────────────

export const createGroup = async (groupData) => {
  if (USE_MOCK) return MOCK_GROUP.id;
  const ref = await addDoc(collection(db, 'groups'), {
    ...groupData,
    createdAt: new Date().toISOString(),
    members: [groupData.createdBy],
  });
  await updateDoc(doc(db, 'users', groupData.createdBy), {
    groups: arrayUnion(ref.id),
  });
  return ref.id;
};

export const getGroup = async (groupId) => {
  if (USE_MOCK) {
    return MOCK_GROUP_MAP[groupId] || null;
  }
  const snap = await getDoc(doc(db, 'groups', groupId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const joinGroup = async (groupId, uid) => {
  if (USE_MOCK) return;
  await updateDoc(doc(db, 'groups', groupId), {
    members: arrayUnion(uid),
  });
  await updateDoc(doc(db, 'users', uid), {
    groups: arrayUnion(groupId),
  });
};

export const joinGroupByCode = async (inviteCode, uid) => {
  if (USE_MOCK) {
    if (inviteCode === MOCK_GROUP.inviteCode) {
      return MOCK_GROUP;
    }
    return null;
  }
  const q = query(
    collection(db, 'groups'),
    where('inviteCode', '==', inviteCode),
    limit(1)
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const groupDoc = snap.docs[0];
  await joinGroup(groupDoc.id, uid);
  return { id: groupDoc.id, ...groupDoc.data() };
};

// ── Picks (Firestore sync) ────────────────────────

export const syncPickToFirestore = async (uid, pick) => {
  if (USE_MOCK) return;
  await setDoc(doc(db, 'users', uid, 'picks', pick.id), pick);
};

export const getUserPicks = async (uid) => {
  if (USE_MOCK) {
    return MOCK_BOT_PICKS[uid] || [];
  }
  const q = query(
    collection(db, 'users', uid, 'picks'),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => d.data());
};

// ── Brackets ───────────────────────────────────────

export const saveBracket = async (uid, bracketData) => {
  if (USE_MOCK) {
    MOCK_BRACKETS[uid] = { uid, ...bracketData, updatedAt: new Date().toISOString() };
    return;
  }
  await setDoc(doc(db, 'brackets', uid), {
    uid,
    ...bracketData,
    updatedAt: new Date().toISOString(),
  });
};

export const getBracket = async (uid) => {
  if (USE_MOCK) {
    return MOCK_BRACKETS[uid] || null;
  }
  const snap = await getDoc(doc(db, 'brackets', uid));
  return snap.exists() ? snap.data() : null;
};

export const getGroupBrackets = async (memberUids) => {
  if (USE_MOCK) {
    return memberUids.map(uid => MOCK_BRACKETS[uid]).filter(Boolean);
  }
  const brackets = await Promise.all(
    memberUids.map(uid => getBracket(uid))
  );
  return brackets.filter(Boolean);
};

// Get all group members' brackets WITH user profiles attached
export const getGroupBracketsWithProfiles = async (memberUids) => {
  if (USE_MOCK) {
    return memberUids
      .map(uid => {
        const bracket = MOCK_BRACKETS[uid];
        const profile = MOCK_USER_MAP[uid];
        if (!bracket) return null;
        return {
          ...bracket,
          uid,
          displayName: profile?.displayName || 'Unknown',
        };
      })
      .filter(Boolean);
  }

  const [brackets, profiles] = await Promise.all([
    Promise.all(memberUids.map(uid => getBracket(uid))),
    Promise.all(memberUids.map(uid => getUserProfile(uid))),
  ]);

  const results = [];
  memberUids.forEach((uid, i) => {
    if (brackets[i]) {
      results.push({
        ...brackets[i],
        uid,
        displayName: profiles[i]?.displayName || 'Unknown',
      });
    }
  });
  return results;
};

// ── Real-time listeners ────────────────────────────

export const listenToGroupPicks = (memberUids, callback) => {
  if (USE_MOCK) {
    memberUids.forEach(uid => {
      const picks = MOCK_BOT_PICKS[uid] || [];
      callback(uid, picks);
    });
    return () => {};
  }
  const unsubscribes = memberUids.map(uid => {
    const q = query(
      collection(db, 'users', uid, 'picks'),
      where('isPublic', '==', true),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    return onSnapshot(q, (snap) => {
      const picks = snap.docs.map(d => ({ ...d.data(), ownerUid: uid }));
      callback(uid, picks);
    });
  });
  return () => unsubscribes.forEach(fn => fn());
};
