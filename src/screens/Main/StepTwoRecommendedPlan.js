import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';
import colors from '../../theme/colors';

function StepTwoRecommendedPlan({ navigation }) {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>Recommended Plan</Text>
        <Text style={styles.subtitle}>Recommended for your call volume</Text>

        {/* The plan card is isolated so we can swap tiers later without changing the screen layout. */}
        <View style={styles.planCard}>
          <Text style={styles.planPrice}>$259 / month</Text>
          <Text style={styles.planName}>PROFESSIONAL PLAN</Text>
          <Text style={styles.planLine}>AI receptionist for live calls</Text>
          <Text style={styles.planLine}>Enough minutes for your call volume</Text>
          <Text style={styles.planLine}>Call log & analytics</Text>
          <Text style={styles.planTag}>Save more than out-of-plan calls</Text>
        </View>

        <View style={styles.benefitsWrap}>
          <Text style={styles.benefit}>• Upgrade anytime</Text>
          <Text style={styles.benefit}>• Downgrade anytime</Text>
          <Text style={styles.benefit}>• No long-term contract</Text>
        </View>

        <Text style={styles.keepText}>Keep pay-as-you-go for now</Text>
        <PrimaryCta label="Upgrade This Agent" onPress={() => navigation.goBack()} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 14 },
  title: { color: '#252B39', fontSize: 16, fontWeight: '800' },
  subtitle: { marginTop: 6, color: '#252B39', fontSize: 30, lineHeight: 33, fontWeight: '800' },
  planCard: {
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#AAD8FF',
    backgroundColor: '#EAF5FF',
    padding: 12,
  },
  planPrice: { color: '#4F5B70', fontSize: 10, fontWeight: '700' },
  planName: { marginTop: 3, color: '#1E76D0', fontSize: 22, fontWeight: '800' },
  planLine: { marginTop: 4, color: '#546177', fontSize: 10 },
  planTag: {
    marginTop: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#DFF7E6',
    color: '#167C3E',
    fontSize: 9,
    fontWeight: '700',
  },
  benefitsWrap: { marginTop: 16 },
  benefit: { marginBottom: 8, color: '#5C6477', fontSize: 11 },
  keepText: { marginTop: 'auto', textAlign: 'center', color: '#A1A7B5', fontSize: 10, marginBottom: 10 },
  cta: { marginBottom: 20, backgroundColor: colors.primary },
});

export default StepTwoRecommendedPlan;
