import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';

function MainPhoneReady({ navigation }) {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>Your phone number</Text>
        <Text style={styles.title}>is ready</Text>
        <Text style={styles.sub}>Next, forward your business calls to this number.</Text>

        <View style={styles.checkWrap}>
          <AppIcon name="check" size={20} color="#FFFFFF" />
        </View>

        <Text style={styles.number}>+1 415-555-1234</Text>

        <PrimaryCta label="Set Up Call Forwarding" onPress={() => navigation.navigate(ROUTES.MAIN_CARRIER_SELECT)} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 18 },
  title: { color: '#252B39', fontSize: 28, lineHeight: 31, fontWeight: '800' },
  sub: { marginTop: 6, color: '#6F778A', fontSize: 11, lineHeight: 15 },
  checkWrap: {
    marginTop: 24,
    alignSelf: 'center',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: { marginTop: 16, textAlign: 'center', color: '#252B39', fontSize: 24, fontWeight: '700' },
  cta: { marginTop: 'auto', marginBottom: 20 },
});

export default MainPhoneReady;
