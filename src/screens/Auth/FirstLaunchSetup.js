import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground, PrimaryButton, StepDots } from '../../components/auth/AuthPrimitives';
import AppIcon from '../../components/common/AppIcon';
import DecorativeDots from '../../components/common/DecorativeDots';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import typography from '../../theme/typography';

const PILLS = [
  { label: 'Works with your business number', top: 42,  left: 20  },
  { label: 'You stay in control',             top: 120, right: 0  },
  { label: 'Sounds natural and professional', top: 208, left: 24  },
];

function FirstLaunchSetup({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <DecorativeDots />
        <View style={styles.inner}>

          {/* Concentric rings + icon + pills */}
          <View style={styles.ringsWrap}>
            {[0, 1, 2, 3, 4].map(i => (
              <View
                key={String(i)}
                style={[styles.ring, { width: 230 - i * 34, height: 230 - i * 34 }]}
              />
            ))}

            <View style={styles.centerIcon}>
              <AppIcon name="clock" size={26} color="#FFFFFF" />
            </View>

            {PILLS.map(pill => (
              <View
                key={pill.label}
                style={[
                  styles.pill,
                  { top: pill.top },
                  pill.left  !== undefined ? { left: pill.left }   : {},
                  pill.right !== undefined ? { right: pill.right } : {},
                ]}
              >
                <Text style={styles.pillText}>{pill.label}</Text>
              </View>
            ))}
          </View>

          {/* Text */}
          <View style={styles.textBlock}>
            <View></View>
            <Text style={styles.title}><Text style={styles.titlePurple}>Set Up in </Text><Text style={styles.titleUnderline}>Minutes</Text></Text>
            <Text style={styles.desc}>No hardware. No technical setup.</Text>
            <Text style={styles.desc}>
              You can <Text style={styles.descBold}>test it before going live...</Text>
            </Text>
          </View>

          <View style={styles.bottomWrap}>
            <PrimaryButton
              title="Continue"
              onPress={() => navigation.navigate(ROUTES.FIRST_LAUNCH_SIGNUP)}
            />
            <StepDots activeIndex={1} totalSteps={3} />
          </View>
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  /* ---- rings ---- */
  ringsWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
  },
  ring: {
    position: 'absolute',
    borderRadius: 140,
    borderWidth: 1,
    borderColor: '#D8CCFF',
  },
  centerIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  /* ---- pills ---- */
  pill: {
    position: 'absolute',
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
  },
  pillText: {
    fontFamily: typography.fontFamilies.semibold,
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  /* ---- text block ---- */
  textBlock: {
    marginTop: 8,
    alignItems: 'center',
  },
  title: {
    fontSize: 38,
    lineHeight: 46,
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  titlePurple: {
    color: colors.primary,
    fontSize:40,
  },
  titleUnderline: {
    color: colors.textPrimary,
    textDecorationLine: 'underline',
    fontWeight: '400',
    fontFamily: typography.fontFamilies.regular,
  },
  desc: {
    marginTop: 6,
    fontFamily: typography.fontFamilies.regular,
    color: colors.textSecondary,
    fontSize: 22,
    lineHeight: 26,
    textAlign: 'center',
  },
  descBold: {
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '400',
    color: colors.textPrimary,
  },
  /* ---- bottom ---- */
  bottomWrap: {
    marginTop: 'auto',
    paddingBottom: 24,
    gap: 16,
    alignItems: 'center',
  },
});

export default FirstLaunchSetup;
