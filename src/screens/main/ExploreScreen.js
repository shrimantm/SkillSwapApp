import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants';
import { SearchBar, SkillChip } from '../../components';
import { SKILL_CATEGORIES } from '../../data/dummyData';

const FILTERS = ['All', 'Development', 'Design', 'DSA & CP', 'Data & AI', 'Career Prep'];

const ExploreScreen = () => {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered = activeFilter === 'All' ? SKILL_CATEGORIES : SKILL_CATEGORIES.filter(c => c.title === activeFilter);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Explore Skills</Text>
        <Text style={styles.subtitle}>Discover what students across India are learning</Text>
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search skills..." style={{ marginTop: SPACING.base }} />
      </View>

      {/* Filter Chips */}
      <FlatList
        horizontal
        data={FILTERS}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: SPACING.base }}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setActiveFilter(item)}
            style={[styles.filterChip, activeFilter === item && styles.filterChipActive]}
            activeOpacity={0.7}
          >
            <Text style={[styles.filterText, activeFilter === item && styles.filterTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: 100 }}>
        {filtered.map((category) => (
          <View key={category.id} style={[styles.categoryCard, SHADOWS.small]}>
            <View style={styles.categoryHeader}>
              <View style={[styles.categoryIcon, { backgroundColor: category.color + '15' }]}>
                <Ionicons name={category.icon} size={22} color={category.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryCount}>{category.skills.length} skills</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
            </View>
            <View style={styles.skillsWrap}>
              {category.skills.map((skill, i) => (
                <SkillChip key={i} label={skill} size="small" />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 60, paddingHorizontal: SPACING.lg, paddingBottom: SPACING.base },
  title: { ...FONTS.h1, color: COLORS.textPrimary },
  subtitle: { ...FONTS.body, color: COLORS.textSecondary, marginTop: 4 },
  filterChip: { paddingHorizontal: SPACING.base, paddingVertical: SPACING.sm, borderRadius: RADIUS.full, backgroundColor: COLORS.surface, marginRight: SPACING.sm, borderWidth: 1, borderColor: COLORS.border },
  filterChipActive: { backgroundColor: COLORS.gradientStart, borderColor: COLORS.gradientStart },
  filterText: { ...FONTS.bodySmall, fontWeight: '600', color: COLORS.textSecondary },
  filterTextActive: { color: COLORS.textWhite },
  categoryCard: { backgroundColor: COLORS.surface, borderRadius: RADIUS.xxl, padding: SPACING.xl, marginBottom: SPACING.base },
  categoryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.base },
  categoryIcon: { width: 48, height: 48, borderRadius: RADIUS.lg, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.md },
  categoryTitle: { ...FONTS.h4, color: COLORS.textPrimary },
  categoryCount: { ...FONTS.caption, color: COLORS.textMuted, marginTop: 2 },
  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
});

export default ExploreScreen;
