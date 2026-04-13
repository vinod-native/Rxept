import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import AuthScreenLayout from '../../components/auth/AuthScreenLayout';
import NumberReadyHeader from '../../components/auth/NumberReadyHeader';
import AppIcon from '../../components/common/AppIcon';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function PhoneNumberReadyModal({ navigation }) {
  const [visible, setVisible] = useState(true);

  const goDashboard = () => {
    setVisible(false);
    navigation.replace(ROUTES.APP_STACK);
  };

  return (
    <AuthScreenLayout>
      <NumberReadyHeader number="+1 345-345-3453" />

      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={10} reducedTransparencyFallbackColor="rgba(0,0,0,0.4)" />

          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>You can finish this later</Text>
            <View style={styles.noWorries}>
              <Text style={styles.noWorriesTitle}>No worries</Text>
              <Text style={styles.noWorriesText}>you can set up call forwarding anytime.</Text>
            </View>

            <Pressable style={styles.dashboardBtn} onPress={goDashboard}>
              <Text style={styles.dashboardText}>Go to Dashboard</Text>
            </Pressable>

            <Pressable onPress={() => setVisible(false)} style={styles.closeWrap}>
              <AppIcon name="x" size={16} color="#111827" />
            </Pressable>
          </View>
        </View>
      </Modal>
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
  },
  sheetTitle: { textAlign: 'center', fontSize: 16, fontWeight: '700', color: '#2A3140' },
  noWorries: {
    marginTop: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F0D299',
    backgroundColor: '#FFF8ED',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  noWorriesTitle: { textAlign: 'center', fontSize: 12, fontWeight: '700', color: '#8E5C1B' },
  noWorriesText: { marginTop: 2, textAlign: 'center', color: '#A97732', fontSize: 11 },
  dashboardBtn: {
    marginTop: 12,
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashboardText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  closeWrap: {
    alignSelf: 'center',
    marginTop: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F7',
  },
});

export default PhoneNumberReadyModal;
