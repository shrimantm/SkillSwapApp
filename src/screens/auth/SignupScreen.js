import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants';
import { useApp } from '../../context/AppContext';
import { GradientButton } from '../../components';

const SignupScreen = ({ navigation }) => {
  const { signup } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [skillOffered, setSkillOffered] = useState('');
  const [skillWanted, setSkillWanted] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSignup = () => {
    setLoading(true);
    setTimeout(() => {
      signup({ name, email, skillsOffered: [skillOffered], skillsWanted: [skillWanted] });
      setLoading(false);
    }, 1000);
  };

  const Field = ({ label, icon, val, setter, placeholder, secure, kbType }) => (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrap, focusedField === label && styles.inputFocus]}>
        <Ionicons name={icon} size={20} color={focusedField === label ? COLORS.gradientStart : COLORS.textMuted} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textMuted}
          value={val}
          onChangeText={setter}
          onFocus={() => setFocusedField(label)}
          onBlur={() => setFocusedField(null)}
          secureTextEntry={secure && !showPassword}
          keyboardType={kbType || 'default'}
          autoCapitalize={kbType === 'email-address' ? 'none' : 'sentences'}
        />
        {secure && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient colors={[COLORS.primaryDark, COLORS.primary, '#2D2B6B']} style={styles.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textWhite} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Account</Text>
        <Text style={styles.headerSub}>Join India's largest skill exchange community</Text>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.formArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={[styles.card, SHADOWS.large]}>
            <Field label="Full Name" icon="person-outline" val={name} setter={setName} placeholder="e.g. Aarav Patil" />
            <Field label="Email" icon="mail-outline" val={email} setter={setEmail} placeholder="you@college.edu" kbType="email-address" />
            <Field label="Password" icon="lock-closed-outline" val={password} setter={setPassword} placeholder="Min 8 characters" secure />
            <View style={styles.divider}>
              <Ionicons name="swap-horizontal" size={18} color={COLORS.gradientStart} />
              <Text style={styles.dividerText}>Your Skill Exchange</Text>
            </View>
            <Field label="Skill You Offer" icon="arrow-up-circle-outline" val={skillOffered} setter={setSkillOffered} placeholder="e.g. React Native" />
            <Field label="Skill You Want" icon="arrow-down-circle-outline" val={skillWanted} setter={setSkillWanted} placeholder="e.g. UI/UX Design" />
            <GradientButton title="Create Account" onPress={handleSignup} loading={loading} style={{ marginTop: SPACING.lg }} />
          </View>
          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 60, paddingBottom: 40, paddingHorizontal: SPACING.xl },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.lg },
  headerTitle: { ...FONTS.h1, color: COLORS.textWhite, marginBottom: 4 },
  headerSub: { ...FONTS.body, color: 'rgba(255,255,255,0.7)' },
  formArea: { flex: 1, marginTop: -20 },
  scroll: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.xxl },
  card: { backgroundColor: COLORS.surface, borderRadius: RADIUS.xxl, padding: SPACING.xl },
  fieldWrap: { marginBottom: SPACING.base },
  label: { ...FONTS.bodySmall, fontWeight: '600', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.background, borderRadius: RADIUS.md, paddingHorizontal: SPACING.base, height: 52, borderWidth: 1.5, borderColor: COLORS.borderLight },
  inputFocus: { borderColor: COLORS.gradientStart, backgroundColor: '#FAFAFF' },
  input: { flex: 1, ...FONTS.body, color: COLORS.textPrimary, marginLeft: SPACING.sm, height: '100%' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: SPACING.base, paddingTop: SPACING.base, borderTopWidth: 1, borderTopColor: COLORS.divider },
  dividerText: { ...FONTS.h4, color: COLORS.textPrimary, marginLeft: SPACING.sm },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.xl },
  loginText: { ...FONTS.body, color: COLORS.textSecondary },
  loginLink: { ...FONTS.body, color: COLORS.gradientStart, fontWeight: '700' },
});

export default SignupScreen;
