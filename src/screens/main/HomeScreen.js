import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar, FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants';
import { useApp } from '../../context/AppContext';
import { SearchBar, SectionHeader, SkillChip, UserCard } from '../../components';
import { TRENDING_SKILLS, USERS } from '../../data/dummyData';

const HomeScreen = ({ navigation }) => {
  const { user } = useApp();
  const firstName = user?.name?.split(' ')[0] || 'Student';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient colors={[COLORS.primaryDark, COLORS.primary]} style={styles.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Hello, {firstName} 👋</Text>
            <Text style={styles.greetingSub}>Ready to swap some skills today?</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Notifications')} style={styles.notifBtn}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.textWhite} />
            <View style={styles.notifBadge}><Text style={styles.notifBadgeText}>2</Text></View>
          </TouchableOpacity>
        </View>
        <SearchBar placeholder="Search skills, people..." style={{ marginTop: SPACING.base }} />
      </LinearGradient>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { label: 'Swaps', value: user?.completedSwaps || 15, icon: 'swap-horizontal', color: COLORS.gradientStart },
            { label: 'Rating', value: user?.rating || '4.8', icon: 'star', color: '#F59E0B' },
            { label: 'Matches', value: '24', icon: 'people', color: COLORS.accent },
          ].map((stat, i) => (
            <View key={i} style={[styles.statCard, SHADOWS.small]}>
              <View style={[styles.statIcon, { backgroundColor: stat.color + '15' }]}>
                <Ionicons name={stat.icon} size={18} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Trending Skills */}
        <SectionHeader title="Trending Skills" icon="trending-up" actionText="See all" style={{ paddingHorizontal: SPACING.lg }} />
        <FlatList
          horizontal
          data={TRENDING_SKILLS}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: SPACING.lg }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={[styles.trendCard, SHADOWS.small]} activeOpacity={0.7}>
              <View style={styles.trendTop}>
                <Text style={styles.trendName}>{item.name}</Text>
                <View style={styles.trendBadge}><Text style={styles.trendPercent}>{item.trend}</Text></View>
              </View>
              <Text style={styles.trendLearners}>{item.learners.toLocaleString()} learners</Text>
            </TouchableOpacity>
          )}
        />

        {/* Recommended Matches */}
        <SectionHeader title="Recommended" subtitle="Based on your skills" icon="sparkles" actionText="View all" style={{ paddingHorizontal: SPACING.lg, marginTop: SPACING.xl }} />
        <View style={{ paddingHorizontal: SPACING.lg }}>
          {USERS.slice(0, 3).map((u) => (
            <UserCard key={u.id} user={u} />
          ))}
        </View>

        {/* Nearby Learners */}
        <SectionHeader title="Nearby Learners" subtitle="From Pune" icon="location" actionText="See all" style={{ paddingHorizontal: SPACING.lg, marginTop: SPACING.sm }} />
        <View style={{ paddingHorizontal: SPACING.lg }}>
          {USERS.filter(u => u.city === 'Pune' || u.city === 'Mumbai').slice(0, 3).map((u) => (
            <UserCard key={u.id} user={u} compact />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 56, paddingBottom: SPACING.xl, paddingHorizontal: SPACING.lg },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SPACING.sm },
  greeting: { ...FONTS.h2, color: COLORS.textWhite },
  greetingSub: { ...FONTS.body, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  notifBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.12)', justifyContent: 'center', alignItems: 'center' },
  notifBadge: { position: 'absolute', top: 6, right: 6, backgroundColor: COLORS.error, width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: COLORS.primary },
  notifBadgeText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  body: { flex: 1, marginTop: -10 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: SPACING.lg, marginTop: SPACING.base, marginBottom: SPACING.xl },
  statCard: { flex: 1, backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: SPACING.base, alignItems: 'center', marginHorizontal: 4 },
  statIcon: { width: 36, height: 36, borderRadius: RADIUS.md, justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.sm },
  statValue: { ...FONTS.h3, color: COLORS.textPrimary },
  statLabel: { ...FONTS.caption, color: COLORS.textMuted, marginTop: 2 },
  trendCard: { backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: SPACING.base, marginRight: SPACING.md, width: 160 },
  trendTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.sm },
  trendName: { ...FONTS.body, fontWeight: '600', color: COLORS.textPrimary, flex: 1 },
  trendBadge: { backgroundColor: COLORS.successLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: RADIUS.full },
  trendPercent: { ...FONTS.caption, color: COLORS.success, fontWeight: '600' },
  trendLearners: { ...FONTS.caption, color: COLORS.textMuted },
});

export default HomeScreen;
