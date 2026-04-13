import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import DashboardOverview from '../../components/main/DashboardOverview';
import colors from '../../theme/colors';
import ROUTES from '../../navigation/routeNames';

function Home({ navigation }) {
  const [moreVisible, setMoreVisible] = React.useState(false);

  // Centralized action metadata keeps modal item behavior configurable without changing UI layout code.
  const modalActions = [
    { label: 'Call Strategy', icon: 'phone-call', route: ROUTES.DASHBOARD_STATE_B },
    { label: 'Agent Branding', icon: 'user', route: ROUTES.DASHBOARD_STATE_B },
    { label: 'Connect Calendar', icon: 'calendar', route: ROUTES.EXPLORE },
    { label: 'Widget Install', icon: 'grid', route: ROUTES.NUDGE_VIEW_CALLS },
    { label: 'Business Details', icon: 'briefcase', route: ROUTES.EDIT_BUSINESS_DETAILS_MAIN },
    { label: 'Create New Agent', icon: 'plus-circle', route: ROUTES.POST_CREATE_AGENT_NUDGE },
  ];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <DashboardOverview
          onOpenStateB={() => navigation.navigate(ROUTES.DASHBOARD_STATE_B)}
          onOpenRecommended={() => navigation.navigate(ROUTES.POST_USAGE_PROMPT)}
        />

        <Pressable style={styles.morePill} onPress={() => setMoreVisible(true)}>
          <AppIcon name="more-horizontal" size={15} color="#FFFFFF" />
          <Text style={styles.moreText}>More</Text>
        </Pressable>
      </ScrollView>

      {/* Blur-based modal mirrors the design while preserving context behind the sheet. */}
      <Modal transparent visible={moreVisible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="light"
            blurAmount={10}
            reducedTransparencyFallbackColor="rgba(15,15,15,0.45)"
          />

          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>More Setting</Text>

            <View style={styles.modalGrid}>
              {modalActions.map(item => (
                <Pressable
                  key={item.label}
                  style={styles.modalItem}
                  onPress={() => {
                    setMoreVisible(false);
                    navigation.navigate(item.route);
                  }}
                >
                  <View style={styles.modalIconWrap}>
                    <AppIcon name={item.icon} size={13} color={colors.primary} />
                  </View>
                  <Text style={styles.modalItemText}>{item.label}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable
              style={styles.modalPrimaryBtn}
              onPress={() => {
                setMoreVisible(false);
                navigation.navigate(ROUTES.EXPLORE);
              }}
            >
              <Text style={styles.modalPrimaryText}>Continue</Text>
            </Pressable>

            <Pressable style={styles.modalClose} onPress={() => setMoreVisible(false)}>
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
    paddingBottom: 28,
  },
  morePill: {
    marginTop: 14,
    alignSelf: 'center',
    height: 34,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreText: {
    marginLeft: 6,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  modalSheet: {
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E9EF',
    padding: 14,
  },
  modalTitle: {
    textAlign: 'center',
    color: '#252B39',
    fontSize: 16,
    fontWeight: '800',
  },
  modalGrid: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  modalItem: {
    width: '31%',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EFE9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalItemText: {
    marginTop: 5,
    textAlign: 'center',
    color: '#5B6478',
    fontSize: 10,
  },
  modalPrimaryBtn: {
    marginTop: 6,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalPrimaryText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  modalClose: {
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

export default Home;
