import React from 'react';
import AuthScreenLayout from '../../components/auth/AuthScreenLayout';
import FastSetupAgentBlock from '../../components/auth/FastSetupAgentBlock';
import ROUTES from '../../navigation/routeNames';

function FastSetupAgent({ navigation }) {
  return (
    <AuthScreenLayout paddingTop={8}>
      <FastSetupAgentBlock
        onPrimaryPress={() => navigation.navigate(ROUTES.FAST_SETUP_AGENT_TEST)}
        onContinuePress={() => navigation.navigate(ROUTES.FAST_SETUP_AGENT_TEST)}
      />
    </AuthScreenLayout>
  );
}

export default FastSetupAgent;
