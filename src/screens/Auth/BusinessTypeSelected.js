import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import { ContinueFooter, DevCodeBadge, SectionTitle } from '../../components/auth/BusinessPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function BusinessTypeSelected({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <DevCodeBadge />
          <SectionTitle
            title="What type of business is this?"
            subtitle="This helps your AI receptionist answer calls more accurately."
          />

          <View style={styles.pillRow}>
            <View style={styles.pill}><Text style={styles.pillText}>Poultry Farm</Text></View>
            <View style={[styles.pill, styles.lightPill]}><Text style={styles.lightPillText}>New</Text></View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Poultry Farms</Text>
          </View>

          <ContinueFooter
            activeIndex={1}
            onPress={() => navigation.navigate(ROUTES.FIND_BUSINESS)}
          />
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24 },
  pillRow: { flexDirection: 'row', marginTop: 14 },
  pill: {
    backgroundColor: '#EEE5FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 8,
  },
  pillText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  lightPill: { backgroundColor: '#F4F5F9' },
  lightPillText: { color: '#8990A1', fontSize: 11, fontWeight: '700' },
  card: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
  },
  cardLabel: { color: '#2E3340', fontSize: 12 },
});

export default BusinessTypeSelected;
