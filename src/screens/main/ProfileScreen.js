import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants';
import { useApp } from '../../context/AppContext';
import { SkillChip } from '../../components';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useApp();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Profile Header */}
        <LinearGradient colors={[COLORS.primaryDark, COLORS.primary, '#2D2B6B']} style={styles.header}>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.navigate('Settings')}>
              <Ionicons name="settings-outline" size={22} color={COLORS.textWhite} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.navigate('Notifications')}>
              <Ionicons name="notifications-outline" size={22} color={COLORS.textWhite} />
            </TouchableOpacity>
          </View>
          <View style={styles.profileInfo}>
            <Image source={{ uri: user?.avatar }} style={styles.avatar} />
            <Text style={styles.name}>{user?.name}</Text>
            <View style={styles.locRow}>
              <Ionicons name="location-outline" size={14} color="rgba(255,255,255,0.7)" />
              <Text style={styles.location}>{user?.city} • {user?.college}</Text>
            </View>
          </View>
          {/* Stats */}
          <View style={styles.statsRow}>
            {[
              { label: 'Rating', value: user?.rating, icon: 'star' },
              { label: 'Swaps', value: user?.completedSwaps, icon: 'swap-horizontal' },
              { label: 'Since', value: user?.joinedDate, icon: 'calendar' },
            ].map((s, i) => (
              <View key={i} style={styles.stat}>
                <Text style={styles.statVal}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Bio */}
          <View style={[styles.card, SHADOWS.small]}>
            <Text style={styles.cardTitle}>About</Text>
            <Text style={styles.bioText}>{user?.bio}</Text>
          </View>

          {/* Badges */}
          <View style={[styles.card, SHADOWS.small]}>
            <Text style={styles.cardTitle}>Badges</Text>
            <View style={styles.badgesRow}>
              {user?.badges?.map((b, i) => (
                <View key={i} style={styles.badge}>
                  <Ionicons name={i === 0 ? 'rocket' : i === 1 ? 'trophy' : 'school'} size={18} color={COLORS.gradientStart} />
                  <Text style={styles.badgeText}>{b}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Skills Offered */}
          <View style={[styles.card, SHADOWS.small]}>
            <Text style={styles.cardTitle}>Skills I Teach</Text>
            <View style={styles.chipsRow}>
              {user?.skillsOffered?.map((s, i) => <SkillChip key={i} label={s} variant="offered" />)}
            </View>
          </View>

          {/* Skills Learning */}
          <View style={[styles.card, SHADOWS.small]}>
            <Text style={styles.cardTitle}>Skills I'm Learning</Text>
            <View style={styles.chipsRow}>
              {user?.skillsWanted?.map((s, i) => <SkillChip key={i} label={s} variant="wanted" />)}
            </View>
          </View>

          {/* Actions */}
          <TouchableOpacity style={styles.editBtn} activeOpacity={0.7}>
            <Ionicons name="create-outline" size={20} color={COLORS.gradientStart} />
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.7}>
            <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 56, paddingBottom: SPACING.xl, paddingHorizontal: SPACING.lg, alignItems: 'center' },
  headerActions: { flexDirection: 'row', justifyContent: 'flex-end', width: '100%', gap: SPACING.sm, marginBottom: SPACING.base },
  headerBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.12)', justifyContent: 'center', alignItems: 'center' },
  profileInfo: { alignItems: 'center' },
  avatar: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)', backgroundColor: COLORS.skeleton, marginBottom: SPACING.md },
  name: { ...FONTS.h2, color: COLORS.textWhite },
  locRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  location: { ...FONTS.bodySmall, color: 'rgba(255,255,255,0.7)', marginLeft: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: SPACING.xl, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: RADIUS.xl, paddingVertical: SPACING.base },
  stat: { alignItems: 'center' },
  statVal: { ...FONTS.h3, color: COLORS.textWhite },
  statLabel: { ...FONTS.caption, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  body: { padding: SPACING.lg, marginTop: -10 },
  card: { backgroundColor: COLORS.surface, borderRadius: RADIUS.xxl, padding: SPACING.xl, marginBottom: SPACING.base },
  cardTitle: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: SPACING.md },
  bioText: { ...FONTS.body, color: COLORS.textSecondary, lineHeight: 22 },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EEF2FF', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.full },
  badgeText: { ...FONTS.bodySmall, color: COLORS.gradientStart, fontWeight: '600', marginLeft: 6 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  editBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 52, borderRadius: RADIUS.lg, borderWidth: 1.5, borderColor: COLORS.gradientStart, marginBottom: SPACING.md },
  editText: { ...FONTS.button, color: COLORS.gradientStart, marginLeft: SPACING.sm },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 52, borderRadius: RADIUS.lg, backgroundColor: COLORS.errorLight },
  logoutText: { ...FONTS.button, color: COLORS.error, marginLeft: SPACING.sm },
});

export default ProfileScreen;
