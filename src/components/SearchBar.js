import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING, SHADOWS } from '../constants';

const SearchBar = ({ placeholder = 'Search skills, people...', value, onChangeText, onPress, style }) => {
  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={style}>
        <View style={[styles.container, SHADOWS.small]}>
          <Ionicons name="search" size={20} color={COLORS.textMuted} style={styles.icon} />
          <View style={styles.placeholderContainer}>
            <TextInput
              style={styles.input}
              placeholder={placeholder}
              placeholderTextColor={COLORS.textMuted}
              editable={false}
            />
          </View>
          <View style={styles.filterButton}>
            <Ionicons name="options-outline" size={18} color={COLORS.gradientStart} />
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.container, SHADOWS.small, style]}>
      <Ionicons name="search" size={20} color={COLORS.textMuted} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
      />
      <View style={styles.filterButton}>
        <Ionicons name="options-outline" size={18} color={COLORS.gradientStart} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.base,
    height: 52,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  icon: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    ...FONTS.body,
    color: COLORS.textPrimary,
    height: '100%',
  },
  placeholderContainer: {
    flex: 1,
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
});

export default SearchBar;
