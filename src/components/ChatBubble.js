// Chat message bubble
// Own messages right (primary), others left (card bg)

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, withAlpha } from '../constants/colors';

export default function ChatBubble({ message, isOwn }) {
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <View style={[styles.row, isOwn && styles.rowOwn]}>
      <View style={[styles.bubble, isOwn ? styles.bubbleOwn : styles.bubbleOther]}>
        {!isOwn && (
          <Text style={styles.sender}>{message.senderName || 'User'}</Text>
        )}
        <Text style={[styles.text, isOwn && styles.textOwn]}>
          {message.text}
        </Text>
        <Text style={[styles.time, isOwn && styles.timeOwn]}>
          {formatTime(message.timestamp)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingHorizontal: 12,
  },
  rowOwn: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '75%',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleOwn: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    backgroundColor: colors.cardBackground,
    borderBottomLeftRadius: 4,
  },
  sender: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.gold,
    marginBottom: 2,
  },
  text: {
    fontSize: 15,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  textOwn: {
    color: colors.buttonText,
  },
  time: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  timeOwn: {
    color: withAlpha(colors.buttonText, 0.5),
  },
});
