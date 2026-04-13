import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppHeader from '../../components/common/AppHeader';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import ROUTES from '../../navigation/routeNames';

function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScreenContainer>
      <View style={styles.wrapper}>
        <AppHeader
          title="Welcome Back"
          subtitle="Sign in to continue to your Rexpt workspace"
        />

        <AppInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
        />
        <AppInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter password"
          secureTextEntry
        />

        <AppButton
          title="Sign In"
          onPress={() => navigation.replace(ROUTES.APP_STACK)}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>No account yet?</Text>
          <Pressable onPress={() => navigation.navigate(ROUTES.SIGNUP)}>
            <Text style={styles.footerLink}> Create one</Text>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.section,
  },
  footerRow: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  footerLink: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
});

export default Login;
