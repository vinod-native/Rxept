import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import DashboardOverview from '../../components/main/DashboardOverview';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function AgentDetailsAssignNumber({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <DashboardOverview
          onOpenStateB={() => navigation.navigate(ROUTES.STATE_B_MEET_SOFIA)}
          onOpenRecommended={() => navigation.navigate(ROUTES.POST_USAGE_PROMPT)}
        />

        <Pressable style={styles.assignBtn} onPress={() => navigation.navigate(ROUTES.MAIN_ASSIGN_NUMBER)}>
          <Text style={styles.assignText}>Assign Number</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },
  assignBtn: {
    marginTop: 10,
    alignSelf: 'flex-start',
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: colors.primary,
    justifyContent: 'center',
  },
  assignText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
});

export default AgentDetailsAssignNumber;
