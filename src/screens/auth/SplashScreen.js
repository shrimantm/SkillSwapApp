import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../../constants';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const taglineTranslate = useRef(new Animated.Value(20)).current;
  const dotScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // Logo fades in and scales up
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // Decorative dot
      Animated.spring(dotScale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
      // Tagline slides up
      Animated.parallel([
        Animated.timing(taglineOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(taglineTranslate, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Navigate after splash
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={[COLORS.primaryDark, COLORS.primary, '#2D2B6B']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Background decoration */}
      <View style={styles.bgDecor1} />
      <View style={styles.bgDecor2} />

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        <View style={styles.logoIcon}>
          <Ionicons name="swap-horizontal" size={40} color={COLORS.textWhite} />
        </View>
        <Text style={styles.logoText}>SkillSwap</Text>
        <Animated.View
          style={[
            styles.accentDot,
            { transform: [{ scale: dotScale }] },
          ]}
        />
      </Animated.View>

      {/* Tagline */}
      <Animated.View
        style={[
          styles.taglineContainer,
          {
            opacity: taglineOpacity,
            transform: [{ translateY: taglineTranslate }],
          },
        ]}
      >
        <Text style={styles.tagline}>Exchange Skills. Grow Together.</Text>
        <View style={styles.taglineLine} />
        <Text style={styles.subtagline}>India's Student Skill Exchange Platform</Text>
      </Animated.View>

      {/* Bottom */}
      <View style={styles.bottom}>
        <Text style={styles.madeIn}>Made with ❤️ in India</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bgDecor1: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width * 0.75,
    backgroundColor: 'rgba(79, 70, 229, 0.08)',
    top: -width * 0.5,
    right: -width * 0.5,
  },
  bgDecor2: {
    position: 'absolute',
    width: width,
    height: width,
    borderRadius: width * 0.5,
    backgroundColor: 'rgba(6, 182, 212, 0.06)',
    bottom: -width * 0.3,
    left: -width * 0.3,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  logoText: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.textWhite,
    letterSpacing: -1,
  },
  accentDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
    marginTop: SPACING.sm,
  },
  taglineContainer: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },
  tagline: {
    ...FONTS.bodyLarge,
    color: 'rgba(255, 255, 255, 0.85)',
    letterSpacing: 0.5,
  },
  taglineLine: {
    width: 40,
    height: 2,
    backgroundColor: COLORS.accent,
    marginVertical: SPACING.md,
    borderRadius: 1,
  },
  subtagline: {
    ...FONTS.bodySmall,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  bottom: {
    position: 'absolute',
    bottom: 50,
  },
  madeIn: {
    ...FONTS.caption,
    color: 'rgba(255, 255, 255, 0.4)',
  },
});

export default SplashScreen;
