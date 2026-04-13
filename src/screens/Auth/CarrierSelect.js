import React from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AuthBackground, PrimaryButton } from '../../components/auth/AuthPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function CarrierSelect({ navigation }) {
  const carriers = ['AT&T', 'Verizon', 'T-Mobile', 'Orange', 'Vodafone'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <Text style={styles.title}>Who is your</Text>
          <Text style={styles.title}>phone carrier?</Text>

          <TextInput
            style={styles.search}
            placeholder="Popular carriers: EE, AT&T, Verizon"
            placeholderTextColor="#9EA4B2"
          />

          <View style={styles.list}>
            {carriers.map((item, idx) => (
              <View style={styles.row} key={item}>
                <Text style={styles.rowText}>{item}</Text>
                <View style={[styles.radio, idx === 1 && styles.radioActive]} />
              </View>
            ))}
          </View>

          <Text style={styles.tip}>We'll show simple steps to forward calls.</Text>

          <View style={styles.btnWrap}>
            <PrimaryButton
              title="Continue"
              onPress={() => navigation.navigate(ROUTES.CALL_FORWARD_STEPS)}
            />
          </View>
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24, paddingTop: 14 },
  title: { color: '#252B39', fontSize: 34, lineHeight: 38, fontWeight: '800' },
  search: {
    marginTop: 14,
    height: 40,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    color: '#222A38',
    fontSize: 12,
  },
  list: { marginTop: 8, borderWidth: 1, borderColor: '#ECEEF4', borderRadius: 10, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: '#F3F4F8' },
  rowText: { color: '#2D3442', fontSize: 11 },
  radio: { width: 11, height: 11, borderRadius: 6, borderWidth: 1, borderColor: '#B4BAC8' },
  radioActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tip: { marginTop: 'auto', textAlign: 'center', color: '#8A90A0', fontSize: 10 },
  btnWrap: { marginTop: 10, marginBottom: 20 },
});

export default CarrierSelect;
