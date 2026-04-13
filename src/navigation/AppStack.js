import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabs from './AppTabs';
import ROUTES from './routeNames';
import AgentDashboardStateB from '../screens/Main/AgentDashboardStateB';
import EditBusinessDetails from '../screens/Main/EditBusinessDetails';
import RecommendedPlan from '../screens/Main/RecommendedPlan';
import StateBMeetSofia from '../screens/Main/StateBMeetSofia';
import StateBFreeTrial from '../screens/Main/StateBFreeTrial';
import PostUsagePrompt from '../screens/Main/PostUsagePrompt';
import StepTwoComparison from '../screens/Main/StepTwoComparison';
import StepTwoSolution from '../screens/Main/StepTwoSolution';
import StepTwoRecommendedPlan from '../screens/Main/StepTwoRecommendedPlan';
import AgentDetailsAssignNumber from '../screens/Main/AgentDetailsAssignNumber';
import MainAssignNumber from '../screens/Main/MainAssignNumber';
import MainPayment from '../screens/Main/MainPayment';
import MainPhoneReady from '../screens/Main/MainPhoneReady';
import MainCarrierSelect from '../screens/Main/MainCarrierSelect';
import MainCallForwardSteps from '../screens/Main/MainCallForwardSteps';
import DashboardNudgeVariants from '../screens/Main/DashboardNudgeVariants';
import ContactsForwardNumber from '../screens/Main/ContactsForwardNumber';
import ContactsSpamOverview from '../screens/Main/ContactsSpamOverview';
import ContactsBlockedEmpty from '../screens/Main/ContactsBlockedEmpty';
import ContactsSpamSettings from '../screens/Main/ContactsSpamSettings';
import ContactsEditForm from '../screens/Main/ContactsEditForm';
import ContactsSyncModal from '../screens/Main/ContactsSyncModal';
import ContactsAddForm from '../screens/Main/ContactsAddForm';
import ContactsImportModal from '../screens/Main/ContactsImportModal';
import ContactsImportPreview from '../screens/Main/ContactsImportPreview';

const Stack = createNativeStackNavigator();

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.APP_TABS} component={AppTabs} />
      <Stack.Screen
        name={ROUTES.DASHBOARD_STATE_B}
        component={AgentDashboardStateB}
      />
      <Stack.Screen
        name={ROUTES.EDIT_BUSINESS_DETAILS_MAIN}
        component={EditBusinessDetails}
      />
      <Stack.Screen
        name={ROUTES.RECOMMENDED_PLAN}
        component={RecommendedPlan}
      />
      <Stack.Screen
        name={ROUTES.STATE_B_MEET_SOFIA}
        component={StateBMeetSofia}
      />
      <Stack.Screen
        name={ROUTES.STATE_B_FREE_TRIAL}
        component={StateBFreeTrial}
      />
      <Stack.Screen
        name={ROUTES.POST_USAGE_PROMPT}
        component={PostUsagePrompt}
      />
      <Stack.Screen
        name={ROUTES.STEP_TWO_COMPARISON}
        component={StepTwoComparison}
      />
      <Stack.Screen
        name={ROUTES.STEP_TWO_SOLUTION}
        component={StepTwoSolution}
      />
      <Stack.Screen
        name={ROUTES.STEP_TWO_RECOMMENDED_PLAN}
        component={StepTwoRecommendedPlan}
      />
      <Stack.Screen
        name={ROUTES.AGENT_DETAILS_ASSIGN_NUMBER}
        component={AgentDetailsAssignNumber}
      />
      <Stack.Screen name={ROUTES.MAIN_ASSIGN_NUMBER} component={MainAssignNumber} />
      <Stack.Screen name={ROUTES.MAIN_PAYMENT_SCREEN} component={MainPayment} />
      <Stack.Screen name={ROUTES.MAIN_PHONE_READY} component={MainPhoneReady} />
      <Stack.Screen name={ROUTES.MAIN_CARRIER_SELECT} component={MainCarrierSelect} />
      <Stack.Screen
        name={ROUTES.MAIN_CALL_FORWARD_STEPS}
        component={MainCallForwardSteps}
      />
      <Stack.Screen
        name={ROUTES.NUDGE_VIEW_CALLS}
        component={DashboardNudgeVariants}
        initialParams={{ variant: 'view-calls' }}
      />
      <Stack.Screen
        name={ROUTES.NUDGE_30_DAY_TRIAL}
        component={DashboardNudgeVariants}
        initialParams={{ variant: 'trial-30' }}
      />
      <Stack.Screen
        name={ROUTES.NUDGE_ADD_MINUTES}
        component={DashboardNudgeVariants}
        initialParams={{ variant: 'add-minutes' }}
      />
      <Stack.Screen
        name={ROUTES.BEFORE_UPGRADE_AGENT}
        component={DashboardNudgeVariants}
        initialParams={{ variant: 'before-upgrade' }}
      />
      <Stack.Screen
        name={ROUTES.POST_CREATE_AGENT_NUDGE}
        component={DashboardNudgeVariants}
        initialParams={{ variant: 'post-create' }}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_FORWARD_NUMBER}
        component={ContactsForwardNumber}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_SPAM_OVERVIEW}
        component={ContactsSpamOverview}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_BLOCKED_EMPTY}
        component={ContactsBlockedEmpty}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_SPAM_SETTINGS}
        component={ContactsSpamSettings}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_EDIT_FORM}
        component={ContactsEditForm}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_SYNC_MODAL}
        component={ContactsSyncModal}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_ADD_FORM}
        component={ContactsAddForm}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_IMPORT_MODAL}
        component={ContactsImportModal}
      />
      <Stack.Screen
        name={ROUTES.CONTACTS_IMPORT_PREVIEW}
        component={ContactsImportPreview}
      />
    </Stack.Navigator>
  );
}

export default AppStack;
