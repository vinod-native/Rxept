import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import {
  GlassCard,
  ProviderRow,
  SectionHeading,
} from '../../components/main/MainPrimitives';
import colors from '../../theme/colors';

function Explore() {
  // Two modal states are separated so users can independently access connect flow and help content.
  const [connectModalVisible, setConnectModalVisible] = React.useState(false);
  const [whyModalVisible, setWhyModalVisible] = React.useState(false);

  return (
    <ScreenContainer>
      <View style={styles.wrapper}>
        <SectionHeading
          title="Connect Calendar"
          subtitle="Sync your calendar to avoid overlap and auto-book correctly."
        />

        <ProviderRow
          icon="calendar"
          name="Google Calendar"
          status="connected"
          onAction={() => setConnectModalVisible(true)}
        />
        <ProviderRow
          icon="smartphone"
          name="iOS URL"
          status="disconnected"
          onAction={() => setConnectModalVisible(true)}
        />
        <ProviderRow
          icon="circle"
          name="Cal.com Web"
          status="connected"
          onAction={() => setWhyModalVisible(true)}
        />

        <TextInput
          style={styles.input}
          placeholder="Please input your url key"
          placeholderTextColor="#9CA3AF"
        />

        <Pressable style={styles.connectBtn} onPress={() => setConnectModalVisible(true)}>
          <Text style={styles.connectBtnText}>Connect Calendar</Text>
        </Pressable>

        <GlassCard style={styles.infoCard}>
          <Pressable style={styles.infoRow} onPress={() => setWhyModalVisible(true)}>
            <Text style={styles.infoLink}>Where to find my Cal.com API key?</Text>
            <AppIcon name="help-circle" size={14} color={colors.primary} />
          </Pressable>

          <Pressable style={styles.infoRow} onPress={() => setConnectModalVisible(true)}>
            <Text style={styles.infoLink}>How to Connect</Text>
            <View style={styles.playWrap}>
              <AppIcon name="play" size={10} color="#FFFFFF" />
            </View>
          </Pressable>
        </GlassCard>

        <Text style={styles.helpText}>Why use Cal.com for customer connection?</Text>
      </View>

      <Modal transparent visible={connectModalVisible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="light"
            blurAmount={10}
            reducedTransparencyFallbackColor="rgba(0,0,0,0.45)"
          />
          <GlassCard style={styles.modalCard}>
            <Text style={styles.modalTitle}>Connect Google Calendar</Text>
            <Text style={styles.modalSub}>Connect your Google Calendar in 1 click and keep AI bookings accurate.</Text>

            <View style={styles.modalIconCircle}>
              <AppIcon name="calendar" size={24} color={colors.primary} />
            </View>

            <Pressable style={styles.modalAction} onPress={() => setConnectModalVisible(false)}>
              <Text style={styles.modalActionText}>Continue With Google Calendar</Text>
            </Pressable>

            <Pressable style={styles.modalClose} onPress={() => setConnectModalVisible(false)}>
              <AppIcon name="x" size={14} color="#111827" />
            </Pressable>
          </GlassCard>
        </View>
      </Modal>

      <Modal transparent visible={whyModalVisible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="light"
            blurAmount={10}
            reducedTransparencyFallbackColor="rgba(0,0,0,0.45)"
          />
          <GlassCard style={styles.modalCard}>
            <Text style={styles.modalTitle}>Why use Cal.com</Text>
            <Text style={styles.whyPoint}>1. It keeps bookings in one place for your team.</Text>
            <Text style={styles.whyPoint}>2. It prevents overlapping appointments automatically.</Text>
            <Text style={styles.whyPoint}>3. It sends reminders and follow-ups without manual effort.</Text>
            <Text style={styles.whyPoint}>4. It works with AI receptionist workflows.</Text>

            <Pressable style={styles.modalClose} onPress={() => setWhyModalVisible(false)}>
              <AppIcon name="x" size={14} color="#111827" />
            </Pressable>
          </GlassCard>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  input: {
    marginTop: 8,
    height: 40,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    color: '#1F2430',
    fontSize: 12,
  },
  connectBtn: {
    marginTop: 10,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  infoCard: {
    marginTop: 10,
  },
  infoRow: {
    height: 38,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLink: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  playWrap: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpText: {
    marginTop: 6,
    color: '#9CA3AF',
    fontSize: 10,
    textAlign: 'center',
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  modalCard: {
    padding: 14,
  },
  modalTitle: {
    textAlign: 'center',
    color: '#252B39',
    fontSize: 16,
    fontWeight: '800',
  },
  modalSub: {
    marginTop: 6,
    textAlign: 'center',
    color: '#7C8598',
    fontSize: 11,
    lineHeight: 15,
  },
  modalIconCircle: {
    marginTop: 10,
    alignSelf: 'center',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#EFE9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalAction: {
    marginTop: 12,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalActionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  whyPoint: {
    marginTop: 6,
    color: '#5F6678',
    fontSize: 11,
    lineHeight: 15,
  },
  modalClose: {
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

export default Explore;
