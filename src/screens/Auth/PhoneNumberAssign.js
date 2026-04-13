import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground, PrimaryButton } from '../../components/auth/AuthPrimitives';
import AppIcon from '../../components/common/AppIcon';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function PhoneNumberAssign({ navigation }) {
  const numbers = ['+1 345-345-3453', '+1 857-558-7951', '+1 345-345-3453', '+1 905-557-7842', '+1 323-841-1472'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <Text style={styles.title}>Your Local Number</Text>
          <Text style={styles.title}>for Receptionist</Text>
          <Text style={styles.sub}>We have assigned the best available phone number for your agency. You can choose another option from the list.</Text>

          <Text style={styles.currentNumber}>+1 345-345-3453</Text>

          <View style={styles.dropdown}>
            <Text style={styles.dropdownText}>Irvine, CA</Text>
            <AppIcon name="chevron-down" size={16} color="#9BA1AF" />
          </View>

          <View style={styles.listWrap}>
            {numbers.map((item, index) => (
              <View style={styles.row} key={`${item}-${index}`}>
                <Text style={styles.rowText}>{item}</Text>
                <View style={[styles.radio, index === 2 && styles.radioActive]} />
              </View>
            ))}
          </View>

          <View style={styles.noteWrap}>
            <Text style={styles.note}>No long-term contract</Text>
            <Text style={styles.note}>Cancel anytime in web settings</Text>
            <Text style={styles.note}>Your number is yours while active</Text>
          </View>

          <PrimaryButton
            title="Assign Phone Number"
            onPress={() => navigation.navigate(ROUTES.PHONE_NUMBER_READY)}
          />
          <Text style={styles.foot}>Your number is reserved for your account only.</Text>
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24, paddingTop: 14 },
  title: { color: '#252B39', fontSize: 34, lineHeight: 38, fontWeight: '800' },
  sub: { marginTop: 8, color: '#8A90A0', fontSize: 12, lineHeight: 16 },
  currentNumber: { marginTop: 14, fontSize: 39, lineHeight: 42, fontWeight: '800', color: '#212938' },
  dropdown: {
    marginTop: 10,
    height: 38,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: { color: '#4B5563', fontSize: 12 },
  listWrap: { marginTop: 8, borderWidth: 1, borderColor: '#ECEEF4', borderRadius: 10, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#F3F4F8', paddingVertical: 8, paddingHorizontal: 10 },
  rowText: { color: '#2D3442', fontSize: 11 },
  radio: { width: 11, height: 11, borderRadius: 6, borderWidth: 1, borderColor: '#B4BAC8' },
  radioActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  noteWrap: { marginTop: 10 },
  note: { color: '#8A90A0', fontSize: 10, marginTop: 2 },
  foot: { marginTop: 6, fontSize: 9, color: '#A3A8B5', textAlign: 'center' },
});

export default PhoneNumberAssign;
