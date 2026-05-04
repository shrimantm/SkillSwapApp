import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, Dimensions, Image, TouchableOpacity, StatusBar, Animated, PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants';
import { SkillChip } from '../../components';
import { USERS } from '../../data/dummyData';

const { width } = Dimensions.get('window');
const CARD_W = width - 40;

const MatchScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
    onPanResponderRelease: (_, gesture) => {
      if (Math.abs(gesture.dx) > 120) {
        Animated.timing(pan, { toValue: { x: gesture.dx > 0 ? width : -width, y: gesture.dy }, duration: 200, useNativeDriver: false }).start(() => {
          pan.setValue({ x: 0, y: 0 });
          setCurrentIndex((prev) => Math.min(prev + 1, USERS.length - 1));
        });
      } else {
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      }
    },
  });

  const rotate = pan.x.interpolate({ inputRange: [-width / 2, 0, width / 2], outputRange: ['-8deg', '0deg', '8deg'] });
  const likeOpacity = pan.x.interpolate({ inputRange: [0, width / 4], outputRange: [0, 1], extrapolate: 'clamp' });
  const nopeOpacity = pan.x.interpolate({ inputRange: [-width / 4, 0], outputRange: [1, 0], extrapolate: 'clamp' });

  const currentUser = USERS[currentIndex];

  if (!currentUser) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="checkmark-circle" size={64} color={COLORS.success} />
        <Text style={[styles.name, { marginTop: SPACING.lg }]}>All caught up!</Text>
        <Text style={styles.bio}>Check back later for new matches</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Find Matches</Text>
        <Text style={styles.subtitle}>Swipe right to connect</Text>
      </View>

      <View style={styles.cardContainer}>
        {/* Next card */}
        {USERS[currentIndex + 1] && (
          <View style={[styles.card, styles.nextCard, SHADOWS.medium]}>
            <Image source={{ uri: USERS[currentIndex + 1].avatar }} style={styles.avatar} />
          </View>
        )}

        {/* Current card */}
        <Animated.View
          {...panResponder.panHandlers}
          style={[styles.card, SHADOWS.large, { transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }] }]}
        >
          {/* Like / Nope labels */}
          <Animated.View style={[styles.stamp, styles.likeStamp, { opacity: likeOpacity }]}>
            <Text style={styles.stampText}>SWAP ✨</Text>
          </Animated.View>
          <Animated.View style={[styles.stamp, styles.nopeStamp, { opacity: nopeOpacity }]}>
            <Text style={[styles.stampText, { color: COLORS.error }]}>SKIP</Text>
          </Animated.View>

          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
          <View style={styles.cardBody}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{currentUser.name}</Text>
              {currentUser.online && <View style={styles.onlineDot} />}
            </View>
            <View style={styles.metaRow}>
              <Ionicons name="location-outline" size={14} color={COLORS.textMuted} />
              <Text style={styles.meta}>{currentUser.city}</Text>
              <View style={styles.dot} />
              <Ionicons name="star" size={14} color="#F59E0B" />
              <Text style={styles.meta}>{currentUser.rating}</Text>
            </View>
            <Text style={styles.bio} numberOfLines={2}>{currentUser.bio}</Text>

            <View style={styles.skillSection}>
              <Text style={styles.skillTitle}>Offers</Text>
              <View style={styles.chips}>{currentUser.skillsOffered.map((s, i) => <SkillChip key={i} label={s} variant="offered" size="small" />)}</View>
            </View>
            <View style={styles.skillSection}>
              <Text style={styles.skillTitle}>Wants</Text>
              <View style={styles.chips}>{currentUser.skillsWanted.map((s, i) => <SkillChip key={i} label={s} variant="wanted" size="small" />)}</View>
            </View>

            <View style={styles.compatRow}>
              <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]} style={styles.compatBadge} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                <Text style={styles.compatText}>{currentUser.compatibility}% Match</Text>
              </LinearGradient>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => { pan.setValue({ x: 0, y: 0 }); setCurrentIndex(prev => Math.min(prev + 1, USERS.length - 1)); }}>
          <Ionicons name="close" size={28} color={COLORS.error} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.actionBtnPrimary]}>
          <Ionicons name="swap-horizontal" size={32} color={COLORS.textWhite} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="chatbubble-outline" size={24} color={COLORS.accent} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 60, paddingHorizontal: SPACING.lg, marginBottom: SPACING.sm },
  title: { ...FONTS.h1, color: COLORS.textPrimary },
  subtitle: { ...FONTS.body, color: COLORS.textSecondary, marginTop: 4 },
  cardContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { width: CARD_W, backgroundColor: COLORS.surface, borderRadius: RADIUS.xxl, overflow: 'hidden', position: 'absolute' },
  nextCard: { top: 10, transform: [{ scale: 0.95 }] },
  avatar: { width: '100%', height: 200, backgroundColor: COLORS.skeleton },
  cardBody: { padding: SPACING.xl },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  name: { ...FONTS.h2, color: COLORS.textPrimary },
  onlineDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.success, marginLeft: SPACING.sm },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: SPACING.sm },
  meta: { ...FONTS.bodySmall, color: COLORS.textMuted, marginLeft: 4 },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: COLORS.textMuted, marginHorizontal: 8 },
  bio: { ...FONTS.body, color: COLORS.textSecondary, marginBottom: SPACING.base },
  skillSection: { marginBottom: SPACING.sm },
  skillTitle: { ...FONTS.caption, fontWeight: '600', color: COLORS.textMuted, marginBottom: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  compatRow: { alignItems: 'center', marginTop: SPACING.sm },
  compatBadge: { paddingHorizontal: SPACING.xl, paddingVertical: SPACING.sm, borderRadius: RADIUS.full },
  compatText: { ...FONTS.button, color: COLORS.textWhite },
  stamp: { position: 'absolute', top: 20, zIndex: 10, paddingHorizontal: SPACING.xl, paddingVertical: SPACING.sm, borderRadius: RADIUS.md, borderWidth: 3 },
  likeStamp: { right: 20, borderColor: COLORS.success, backgroundColor: COLORS.successLight },
  nopeStamp: { left: 20, borderColor: COLORS.error, backgroundColor: COLORS.errorLight },
  stampText: { ...FONTS.h3, color: COLORS.success, fontWeight: '800' },
  actions: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingBottom: 30, gap: SPACING.lg },
  actionBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', ...SHADOWS.medium },
  actionBtnPrimary: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.gradientStart },
});

export default MatchScreen;
