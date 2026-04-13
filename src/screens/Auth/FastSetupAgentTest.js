import React from 'react';
import AuthScreenLayout from '../../components/auth/AuthScreenLayout';
import FastSetupAgentBlock from '../../components/auth/FastSetupAgentBlock';
import ROUTES from '../../navigation/routeNames';

function FastSetupAgentTest({ navigation }) {
  return (
    <AuthScreenLayout paddingTop={8}>
      <FastSetupAgentBlock
        testMode
        onPrimaryPress={() => navigation.navigate(ROUTES.ASSIGN_AGENT_NUMBER)}
        onContinuePress={() => navigation.navigate(ROUTES.ASSIGN_AGENT_NUMBER)}
        onDashboardPress={() => navigation.replace(ROUTES.APP_STACK)}
      />
    </AuthScreenLayout>
  );
}

export default FastSetupAgentTest;
