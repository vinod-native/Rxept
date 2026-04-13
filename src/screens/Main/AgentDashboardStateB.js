import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import DashboardOverview from '../../components/main/DashboardOverview';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function AgentDashboardStateB({ navigation }) {
  const [visible, setVisible] = React.useState(true);

  const menuItems = [
    'Test Agent',
    'Call Routing',
    'Connect Calendar',
    'Agent Schedule',
    'Knowledge Base',
    'Voice & Language',
    'Widget Install',
    'Business Details',
    'Create New Agent',
  ];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <DashboardOverview
          onOpenStateB={() => setVisible(true)}
          onOpenRecommended={() => navigation.navigate(ROUTES.POST_USAGE_PROMPT)}
        />
      </ScrollView>

      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={10} reducedTransparencyFallbackColor="rgba(0,0,0,0.5)" />

          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>More Setting</Text>
            <View style={styles.grid}>
              {menuItems.map(item => (
                <Pressable
                  key={item}
                  style={styles.gridItem}
                  onPress={() => {
                    if (item === 'Test Agent') {
                      setVisible(false);
                      navigation.navigate(ROUTES.NUDGE_30_DAY_TRIAL);
                    }
                    if (item === 'Call Routing') {
                      setVisible(false);
                      navigation.navigate(ROUTES.AGENT_DETAILS_ASSIGN_NUMBER);
                    }
                    if (item === 'Business Details') {
                      setVisible(false);
                      navigation.navigate(ROUTES.EDIT_BUSINESS_DETAILS_MAIN);
                    }
                    if (item === 'Create New Agent') {
                      setVisible(false);
                      navigation.navigate(ROUTES.STATE_B_MEET_SOFIA);
                    }
                  }}
                >
                  <View style={styles.iconWrap}>
                    <AppIcon name="settings" size={13} color={colors.primary} />
                  </View>
                  <Text style={styles.gridText}>{item}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable style={styles.closeWrap} onPress={() => setVisible(false)}>
              <AppIcon name="x" size={14} color="#111827" />
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E7E9EF',
    padding: 14,
  },
  sheetTitle: {
    textAlign: 'center',
    color: '#252B39',
    fontSize: 15,
    fontWeight: '800',
  },
  grid: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '31%',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EFE9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridText: {
    marginTop: 4,
    textAlign: 'center',
    color: '#5B6478',
    fontSize: 10,
  },
  closeWrap: {
    marginTop: 8,
    alignSelf: 'center',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F2F4F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AgentDashboardStateB;
