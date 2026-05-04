import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING, SHADOWS } from '../constants';
import SkillChip from './SkillChip';

const UserCard = ({ user, onPress, style, compact = false }) => {
  if (compact) {
    return (
      <TouchableOpacity
        style={[styles.compactCard, SHADOWS.small, style]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Image source={{ uri: user.avatar }} style={styles.compactAvatar} />
        <View style={styles.compactInfo}>
          <Text style={styles.compactName} numberOfLines={1}>{user.name}</Text>
          <Text style={styles.compactCity}>
            <Ionicons name="location-outline" size={11} color={COLORS.textMuted} />
            {' '}{user.city}
          </Text>
        </View>
        <View style={styles.compactSkill}>
          <Text style={styles.compactSkillLabel}>Teaches</Text>
          <Text style={styles.compactSkillName} numberOfLines={1}>
            {user.skillsOffered[0]}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, SHADOWS.medium, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          {user.online && <View style={styles.onlineDot} />}
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{user.name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={13} color={COLORS.textMuted} />
            <Text style={styles.city}>{user.city}</Text>
            <View style={styles.dot} />
            <Ionicons name="star" size={13} color="#F59E0B" />
            <Text style={styles.rating}>{user.rating}</Text>
          </View>
        </View>
        <View style={styles.compatBadge}>
          <Text style={styles.compatText}>{user.compatibility}%</Text>
          <Text style={styles.compatLabel}>match</Text>
        </View>
      </View>

      {/* Skills */}
      <View style={styles.skillsSection}>
        <View style={styles.skillRow}>
          <View style={styles.skillLabel}>
            <Ionicons name="arrow-up-circle" size={16} color={COLORS.gradientStart} />
            <Text style={styles.skillLabelText}>Offers</Text>
          </View>
          <View style={styles.chips}>
            {user.skillsOffered.slice(0, 2).map((skill, index) => (
              <SkillChip key={index} label={skill} variant="offered" size="small" />
            ))}
          </View>
        </View>
        <View style={styles.skillRow}>
          <View style={styles.skillLabel}>
            <Ionicons name="arrow-down-circle" size={16} color={COLORS.accent} />
            <Text style={styles.skillLabelText}>Wants</Text>
          </View>
          <View style={styles.chips}>
            {user.skillsWanted.slice(0, 2).map((skill, index) => (
              <SkillChip key={index} label={skill} variant="wanted" size="small" />
            ))}
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.swapCount}>
          <Ionicons name="swap-horizontal" size={13} color={COLORS.textMuted} />{' '}
          {user.completedSwaps} swaps
        </Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="close" size={22} color={COLORS.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtnPrimary}>
            <Ionicons name="swap-horizontal" size={22} color={COLORS.textWhite} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl,
    marginBottom: SPACING.base,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.skeleton,
  },
  onlineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.success,
    borderWidth: 2.5,
    borderColor: COLORS.surface,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  headerInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  name: {
    ...FONTS.h4,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  city: {
    ...FONTS.caption,
    color: COLORS.textMuted,
    marginLeft: 3,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.textMuted,
    marginHorizontal: 6,
  },
  rating: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginLeft: 3,
  },
  compatBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    alignItems: 'center',
  },
  compatText: {
    ...FONTS.h4,
    color: COLORS.gradientStart,
  },
  compatLabel: {
    ...FONTS.caption,
    color: COLORS.gradientStart,
    fontSize: 10,
  },
  skillsSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    paddingTop: SPACING.base,
    marginBottom: SPACING.base,
  },
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  skillLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 72,
  },
  skillLabelText: {
    ...FONTS.caption,
    color: COLORS.textMuted,
    marginLeft: 4,
    fontWeight: '500',
  },
  chips: {
    flexDirection: 'row',
    flex: 1,
    flexWrap: 'wrap',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    paddingTop: SPACING.md,
  },
  swapCount: {
    ...FONTS.caption,
    color: COLORS.textMuted,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnPrimary: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.gradientStart,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Compact styles
  compactCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  compactAvatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.skeleton,
  },
  compactInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  compactName: {
    ...FONTS.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  compactCity: {
    ...FONTS.caption,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  compactSkill: {
    alignItems: 'flex-end',
  },
  compactSkillLabel: {
    ...FONTS.caption,
    color: COLORS.textMuted,
    fontSize: 10,
  },
  compactSkillName: {
    ...FONTS.bodySmall,
    color: COLORS.gradientStart,
    fontWeight: '600',
  },
});

export default UserCard;
