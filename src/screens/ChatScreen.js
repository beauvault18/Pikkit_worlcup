// Real-time group chat using Firebase Realtime Database
// Inverted FlatList + ChatInput

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { ref, push, onValue, query as rtdbQuery, orderByChild, limitToLast } from 'firebase/database';
import { rtdb } from '../utils/firebase';
import { useAuth } from '../context/AuthContext';
import ChatBubble from '../components/ChatBubble';
import ChatInput from '../components/ChatInput';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function ChatScreen({ route, navigation }) {
  const { groupId, groupName } = route.params;
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const flatListRef = useRef(null);

  useEffect(() => {
    const messagesRef = ref(rtdb, `chats/${groupId}/messages`);
    const q = rtdbQuery(messagesRef, orderByChild('timestamp'), limitToLast(100));

    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const msgs = Object.entries(data)
          .map(([key, val]) => ({ id: key, ...val }))
          .sort((a, b) => b.timestamp - a.timestamp); // newest first for inverted list
        setMessages(msgs);
      }
    });

    return () => unsubscribe();
  }, [groupId]);

  const handleSend = (text) => {
    if (!user?.uid) return;
    const messagesRef = ref(rtdb, `chats/${groupId}/messages`);
    push(messagesRef, {
      text,
      senderId: user.uid,
      senderName: user.profile?.displayName || user.email,
      timestamp: Date.now(),
    });
  };

  const renderItem = ({ item }) => (
    <ChatBubble
      message={item}
      isOwn={item.senderId === user?.uid}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {groupName || 'Chat'}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={styles.chatArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          inverted
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyChat}>
              <Text style={styles.emptyChatText}>No messages yet</Text>
              <Text style={styles.emptyChatSubtext}>Start the conversation!</Text>
            </View>
          }
        />
        <ChatInput onSend={handleSend} />
      </KeyboardAvoidingView>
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
    flex: 1,
    textAlign: 'center',
  },
  chatArea: {
    flex: 1,
  },
  messagesList: {
    paddingVertical: 12,
  },
  emptyChat: {
    alignItems: 'center',
    paddingVertical: 40,
    transform: [{ scaleY: -1 }], // flip back since list is inverted
  },
  emptyChatText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptyChatSubtext: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  headerSpacer: {
    width: 24,
  },
});
