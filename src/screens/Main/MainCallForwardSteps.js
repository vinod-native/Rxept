import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';

function MainCallForwardSteps({ navigation }) {
  const steps = [
    'Dial *72 from your business phone',
    'Enter your AI phone number',
    'Wait for the confirmation tone',
  ];

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>Forward calls in</Text>
        <Text style={styles.title}>30 seconds</Text>

        {steps.map((step, index) => (
          <View key={step} style={styles.row}>
            <View style={styles.dot}><Text style={styles.dotText}>{index + 1}</Text></View>
            <Text style={styles.rowText}>{step}</Text>
          </View>
        ))}

        <Text style={styles.tip}>Tip: You can stop forwarding anytime.</Text>
        <PrimaryCta label="I've done this" onPress={() => navigation.goBack()} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 18 },
  title: { color: '#252B39', fontSize: 28, lineHeight: 31, fontWeight: '800' },
  row: { marginTop: 14, flexDirection: 'row', alignItems: 'center' },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#EEE7FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  dotText: { color: '#5D2DE1', fontSize: 10, fontWeight: '700' },
  rowText: { color: '#475065', fontSize: 11 },
  tip: { marginTop: 'auto', textAlign: 'center', color: '#A1A7B5', fontSize: 10, marginBottom: 10 },
  cta: { marginBottom: 20 },
});

export default MainCallForwardSteps;
