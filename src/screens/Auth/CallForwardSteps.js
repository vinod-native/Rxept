import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground, PrimaryButton } from '../../components/auth/AuthPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function CallForwardSteps({ navigation }) {
  const steps = [
    'Dial *72 from your business phone',
    'Enter your AI phone number',
    'Wait for the confirmation tone',
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <Text style={styles.title}>Forward calls in</Text>
          <Text style={styles.title}>under a minute</Text>

          <Text style={styles.stepsTitle}>Steps</Text>
          {steps.map((item, index) => (
            <View style={styles.stepRow} key={item}>
              <View style={styles.stepDot}><Text style={styles.stepDotText}>{index + 1}</Text></View>
              <Text style={styles.stepText}>{item}</Text>
            </View>
          ))}

          <Text style={styles.tip}>Tip: You can stop forwarding anytime.</Text>

          <View style={styles.btnWrap}>
            <PrimaryButton
              title="I've done this"
              onPress={() => navigation.navigate(ROUTES.PHONE_NUMBER_READY_MODAL)}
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
  stepsTitle: { marginTop: 12, color: '#5D2DE1', fontWeight: '700', fontSize: 12, textAlign: 'center' },
  stepRow: { marginTop: 12, flexDirection: 'row', alignItems: 'center' },
  stepDot: {
    width: 18,
    height: 18,
    borderRadius: 10,
    backgroundColor: '#EDE5FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  stepDotText: { color: colors.primary, fontSize: 10, fontWeight: '700' },
  stepText: { color: '#404859', fontSize: 12 },
  tip: { marginTop: 'auto', textAlign: 'center', color: '#B0B5C3', fontSize: 10 },
  btnWrap: { marginTop: 10, marginBottom: 20 },
});

export default CallForwardSteps;
