import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../constants';

const GradientButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  icon,
  style,
  textStyle,
  small = false,
}) => {
  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        style={[
          styles.secondaryButton,
          small && styles.smallButton,
          disabled && styles.disabled,
          style,
        ]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}
      >
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <Text style={[styles.secondaryText, small && styles.smallText, textStyle]}>
          {title}
        </Text>
      </TouchableOpacity>
    );
  }

  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        style={[styles.ghostButton, small && styles.smallButton, style]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.6}
      >
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <Text style={[styles.ghostText, small && styles.smallText, textStyle]}>
          {title}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[disabled && styles.disabled]}
    >
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.gradientButton,
          small && styles.smallButton,
          SHADOWS.glow,
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.textWhite} size="small" />
        ) : (
          <View style={styles.content}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text style={[styles.primaryText, small && styles.smallText, textStyle]}>
              {title}
            </Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gradientButton: {
    height: 56,
    borderRadius: RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  smallButton: {
    height: 44,
    paddingHorizontal: 16,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: 8,
  },
  primaryText: {
    ...FONTS.button,
    color: COLORS.textWhite,
  },
  secondaryButton: {
    height: 56,
    borderRadius: RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    backgroundColor: 'transparent',
    flexDirection: 'row',
  },
  secondaryText: {
    ...FONTS.button,
    color: COLORS.accent,
  },
  ghostButton: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    flexDirection: 'row',
  },
  ghostText: {
    ...FONTS.button,
    color: COLORS.gradientStart,
  },
  smallText: {
    ...FONTS.buttonSmall,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default GradientButton;
