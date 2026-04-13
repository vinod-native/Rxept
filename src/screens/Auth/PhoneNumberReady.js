import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../../components/auth/AuthPrimitives';
import AuthScreenLayout from '../../components/auth/AuthScreenLayout';
import NumberReadyHeader from '../../components/auth/NumberReadyHeader';
import ROUTES from '../../navigation/routeNames';

function PhoneNumberReady({ navigation }) {
  return (
    <AuthScreenLayout>
      <NumberReadyHeader number="+1 345-345-3453" />

      <Text style={styles.helper}>Next, forward your existing business calls to this number.</Text>

      <View style={styles.bottomButton}>
        <PrimaryButton
          title="Set Up Call Forwarding"
          onPress={() => navigation.navigate(ROUTES.CARRIER_SELECT)}
        />
      </View>
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  helper: {
    marginTop: 'auto',
    textAlign: 'center',
    color: '#8A90A0',
    fontSize: 10,
    marginBottom: 12,
  },
  bottomButton: { marginBottom: 20 },
});

export default PhoneNumberReady;
