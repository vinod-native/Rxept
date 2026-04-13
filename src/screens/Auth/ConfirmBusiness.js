import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import { ContinueFooter, DevCodeBadge, SectionTitle } from '../../components/auth/BusinessPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function ConfirmBusiness({ navigation }) {
  const rows = [
    ['Business Name', 'Designees'],
    ['Phone Number', '88888888880'],
    ['City / Location', '15th floor, full of vibrant store...'],
    ['Business Email', 'hello@designers.com'],
    ['Website', 'designers.com'],
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <DevCodeBadge />
          <SectionTitle
            title="Find your business"
            subtitle="We'll use your public business info to answer calls correctly."
          />

          <View style={styles.confirmCard}>
            <Text style={styles.confirmTitle}>Confirm your business details</Text>
            <Text style={styles.confirmHint}>This info is used to train your AI receptionist.</Text>

            {rows.map(([label, value]) => (
              <View style={styles.infoRow} key={label}>
                <Text style={styles.infoLabel}>{label}</Text>
                <Text style={styles.infoValue}>{value}</Text>
              </View>
            ))}

            <Pressable
              style={styles.looksGoodBtn}
              onPress={() => navigation.navigate(ROUTES.EDIT_BUSINESS)}
            >
              <Text style={styles.looksGoodText}>Looks good</Text>
            </Pressable>
          </View>

          <ContinueFooter activeIndex={1} onPress={() => navigation.navigate(ROUTES.EDIT_BUSINESS)} />
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24 },
  confirmCard: {
    marginTop: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7E8EE',
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  confirmTitle: { fontSize: 13, fontWeight: '700', color: '#1F2430' },
  confirmHint: { marginTop: 3, fontSize: 10, color: '#8A90A0' },
  infoRow: {
    marginTop: 9,
    borderWidth: 1,
    borderColor: '#EFF0F4',
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 8,
  },
  infoLabel: { fontSize: 10, color: '#8C93A2' },
  infoValue: { marginTop: 3, fontSize: 11, color: '#2A3140' },
  looksGoodBtn: {
    marginTop: 10,
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  looksGoodText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});

export default ConfirmBusiness;
