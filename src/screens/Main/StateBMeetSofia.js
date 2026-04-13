import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import DashboardOverview from '../../components/main/DashboardOverview';
import { InfoModalCard } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';

function StateBMeetSofia({ navigation }) {
  const [visible, setVisible] = useState(true);

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <DashboardOverview
          onOpenStateB={() => setVisible(true)}
          onOpenRecommended={() => navigation.navigate(ROUTES.POST_USAGE_PROMPT)}
        />
      </View>

      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={10} reducedTransparencyFallbackColor="rgba(0,0,0,0.45)" />
          <View style={styles.modalPad}>
            <InfoModalCard
              title="Meet Sofia!"
              description="Built for your business. She is fully trained and ready to answer calls right now."
              buttonLabel="Call Sofia Now"
              onButtonPress={() => {
                setVisible(false);
                navigation.goBack();
              }}
              footer="Or dial directly: +1 854-854-8545"
            />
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
  content: { flex: 1, paddingHorizontal: 16, paddingTop: 14 },
  modalRoot: { flex: 1, justifyContent: 'center' },
  modalPad: { paddingHorizontal: 20 },
  closeWrap: {
    marginTop: 10,
    alignSelf: 'center',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F2F4F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default StateBMeetSofia;
