import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground, PrimaryButton } from '../../components/auth/AuthPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function Payment({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <Text style={styles.heading}>PAYMENT SCREEN !</Text>

          <View style={styles.bottom}>
            <PrimaryButton
              title="Continue"
              onPress={() => navigation.navigate(ROUTES.PHONE_NUMBER_ASSIGN)}
            />
          </View>
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  heading: {
    textAlign: 'center',
    color: colors.primary,
    fontWeight: '800',
    fontSize: 36,
    lineHeight: 40,
  },
  bottom: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 26,
  },
});

export default Payment;
