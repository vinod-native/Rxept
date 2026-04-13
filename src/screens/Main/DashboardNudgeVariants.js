import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import DashboardOverview from '../../components/main/DashboardOverview';
import NudgeBanner from '../../components/main/NudgeBanner';

function DashboardNudgeVariants({ route }) {
  const variant = route?.params?.variant || 'view-calls';

  const configs = {
    'view-calls': {
      title: 'Your free trial is ending',
      message: 'View your call history before AI turns off.',
      primaryLabel: 'View Calls',
    },
    'trial-30': {
      title: 'Your trial is active',
      message: 'Start testing with a 30 day business view.',
      secondaryLabel: 'Later',
      primaryLabel: '30 Day Business',
    },
    'add-minutes': {
      title: 'Help your AI answer more calls',
      message: 'Add more minutes to continue without interruption.',
      secondaryLabel: 'Delete',
      primaryLabel: 'Add 20 minutes',
    },
    'before-upgrade': {
      title: 'Your AI is getting more calls',
      message: 'Upgrade this agent before overage fees increase.',
      secondaryLabel: 'View usage',
      primaryLabel: 'Upgrade Agent',
    },
    'post-create': {
      title: 'Warm leads need attention',
      message: 'r first agent to respond faster.',
      secondaryLabel: 'Later',
      primaryLabel: 'Create New Agent',
    },
  };

  const current = configs[variant];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <NudgeBanner
          title={current.title}
          message={current.message}
          secondaryLabel={current.secondaryLabel}
          primaryLabel={current.primaryLabel}
        />
        <DashboardOverview />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 },
});

export default DashboardNudgeVariants;
