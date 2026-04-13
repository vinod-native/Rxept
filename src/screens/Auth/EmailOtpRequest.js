import React, { useState } from 'react';
import {  StyleSheet, Text, TextInput, View } from 'react-native';
import { AuthBackground, PrimaryButton, SocialCircle, StepDots } from '../../components/auth/AuthPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
function EmailOtpRequest({ navigation }) {
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <View style={styles.topIconWrap}>
            <View style={styles.topIcon}><Text style={styles.topIconText}>o</Text></View>
          </View>

          <Text style={styles.title}>Create Your</Text>
          <Text style={styles.titleUnderline}>AI Receptionist</Text>
          <Text style={styles.subtitle}>Sign in to activate call answering</Text>
          <Text style={styles.subtitle2}> for your business</Text>

          <TextInput
            style={styles.input}
            placeholder="Johnvick@gmail.com"
            placeholderTextColor="#9EA4B2"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <View style={styles.buttonWrap}>
            <PrimaryButton
              title="Send One Time Password"
              onPress={() => navigation.navigate(ROUTES.OTP_VERIFY)}
            />
          </View>

          <View style={styles.dividerWrap}>
            <View style={styles.divider} />
            <Text style={styles.orText}>Or continue with</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialRow}>
            <SocialCircle label="G" onPress={() => {}} />
            <SocialCircle label="f" onPress={() => {}} />
            <SocialCircle label="X" onPress={() => {}} />
          </View>

           <Text style={styles.legal}>
                        By creating an account, you agree to th e Rexpt{' '}
                        <Text style={styles.legalLink}>Terms &amp; Conditions</Text>
                        {'\n'}and <Text style={styles.legalLink}>Privacy Policy</Text>
                        . We&apos;ll send you updates about our services. You can{'\n'}unsubscribe anytime.
                      </Text>
<View style={{alignItems:'center',marginTop:30}}>
   {/* <StepDots activeIndex={2} /> */}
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
    fontSize: 40,
    lineHeight: 51,
    fontWeight: '700',
  },
  titleUnderline: {
    textAlign: 'center',
    color: colors.textPrimary,
    fontSize: 40,
    lineHeight: 51,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  subtitle: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 17,
    lineHeight: 23,
  },
  subtitle2: {
    textAlign: 'center',
    color: 'black',
    fontSize: 17,
    lineHeight: 23,
  },
  subtitle2: {
    textAlign: 'center',
    color: 'black',
    fontSize: 17,
    lineHeight: 23,
  },
  input: {
    marginTop: 22,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    color: colors.textPrimary,
  },
  buttonWrap: {
    marginTop: 24,alignItems:'center'
  },
  dividerWrap: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  orText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: '#A4A9B5',
  },
  socialRow: {
    marginTop: 34,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  legal: {
    marginTop:28,
    fontSize: 9,
    lineHeight: 12,
    textAlign: 'center',
    color: '#B6BAC7',
    paddingHorizontal: 12,
  },
});

export default EmailOtpRequest;
