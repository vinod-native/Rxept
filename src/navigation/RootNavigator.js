import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import ROUTES from './routeNames';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const isLoggedIn = false;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <Stack.Screen name={ROUTES.APP_STACK} component={AppStack} />
        ) : (
          <>
            <Stack.Screen name={ROUTES.AUTH_STACK} component={AuthStack} />
            <Stack.Screen name={ROUTES.APP_STACK} component={AppStack} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigator;
