import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants';
import { useApp } from '../../context/AppContext';

const SETTINGS_SECTIONS = [
  {
    title: 'ACCOUNT',
    items: [
      { icon: 'person-outline', label: 'Edit Profile', type: 'nav' },
      { icon: 'shield-checkmark-outline', label: 'Privacy', type: 'nav' },
      { icon: 'key-outline', label: 'Change Password', type: 'nav' },
    ],
  },
  {
    title: 'PREFERENCES',
    items: [
      { icon: 'notifications-outline', label: 'Push Notifications', type: 'toggle', key: 'pushNotif' },
      { icon: 'mail-outline', label: 'Email Notifications', type: 'toggle', key: 'emailNotif' },
      { icon: 'location-outline', label: 'Show Location', type: 'toggle', key: 'showLocation' },
      { icon: 'eye-outline', label: 'Profile Visibility', type: 'nav' },
    ],
  },
  {
    title: 'SUPPORT',
    items: [
      { icon: 'help-circle-outline', label: 'Help Center', type: 'nav' },
      { icon: 'chatbubble-outline', label: 'Contact Us', type: 'nav' },
      { icon: 'star-outline', label: 'Rate SkillSwap', type: 'nav' },
      { icon: 'document-text-outline', label: 'Terms of Service', type: 'nav' },
      { icon: 'lock-closed-outline', label: 'Privacy Policy', type: 'nav' },
    ],
  },
];

const SettingsScreen = ({ navigation }) => {
  const { logout } = useApp();
  const [toggles, setToggles] = useState({ pushNotif: true, emailNotif: true, showLocation: false });

  const toggleSwitch = (key) => setToggles(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: 100 }}>
        {SETTINGS_SECTIONS.map((section, si) => (
          <View key={si} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={[styles.sectionCard, SHADOWS.small]}>
              {section.items.map((item, ii) => (
                <TouchableOpacity key={ii} style={[styles.row, ii < section.items.length - 1 && styles.rowBorder]} activeOpacity={0.7}>
                  <View style={[styles.rowIcon, { backgroundColor: COLORS.gradientStart + '12' }]}>
                    <Ionicons name={item.icon} size={20} color={COLORS.gradientStart} />
                  </View>
                  <Text style={styles.rowLabel}>{item.label}</Text>
                  {item.type === 'toggle' ? (
                    <Switch
                      value={toggles[item.key]}
                      onValueChange={() => toggleSwitch(item.key)}
                      trackColor={{ false: COLORS.border, true: COLORS.gradientStart + '40' }}
                      thumbColor={toggles[item.key] ? COLORS.gradientStart : '#f4f3f4'}
                    />
                  ) : (
                    <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SkillSwap v1.0.0</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 60, paddingHorizontal: SPACING.lg, paddingBottom: SPACING.base, flexDirection: 'row', alignItems: 'center' },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', ...SHADOWS.small },
  headerTitle: { ...FONTS.h2, color: COLORS.textPrimary, flex: 1, textAlign: 'center' },
  section: { marginBottom: SPACING.xl },
  sectionTitle: { ...FONTS.labelCaps, color: COLORS.textMuted, marginBottom: SPACING.sm, marginLeft: SPACING.xs },
  sectionCard: { backgroundColor: COLORS.surface, borderRadius: RADIUS.xxl, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', padding: SPACING.base },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  rowIcon: { width: 36, height: 36, borderRadius: RADIUS.md, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.md },
  rowLabel: { ...FONTS.body, color: COLORS.textPrimary, flex: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 52, borderRadius: RADIUS.lg, backgroundColor: COLORS.errorLight, marginTop: SPACING.sm },
  logoutText: { ...FONTS.button, color: COLORS.error, marginLeft: SPACING.sm },
  version: { ...FONTS.caption, color: COLORS.textMuted, textAlign: 'center', marginTop: SPACING.xl },
});

export default SettingsScreen;
