import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import colors from '../../theme/colors';
import { AuthBackground } from './AuthPrimitives';

function AuthScreenLayout({ children, paddingHorizontal = 24, paddingTop = 14 }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Keeps the same visual backdrop across all onboarding/auth screens. */}
      <AuthBackground>
        {/* Centralized spacing avoids repeating per-screen container boilerplate. */}
        <View style={[styles.inner, { paddingHorizontal, paddingTop }]}>{children}</View>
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
  },
});

export default AuthScreenLayout;
