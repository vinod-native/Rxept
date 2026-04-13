import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import colors from '../../theme/colors';

function RecommendedPlan({ navigation }) {
  const [visible, setVisible] = React.useState(true);

  const close = () => {
    setVisible(false);
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="light"
            blurAmount={10}
            reducedTransparencyFallbackColor="rgba(0,0,0,0.45)"
          />

          <View style={styles.modalCard}>
            <Text style={styles.title}>Recommended Plan</Text>
            <Text style={styles.subTitle}>A smarter way to handle your call volume</Text>

            <View style={styles.greenInfo}>
              <Text style={styles.greenInfoText}>Based on current usage, your AI receptionist is overworking and may increase costs.</Text>
            </View>

            <Text style={styles.listLine}>1. 24/7 AI coverage will cost: $315</Text>
            <Text style={styles.listLine}>2. Monthly plan saves your cost</Text>
            <Text style={styles.listLine}>3. Includes advanced analytics</Text>

            <Text style={styles.estimate}>Your current pace estimate:</Text>
            <View style={styles.estimateRow}>
              <Text style={styles.oldPrice}>$315</Text>
              <Text style={styles.newPrice}>$79/month</Text>
            </View>

            <View style={styles.planCard}>
              <Text style={styles.planPrice}>$29.9 / month</Text>
              <Text style={styles.planName}>SMB SCALER</Text>
              <Text style={styles.planBullet}>750 minutes / month</Text>
              <Text style={styles.planBullet}>Lower per-minute cost</Text>
              <Text style={styles.planBullet}>Predictable billing</Text>
            </View>

            <Pressable style={styles.actionBtn} onPress={close}>
              <Text style={styles.actionText}>Upgrade to SMB Scaler</Text>
            </Pressable>

            <Pressable style={styles.closeWrap} onPress={close}>
              <AppIcon name="x" size={14} color="#111827" />
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  modalCard: {
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9EBF2',
    padding: 14,
  },
  title: {
    textAlign: 'center',
    color: '#252B39',
    fontSize: 16,
    fontWeight: '800',
  },
  subTitle: {
    marginTop: 6,
    textAlign: 'center',
    color: '#6E7689',
    fontSize: 11,
  },
  greenInfo: {
    marginTop: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C7EDD4',
    backgroundColor: '#EEFAF2',
    padding: 8,
  },
  greenInfoText: {
    color: '#2F7A4C',
    fontSize: 10,
    lineHeight: 14,
  },
  listLine: {
    marginTop: 6,
    color: '#4F586B',
    fontSize: 10,
  },
  estimate: {
    marginTop: 10,
    color: '#7C8498',
    fontSize: 10,
  },
  estimateRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  oldPrice: {
    color: '#9EA4B2',
    fontSize: 12,
    textDecorationLine: 'line-through',
  },
  newPrice: {
    color: '#16A34A',
    fontSize: 12,
    fontWeight: '700',
  },
  planCard: {
    marginTop: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#AAD8FF',
    backgroundColor: '#E9F5FF',
    padding: 10,
  },
  planPrice: {
    color: '#4F5B70',
    fontSize: 10,
    fontWeight: '700',
  },
  planName: {
    marginTop: 3,
    color: '#1E76D0',
    fontSize: 26,
    fontWeight: '800',
  },
  planBullet: {
    marginTop: 4,
    color: '#4C5A70',
    fontSize: 10,
  },
  actionBtn: {
    marginTop: 12,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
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

export default RecommendedPlan;
