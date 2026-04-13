import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FirstLaunchIntro from '../screens/Auth/FirstLaunchIntro';
import FirstLaunchSetup from '../screens/Auth/FirstLaunchSetup';
import FirstLaunchSignup from '../screens/Auth/FirstLaunchSignup';
import EmailOtpRequest from '../screens/Auth/EmailOtpRequest';
import OtpVerify from '../screens/Auth/OtpVerify';
import PersonalDetails from '../screens/Auth/PersonalDetails';
import BusinessSetupMode from '../screens/Auth/BusinessSetupMode';
import BusinessType from '../screens/Auth/BusinessType';
import BusinessTypeSelected from '../screens/Auth/BusinessTypeSelected';
import FindBusiness from '../screens/Auth/FindBusiness';
import ConfirmBusiness from '../screens/Auth/ConfirmBusiness';
import EditBusiness from '../screens/Auth/EditBusiness';
import LanguageAgent from '../screens/Auth/LanguageAgent';
import FastSetupAgent from '../screens/Auth/FastSetupAgent';
import FastSetupAgentTest from '../screens/Auth/FastSetupAgentTest';
import AssignAgentNumber from '../screens/Auth/AssignAgentNumber';
import Payment from '../screens/Auth/Payment';
import PhoneNumberAssign from '../screens/Auth/PhoneNumberAssign';
import PhoneNumberReady from '../screens/Auth/PhoneNumberReady';
import CarrierSelect from '../screens/Auth/CarrierSelect';
import CallForwardSteps from '../screens/Auth/CallForwardSteps';
import PhoneNumberReadyModal from '../screens/Auth/PhoneNumberReadyModal';
import ROUTES from './routeNames';

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.FIRST_LAUNCH_INTRO}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name={ROUTES.FIRST_LAUNCH_INTRO}
        component={FirstLaunchIntro}
      />
      <Stack.Screen
        name={ROUTES.FIRST_LAUNCH_SETUP}
        component={FirstLaunchSetup}
      />
      <Stack.Screen
        name={ROUTES.FIRST_LAUNCH_SIGNUP}
        component={FirstLaunchSignup}
      />
      <Stack.Screen
        name={ROUTES.EMAIL_OTP_REQUEST}
        component={EmailOtpRequest}
      />
      <Stack.Screen name={ROUTES.OTP_VERIFY} component={OtpVerify} />
      <Stack.Screen
        name={ROUTES.PERSONAL_DETAILS}
        component={PersonalDetails}
      />
      <Stack.Screen
        name={ROUTES.BUSINESS_SETUP_MODE}
        component={BusinessSetupMode}
      />
      <Stack.Screen name={ROUTES.BUSINESS_TYPE} component={BusinessType} />
      <Stack.Screen
        name={ROUTES.BUSINESS_TYPE_SELECTED}
        component={BusinessTypeSelected}
      />
      <Stack.Screen name={ROUTES.FIND_BUSINESS} component={FindBusiness} />
      <Stack.Screen
        name={ROUTES.CONFIRM_BUSINESS}
        component={ConfirmBusiness}
      />
      <Stack.Screen name={ROUTES.EDIT_BUSINESS} component={EditBusiness} />
      <Stack.Screen
        name={ROUTES.LANGUAGE_AGENT}
        component={LanguageAgent}
      />
      <Stack.Screen
        name={ROUTES.FAST_SETUP_AGENT}
        component={FastSetupAgent}
      />
      <Stack.Screen
        name={ROUTES.FAST_SETUP_AGENT_TEST}
        component={FastSetupAgentTest}
      />
      <Stack.Screen
        name={ROUTES.ASSIGN_AGENT_NUMBER}
        component={AssignAgentNumber}
      />
      <Stack.Screen name={ROUTES.PAYMENT_SCREEN} component={Payment} />
      <Stack.Screen
        name={ROUTES.PHONE_NUMBER_ASSIGN}
        component={PhoneNumberAssign}
      />
      <Stack.Screen
        name={ROUTES.PHONE_NUMBER_READY}
        component={PhoneNumberReady}
      />
      <Stack.Screen
        name={ROUTES.CARRIER_SELECT}
        component={CarrierSelect}
      />
      <Stack.Screen
        name={ROUTES.CALL_FORWARD_STEPS}
        component={CallForwardSteps}
      />
      <Stack.Screen
        name={ROUTES.PHONE_NUMBER_READY_MODAL}
        component={PhoneNumberReadyModal}
      />
    </Stack.Navigator>
  );
}

export default AuthStack;
