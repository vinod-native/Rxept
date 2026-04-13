import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AuthBackground, PrimaryButton } from '../../components/auth/AuthPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import typography from '../../theme/typography';

function OtpVerify({ navigation }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const onChangeAtIndex = (value, index) => {
    const nextOtp = [...otp];
    nextOtp[index] = value.slice(-1);
    setOtp(nextOtp);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <View style={styles.logoWrap}>
            <View style={styles.logoRow}>
              <Text style={styles.logoText}>rexpt</Text>
              <View style={styles.logoBot}>
                <Text style={styles.logoBotText}>o</Text>
              </View>
            </View>
            <Text style={styles.logoSub}>The AI Receptionist Service</Text>
          </View>

          <Text style={styles.heading}>Log In to your{"\n"}Account</Text>
          <Text style={styles.helper}>If it doesn't exist, we'll create one for you{"\n"}completely free!</Text>
          <Text style={styles.mailText}>Email has been sent to{"\n"}anubhavmalik.dxr@gmail.com</Text>
          <Text style={styles.note}>Enter the code sent to your email</Text>

          <View style={styles.otpRow}>
            {otp.map((value, index) => (
              <TextInput
                key={String(index)}
                value={value}
                onChangeText={text => onChangeAtIndex(text, index)}
                keyboardType="number-pad"
                style={styles.otpBox}
                maxLength={1}
              />
            ))}
          </View>

          <View style={styles.warningBox}>
            <Text style={styles.warningText}>Please check your spam folder if you don't find it in your main inbox</Text>
          </View>

          <View style={styles.bottomWrap}>
            <Pressable>
              <Text style={styles.timer}>04:52</Text>
            </Pressable>
<View style={{alignItems:'center',marginTop:20}}>
  <PrimaryButton
              title="Continue"
              onPress={() => navigation.navigate(ROUTES.PERSONAL_DETAILS)}
            />
</View>
            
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
    paddingTop: 8,
    paddingBottom: 24,
  },
  logoWrap: {
    marginTop: 18,alignSelf:'center'
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  logoText: {
    color: '#000000',
    fontSize: 60,
    lineHeight: 60,
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
    letterSpacing: -2,
  },
  logoBot: {
    marginLeft: 8,
    marginBottom: 8,
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBotText: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 30,
    fontWeight: '800',
  },
  logoSub: {
    marginTop: 2,
    color: '#0A0A0A',
    fontSize: 10,
    lineHeight: 14,
    fontFamily: typography.fontFamilies.regular,
  },
  heading: {
    marginTop: 36,
    color: colors.textPrimary,
    fontSize: 36,
    lineHeight: 54,
    fontFamily: typography.fontFamilies.black,
    fontWeight: '900',
  },
  helper: {
    // marginTop: 14,
    color: colors.textSecondary,
    fontSize: 19,
    lineHeight: 29,
    fontFamily: typography.fontFamilies.regular,
  },
  mailText: {
    marginTop: 10,
    color: colors.primary,
    fontSize: 14,
    lineHeight: 26,
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '700',
  },
  note: {
    marginTop: 18,
    color: colors.primary,
    fontSize: 12,
    lineHeight: 24,
    textAlign: 'center',
    fontFamily: typography.fontFamilies.semibold,
  },
  otpRow: {
    marginTop: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  otpBox: {
    width: 46,
    height: 49,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    textAlign: 'center',
    color: colors.textPrimary,
    fontSize: 38,
    lineHeight: 44,
    fontFamily: typography.fontFamilies.regular,
    fontWeight: '400',
  },
  warningBox: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#F1BE73',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#FFF7EB',
  },
  warningText: {
    color: '#2A2A33',
    fontSize: 14,
    lineHeight: 20,
    fontFamily: typography.fontFamilies.regular,
  },
  bottomWrap: {
    marginTop: 10,
    gap: 20,
  },
  timer: {
    marginTop: 2,
    color: colors.primary,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '400',
  },
});

export default OtpVerify;
