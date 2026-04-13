import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthBackground, PrimaryButton, SocialCircle, StepDots } from '../../components/auth/AuthPrimitives';
import DecorativeDots from '../../components/common/DecorativeDots';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import { SafeAreaView } from 'react-native-safe-area-context';
function FirstLaunchSignup({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <DecorativeDots />
        <View style={styles.inner}>

          {/* Top icon */}
          <View style={styles.topIconWrap}>
            <View style={styles.topIcon}><Text style={styles.topIconText}>o</Text></View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Create Your</Text>
          <Text style={styles.titleUnderline}>AI Receptionist</Text>

          {/* Subtitle */}
          <Text style={styles.subtitle}>Sign in to activate call answering</Text>
          <Text style={styles.subtitle}>
            for <Text style={styles.subtitleBold}>your business</Text>
          </Text>

          {/* Bottom actions pushed to bottom */}
          <View style={styles.actionsWrap}>

            {/* Apple button */}
            <PrimaryButton title="Sign up with Apple" dark onPress={() => {}} />

            {/* Sign In with Email + dividers */}
            <View style={styles.emailRow}>
              <View style={styles.divider} />
              <Pressable onPress={() => navigation.navigate(ROUTES.EMAIL_OTP_REQUEST)}>
                <Text style={styles.emailLink}>Sign In with Email</Text>
              </Pressable>
              <View style={styles.divider} />
            </View>
            {/* Social circles */}
            <View style={styles.socialRow}>
              <SocialCircle label="G" onPress={() => {}} />
              <SocialCircle label="f" onPress={() => {}} />
              <SocialCircle label="X" onPress={() => {}} />
            </View>

            {/* Legal */}
            <Text style={styles.legal}>
              By creating an account, you agree to th e Rexpt{' '}
              <Text style={styles.legalLink}>Terms &amp; Conditions</Text>
              {'\n'}and <Text style={styles.legalLink}>Privacy Policy</Text>
              . We&apos;ll send you updates about our services. You can{'\n'}unsubscribe anytime.
            </Text>

            <StepDots activeIndex={2} totalSteps={3} />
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
    paddingTop: 16,
  },
  topIconWrap: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  topIcon: {
    width: 84,
    height: 84,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  topIconText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 40,
    lineHeight: 40,
  },
  title: {
    textAlign: 'center',
    color: colors.primary,
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
    fontSize: 40,
    lineHeight: 51,
    letterSpacing: -0.5,marginTop:30
  },
  titleUnderline: {
    textAlign: 'center',
    color: colors.textPrimary,
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
    fontSize: 40,
    lineHeight: 51,
    textDecorationLine: 'underline',
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 4,
    textAlign: 'center',
    color: colors.textSecondary,
    fontFamily: typography.fontFamilies.regular,
    fontSize: 22,
    lineHeight: 26,
  },
  subtitleBold: {
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '400',
    color: '#000000',
    fontSize: 22,
  },
  actionsWrap: {
    marginTop: 90,
    gap: 14,
    // paddingBottom: 20,
    alignItems: 'center',
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  emailLink: {
    fontFamily: typography.fontFamilies.regular,
    fontSize: 13,
    color: '#B5B9C5',
    textDecorationLine: 'underline',
  },
  orText: {
    fontSize: 12,
    color: '#A4A9B5',
    fontFamily: typography.fontFamilies.regular,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  legal: {
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'center',
    color: '#B6BAC7',
    paddingHorizontal: 8,
  },
  legalLink: {
    color: colors.primary,
  },
});

export default FirstLaunchSignup;
