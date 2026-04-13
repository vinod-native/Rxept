import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';

function StepTwoSolution({ navigation }) {
  const points = [
    'Answers calls automatically, 24/7',
    'Books appointments and captures leads',
    'No missed calls or hold times',
    'Costs a fraction of a full-time receptionist',
  ];

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>The Solution</Text>
        <Text style={styles.subtitle}>A modern alternative for business calls</Text>

        <View style={styles.card}>
          {points.map(point => (
            <Text key={point} style={styles.point}>• {point}</Text>
          ))}
        </View>

        <PrimaryCta label="View Recommended Plan" onPress={() => navigation.navigate(ROUTES.STEP_TWO_RECOMMENDED_PLAN)} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 14 },
  title: { color: '#252B39', fontSize: 16, fontWeight: '800' },
  subtitle: { marginTop: 6, color: '#252B39', fontSize: 28, lineHeight: 31, fontWeight: '800' },
  card: {
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  point: { marginBottom: 8, color: '#5C6477', fontSize: 11, lineHeight: 15 },
  cta: { marginTop: 'auto', marginBottom: 20 },
});

export default StepTwoSolution;
