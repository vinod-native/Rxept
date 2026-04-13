import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import AppIcon from '../../components/common/AppIcon';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import { SafeAreaView as SafeAreaContextView } from 'react-native-safe-area-context';

function PersonalDetails({ navigation }) {
  return (
    <SafeAreaContextView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <View style={styles.topBlock}>
            <Text style={styles.titleLight}>Set Up Your</Text>
            <Text style={styles.titleBold}>AI Receptionist</Text>
            <Text style={styles.subMeta}>Simple. Neutral. No pressure</Text>
            <Text style={styles.subText}>
              Choose how you'd like to <Text style={styles.subTextBold}>get started.</Text>
            </Text>
            <Text style={styles.subText}>You can change everything later.</Text>
          </View>

          <View style={styles.choiceBlock}>
            <Pressable
              onPress={() => navigation.navigate(ROUTES.BUSINESS_TYPE)}
              style={({ pressed }) => [styles.fastCard, pressed && styles.fastCardPressed]}
            >
              <View style={styles.fastRow}>
                <View style={styles.fastIconCircle}>
                  <AppIcon name="clock" size={22} color={colors.primary} />
                </View>

                <View style={styles.fastTextWrap}>
                  <Text style={styles.fastTitle}>
                    FAST SETUP<Text style={styles.fastTitleSmall}>(3 minutes)</Text>
                  </Text>
                  <View style={styles.fastPill}>
                    <Text style={styles.fastPillText}>Recommended for first-time users</Text>
                  </View>
                </View>

                <View style={styles.arrowBox}>
                  <AppIcon name="arrow-right" size={22} color="#FFFFFF" />
                </View>
              </View>
            </Pressable>

            <Text style={styles.fastDesc}>
              Get your AI receptionist live quickly using{'\n'}
              smart defaults. You can fine-tune details anytime.
            </Text>

            <View style={styles.divider} />

            <Text style={styles.guidedTitle}>Guided Setup  {`>>>`}</Text>
            <Text style={styles.guidedDesc}>Customize every detail for maximum accuracy.</Text>
          </View>

          <View style={styles.bottomNoteWrap}>
            <Text style={styles.bottomNote}>Not sure yet?{"\n"}Start fast and refine later - nothing is locked.</Text>
          </View>
        </View>
      </AuthBackground>
    </SafeAreaContextView>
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
  topBlock: {
    marginTop: 64,
    alignItems: 'center',
  },
  titleLight: {
    color: colors.textPrimary,
    fontFamily: typography.fontFamilies.regular,
    fontSize: 40,
    lineHeight: 38,
    fontWeight: '400',
    letterSpacing: -0.4,
  },
  titleBold: {
    color: colors.textPrimary,
    fontFamily: typography.fontFamilies.black,
    fontSize: 40,
    lineHeight: 40,
    fontWeight: '900',
    marginTop: -2,
    letterSpacing: -0.6,
  },
  subMeta: {
    marginTop: 8,
    color: '#646378',
    fontFamily: typography.fontFamilies.semibold,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
  },
  subText: {
    marginTop: 8,
    color: '#66637A',
    textAlign: 'center',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 20,
    lineHeight: 24,
  },
  subTextBold: {
    color: '#171720',
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '700',
  },
  choiceBlock: {
    marginTop: 110,
  },
  fastCard: {
    backgroundColor: colors.primary,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  fastCardPressed: {
    opacity: 0.92,
  },
  fastRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fastIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F3F1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fastTextWrap: {
    marginLeft: 12,
    flex: 1,
  },
  fastTitle: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
    fontSize: 18,
    lineHeight: 24,
  },
  fastTitleSmall: {
    fontFamily: typography.fontFamilies.regular,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '400',
  },
  fastPill: {
    marginTop: 4,
    alignSelf: 'flex-start',
    borderRadius: 14,
    backgroundColor: '#DDD4FF',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  fastPillText: {
    color: colors.primary,
    fontFamily: typography.fontFamilies.semibold,
    fontWeight: '600',
    fontSize: 12,
    lineHeight: 16,
  },
  arrowBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#6B5EA8',
    backgroundColor: '#24252F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fastDesc: {
    marginTop: 12,
    textAlign: 'center',
    color: '#24252C',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 14,
    lineHeight: 24,fontWeight:'500'
  },
  divider: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#AEB2C2',
    borderStyle: 'dashed',
  },
  guidedTitle: {
    marginTop: 20,
    textAlign: 'center',
    color: '#2A2B35',
    fontFamily: typography.fontFamilies.semibold,
    fontWeight: '600',
    fontSize: 16,
    lineHeight: 28,
    textDecorationLine: 'underline',
  },
  guidedDesc: {
    marginTop: 6,
    textAlign: 'center',
    color: '#A7B5DE',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 16,
    lineHeight: 18,fontWeight:'600'
  },
  bottomNoteWrap: {
    marginTop: 'auto',
    marginBottom: 22,
  },
  bottomNote: {
    textAlign: 'center',
    color: '#000000',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 12,
    lineHeight: 18,fontWeight:'400',
  },
});

export default PersonalDetails;
