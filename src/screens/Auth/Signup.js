import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppHeader from '../../components/common/AppHeader';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import spacing from '../../theme/spacing';

function Signup({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScreenContainer>
      <View style={styles.wrapper}>
        <AppHeader
          title="Create Account"
          subtitle="Set up your profile to start booking and managing services"
        />

        <AppInput
          label="Full name"
          value={name}
          onChangeText={setName}
          placeholder="Kulbir Singh"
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
          placeholder="Create password"
          secureTextEntry
        />

        <AppButton title="Create Account" onPress={() => navigation.goBack()} />
        <AppButton title="Back to Login" type="secondary" onPress={() => navigation.goBack()} />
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
});

export default Signup;
