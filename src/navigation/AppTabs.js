import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Main/Home';
import Explore from '../screens/Main/Explore';
import ContactsHome from '../screens/Main/ContactsHome';
import Profile from '../screens/Main/Profile';
import ROUTES from './routeNames';
import TabIcon from '../components/navigation/TabIcon';
import colors from '../theme/colors';

const Tab = createBottomTabNavigator();
const baseScreenOptions = {
  headerShown: false,
  tabBarShowLabel: false,
  tabBarStyle: {
    height: 68,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 10,
  },
};

const getTabIcon = label => ({ focused }) => (
  <TabIcon label={label} focused={focused} />
);

function AppTabs() {
  return (
    <Tab.Navigator screenOptions={baseScreenOptions}>
      <Tab.Screen
        name={ROUTES.HOME}
        component={Home}
        options={{ tabBarIcon: getTabIcon(ROUTES.HOME) }}
      />
      <Tab.Screen
        name={ROUTES.EXPLORE}
        component={Explore}
        options={{ tabBarIcon: getTabIcon(ROUTES.EXPLORE) }}
      />
      <Tab.Screen
        name={ROUTES.CONTACTS}
        component={ContactsHome}
        options={{ tabBarIcon: getTabIcon(ROUTES.CONTACTS) }}
      />
      <Tab.Screen
        name={ROUTES.PROFILE}
        component={Profile}
        options={{ tabBarIcon: getTabIcon(ROUTES.PROFILE) }}
      />
    </Tab.Navigator>
  );
}

export default AppTabs;
