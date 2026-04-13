import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import { ContinueFooter, DevCodeBadge } from '../../components/auth/BusinessPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import BlurModal from '../../components/common/BlurModal';

function BusinessSetupMode({ navigation }) {
  const [isGuidedModalVisible, setGuidedModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <DevCodeBadge />

          <Text style={styles.title}>Set Up Your</Text>
          <Text style={styles.title2}>AI Receptionist</Text>
          <Text style={styles.sub}>Simple. Natural. No prep.</Text>
          <Text style={styles.sub2}>Choose how you would like to get started.</Text>
          <Text style={styles.sub2}>You can always switch it later.</Text>

          <View style={styles.fastCard}>
            <View style={styles.fastTag}><Text style={styles.fastTagText}>FAST SETUP (Recommended)</Text></View>
            <Text style={styles.fastText}>Get AI receptionist live quickly using</Text>
            <Text style={styles.fastText}>your existing business profile.</Text>
          </View>

          <Pressable
            style={styles.guidedCard}
            onPress={() => setGuidedModalVisible(true)}
          >
            <Text style={styles.guidedTitle}>Guided Setup >></Text>
            <Text style={styles.guidedText}>Configure each detail manually for full control.</Text>
          </Pressable>

          <ContinueFooter
            activeIndex={0}
            onPress={() => navigation.navigate(ROUTES.BUSINESS_TYPE)}
          />
        </View>

        <BlurModal
          visible={isGuidedModalVisible}
          onClose={() => setGuidedModalVisible(false)}
          title="Guided setup selected"
          message="We will take you through each business configuration step one-by-one."
          actionLabel="Start Guided Setup"
          onAction={() => {
            setGuidedModalVisible(false);
            navigation.navigate(ROUTES.BUSINESS_TYPE);
          }}
        />
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24 },
  title: {
    marginTop: 26,
    color: colors.primary,
    fontSize: 44,
    lineHeight: 48,
    fontWeight: '800',
  },
  title2: {
    color: colors.textPrimary,
    fontSize: 44,
    lineHeight: 48,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  sub: { marginTop: 8, fontSize: 12, color: '#8A90A0' },
  sub2: { marginTop: 2, fontSize: 12, color: '#8A90A0' },
  fastCard: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#DCCBFF',
    borderRadius: 12,
    backgroundColor: '#F7F2FF',
    padding: 10,
  },
  fastTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  fastTagText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 10,
  },
  fastText: {
    marginTop: 6,
    fontSize: 11,
    color: '#8C6FEA',
  },
  guidedCard: {
    marginTop: 14,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ECEEF4',
  },
  guidedTitle: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 12,
  },
  guidedText: {
    marginTop: 4,
    color: '#8A90A0',
    fontSize: 11,
  },
});

export default BusinessSetupMode;
