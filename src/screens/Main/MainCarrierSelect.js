import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function MainCarrierSelect({ navigation }) {
  const carriers = ['AT&T', 'Verizon', 'T-Mobile', 'Orange', 'Vodafone'];

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>Who is your</Text>
        <Text style={styles.title}>phone carrier?</Text>

        <TextInput style={styles.search} placeholder="Popular carriers e.g. AT&T, Verizon" placeholderTextColor="#9EA4B2" />

        <View style={styles.list}>
          {carriers.map((item, index) => (
            <View style={styles.row} key={item}>
              <Text style={styles.rowText}>{item}</Text>
              <View style={[styles.radio, index === 2 && styles.radioActive]} />
            </View>
          ))}
        </View>

        <Text style={styles.tip}>We'll show simple steps to forward calls.</Text>
        <PrimaryCta label="Continue" onPress={() => navigation.navigate(ROUTES.MAIN_CALL_FORWARD_STEPS)} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 18 },
  title: { color: '#252B39', fontSize: 28, lineHeight: 31, fontWeight: '800' },
  search: {
    marginTop: 12,
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    color: '#252B39',
    fontSize: 11,
  },
  list: { marginTop: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E9EBF2', backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: '#F3F4F8' },
  rowText: { color: '#394255', fontSize: 11 },
  radio: { width: 10, height: 10, borderRadius: 5, borderWidth: 1, borderColor: '#BEC3D1' },
  radioActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tip: { marginTop: 'auto', textAlign: 'center', color: '#A1A7B5', fontSize: 10, marginBottom: 10 },
  cta: { marginBottom: 20 },
});

export default MainCarrierSelect;
