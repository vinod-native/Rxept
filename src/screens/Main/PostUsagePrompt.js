import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import DashboardOverview from '../../components/main/DashboardOverview';
import { GlassCard } from '../../components/main/MainPrimitives';
import { PrimaryCta, PromptOption } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';

function PostUsagePrompt({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <DashboardOverview
          onOpenStateB={() => navigation.navigate(ROUTES.STATE_B_MEET_SOFIA)}
          onOpenRecommended={() => navigation.navigate(ROUTES.POST_USAGE_PROMPT)}
        />

        <GlassCard style={styles.promptCard}>
          <Text style={styles.promptTitle}>Quick question to help us optimize your setup</Text>
          <Text style={styles.promptSubtitle}>How many calls does your business receive on average per day?</Text>

          <View style={styles.optionWrap}>
            <PromptOption label="Less than 50" />
            <PromptOption label="50-150" active />
            <PromptOption label="150-500" />
            <PromptOption label="500+" />
          </View>

          <PrimaryCta label="Continue" onPress={() => navigation.navigate(ROUTES.STEP_TWO_COMPARISON)} style={styles.cta} />
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.skipText}>Skip for now</Text>
          </Pressable>
        </GlassCard>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 },
  promptCard: { marginTop: 10 },
  promptTitle: { color: '#252B39', fontSize: 13, fontWeight: '800' },
  promptSubtitle: { marginTop: 5, color: '#6F778A', fontSize: 10, lineHeight: 14 },
  optionWrap: { marginTop: 10 },
  cta: { marginTop: 2, backgroundColor: '#6B7280' },
  skipText: { marginTop: 8, textAlign: 'center', color: '#A1A7B5', fontSize: 10 },
});

export default PostUsagePrompt;
