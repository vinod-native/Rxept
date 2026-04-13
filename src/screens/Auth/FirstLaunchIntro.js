import React from 'react';
import {  StyleSheet, Text, View } from 'react-native';
import { AuthBackground, PrimaryButton, StepDots } from '../../components/auth/AuthPrimitives';
import SvgIcon from '../../components/common/SvgIcon';
import DecorativeDots from '../../components/common/DecorativeDots';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import { SafeAreaView } from 'react-native-safe-area-context';
function FirstLaunchIntro({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <DecorativeDots />
        <View style={styles.inner}>
          <View style={styles.logoWrap}>
            <SvgIcon name="rexpt_full" width={60} height={65} />
          </View>

          <View style={styles.textBlock}>
            <Text style={styles.titlePurple}>Never Miss a Call</Text>
            <Text style={styles.titleBlack}>Never Miss a Client</Text>
            
            <View style={styles.descriptionWrap}>
              <Text style={styles.descMeta}>Our AI receptionist</Text>
              <Text style={styles.descMain}>
                Answers calls, Book Meetings,{"\n"}& Captures leads <Text style={styles.descMainBold}>automatically</Text>.
              </Text>
            </View>
          </View>

          <View style={styles.bottomWrap}>
            <PrimaryButton
              title="Get Started"
              onPress={() => navigation.navigate(ROUTES.FIRST_LAUNCH_SETUP)}
            />
            <StepDots activeIndex={0} totalSteps={3} />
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
  },
  logoWrap: {
    marginTop: 32,
    marginBottom: 48,
    alignSelf: 'flex-start',
  },
  textBlock: {
    alignItems:'center',marginTop:10
  },
  titlePurple: {
    fontSize: 40,
    lineHeight: 54,
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
    color: colors.primary,
    letterSpacing: -0.5,
  },
  titleBlack: {
    // marginTop: 8,
    fontSize: 36,
    lineHeight: 52,
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
    color: colors.textPrimary,
    textDecorationLine: 'underline',
    // textDecorationColor: colors.textPrimary,
    // textDecorationStyle: 'solid',
    letterSpacing: -0.5,
  },
  descriptionWrap: {
    marginTop: 32,
    gap: 8,
  },
  descMeta: {
    fontFamily: typography.fontFamilies.regular,
    fontSize: 22,
    lineHeight: 20,
    color: colors.textSecondary,
    fontWeight: '400',
    letterSpacing: 0.2,alignSelf:'center'
  },
  descMain: {
    fontFamily: typography.fontFamilies.semibold,
    fontSize: 22,
    lineHeight: 24,
    color: colors.textPrimary,
    fontWeight: '400',
  },
  descMainBold: {
    fontFamily: typography.fontFamilies.semibold,
    fontWeight: '400',
    color: "#6E6A7C",fontSize:22,
  },
  bottomWrap: {
    marginTop: 'auto',
    paddingBottom: 28,
    gap: 20,
    alignItems: 'center',
  },
});

export default FirstLaunchIntro;
