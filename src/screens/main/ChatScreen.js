import React from 'react';
import {
  View, Text, StyleSheet, FlatList, Image, TouchableOpacity, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants';
import { CHATS } from '../../data/dummyData';

const ChatScreen = () => {
  const renderChat = ({ item }) => (
    <TouchableOpacity style={[styles.chatItem, SHADOWS.small]} activeOpacity={0.7}>
      <View style={styles.avatarWrap}>
        <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
        {item.user.online && <View style={styles.onlineDot} />}
      </View>
      <View style={styles.chatContent}>
        <View style={styles.chatTop}>
          <Text style={styles.chatName}>{item.user.name}</Text>
          <Text style={styles.chatTime}>{item.timestamp}</Text>
        </View>
        <View style={styles.chatBottom}>
          <Text style={styles.chatMsg} numberOfLines={1}>{item.lastMessage}</Text>
          {item.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <TouchableOpacity style={styles.composeBtn}>
          <Ionicons name="create-outline" size={22} color={COLORS.gradientStart} />
        </TouchableOpacity>
      </View>

      {/* Online now */}
      <FlatList
        horizontal
        data={CHATS.filter(c => c.user.online)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: SPACING.base }}
        keyExtractor={(item) => item.id + '-online'}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.onlineItem} activeOpacity={0.7}>
            <View style={styles.onlineAvatarWrap}>
              <Image source={{ uri: item.user.avatar }} style={styles.onlineAvatar} />
              <View style={styles.onlineIndicator} />
            </View>
            <Text style={styles.onlineName} numberOfLines={1}>{item.user.name.split(' ')[0]}</Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        data={CHATS}
        keyExtractor={(item) => item.id}
        renderItem={renderChat}
        contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 60, paddingHorizontal: SPACING.lg, paddingBottom: SPACING.base, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { ...FONTS.h1, color: COLORS.textPrimary },
  composeBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center' },
  onlineItem: { alignItems: 'center', marginRight: SPACING.lg, width: 60 },
  onlineAvatarWrap: { position: 'relative', marginBottom: 6 },
  onlineAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: COLORS.skeleton },
  onlineIndicator: { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: COLORS.success, borderWidth: 2.5, borderColor: COLORS.background },
  onlineName: { ...FONTS.caption, color: COLORS.textSecondary, fontWeight: '500' },
  chatItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: SPACING.base, marginBottom: SPACING.sm },
  avatarWrap: { position: 'relative' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: COLORS.skeleton },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.success, borderWidth: 2, borderColor: COLORS.surface },
  chatContent: { flex: 1, marginLeft: SPACING.md },
  chatTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  chatName: { ...FONTS.body, fontWeight: '600', color: COLORS.textPrimary },
  chatTime: { ...FONTS.caption, color: COLORS.textMuted },
  chatBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chatMsg: { ...FONTS.bodySmall, color: COLORS.textSecondary, flex: 1, marginRight: SPACING.sm },
  unreadBadge: { backgroundColor: COLORS.gradientStart, width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },
  unreadText: { color: COLORS.textWhite, fontSize: 11, fontWeight: '700' },
});

export default ChatScreen;
