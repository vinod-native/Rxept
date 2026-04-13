import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../../components/auth/AuthPrimitives';
import AuthScreenLayout from '../../components/auth/AuthScreenLayout';
import { ContinueFooter } from '../../components/auth/BusinessPrimitives';
import ROUTES from '../../navigation/routeNames';

function AssignAgentNumber({ navigation }) {
  const perks = ['Dedicated business phone number', 'Incoming calls answered by your AI', 'Call log included'];

  return (
    <AuthScreenLayout paddingTop={24}>
      <Text style={styles.title}>Get Phone Number</Text>
      <Text style={styles.title}>for your Agent</Text>
      <Text style={styles.sub}>This number lets your AI receptionist answer real customer calls.</Text>

      <Text style={styles.price}>$5/month</Text>
      <Text style={styles.priceSub}>Pay only for the phone number.</Text>

      <View style={styles.listWrap}>
        {perks.map(item => (
          <View key={item} style={styles.row}>
            <View style={styles.bullet} />
            <Text style={styles.rowText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttonWrap}>
        <PrimaryButton
          title="Proceed to Checkout"
          onPress={() => navigation.navigate(ROUTES.PAYMENT_SCREEN)}
        />
      </View>

      <ContinueFooter
        activeIndex={1}
        title="Continue >"
        onPress={() => navigation.navigate(ROUTES.PAYMENT_SCREEN)}
      />
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { color: '#252B39', fontSize: 36, lineHeight: 40, fontWeight: '800' },
  sub: { marginTop: 8, color: '#8A90A0', fontSize: 12, lineHeight: 16 },
  price: { marginTop: 18, color: '#222A38', fontSize: 24, fontWeight: '800' },
  priceSub: { marginTop: 2, color: '#8A90A0', fontSize: 11 },
  listWrap: { marginTop: 14 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  bullet: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#BFA6FF', marginRight: 8 },
  rowText: { color: '#626A7B', fontSize: 11 },
  buttonWrap: { marginTop: 'auto', marginBottom: 10 },
});

export default AssignAgentNumber;
