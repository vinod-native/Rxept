import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { ComparisonBlock, PrimaryCta } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';

function StepTwoComparison({ navigation }) {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>The Comparison</Text>
        <Text style={styles.subtitle}>How businesses usually handle calls</Text>

        <ComparisonBlock
          title="ANSWERING CALLS YOURSELF"
          accent="#7C3AED"
          items={[
            'Interrupts your work',
            'Easy to miss calls',
            'Hard to scale',
          ]}
        />

        <ComparisonBlock
          title="HUMAN RECEPTIONIST"
          accent="#EF4444"
          items={[
            'Reliable, but expensive',
            '$1,500-$4,500/month',
            'Limited availability',
          ]}
        />

        <ComparisonBlock
          title="PLAY PHONE MENU"
          accent="#6D28D9"
          items={[
            'Low cost',
            'Frustrates callers',
            'Loses opportunities',
          ]}
        />

        <PrimaryCta label="Continue" onPress={() => navigation.navigate(ROUTES.STEP_TWO_SOLUTION)} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 14 },
  title: { color: '#252B39', fontSize: 16, fontWeight: '800' },
  subtitle: { marginTop: 4, color: '#6F778A', fontSize: 11 },
  cta: { marginTop: 'auto', marginBottom: 20 },
});

export default StepTwoComparison;
