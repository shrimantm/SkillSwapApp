import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants';

const SkillChip = ({ label, variant = 'default', size = 'medium', style }) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'offered':
        return { bg: '#EEF2FF', text: '#4F46E5', border: '#C7D2FE' };
      case 'wanted':
        return { bg: COLORS.accentMuted, text: COLORS.accentDark, border: '#A5F3FC' };
      case 'trending':
        return { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' };
      case 'active':
        return { bg: COLORS.gradientStart, text: COLORS.textWhite, border: COLORS.gradientStart };
      default:
        return { bg: COLORS.borderLight, text: COLORS.textSecondary, border: COLORS.border };
    }
  };

  const colors = getVariantStyle();

  return (
    <View
      style={[
        styles.chip,
        size === 'small' && styles.chipSmall,
        { backgroundColor: colors.bg, borderColor: colors.border },
        style,
      ]}
    >
      <Text
        style={[
          styles.chipText,
          size === 'small' && styles.chipTextSmall,
          { color: colors.text },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  chipSmall: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  chipText: {
    ...FONTS.bodySmall,
    fontWeight: '500',
  },
  chipTextSmall: {
    ...FONTS.caption,
    fontWeight: '500',
  },
});

export default SkillChip;
