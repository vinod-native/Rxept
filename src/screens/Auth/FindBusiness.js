import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import { ContinueFooter, DevCodeBadge, SectionTitle } from '../../components/auth/BusinessPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function FindBusiness({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <DevCodeBadge />
          <SectionTitle
            title="Find your business"
            subtitle="We'll use your public business info to answer calls correctly."
          />

          <View style={styles.pill}>
            <Text style={styles.pillText}>Kindly add point of change what is your profession.</Text>
          </View>

          <Text style={styles.smallHeading}>Business info</Text>
          <Text style={styles.smallCopy}>Your business details as it appears on Google</Text>

          <View style={styles.businessCard}>
            <Text style={styles.bizName}>Brote Tennis Lawn Service</Text>
            <Text style={styles.bizLine}>Near residential area, New York</Text>
          </View>

          <ContinueFooter
            activeIndex={1}
            onPress={() => navigation.navigate(ROUTES.CONFIRM_BUSINESS)}
          />
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24 },
  pill: {
    marginTop: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DFC7FF',
    backgroundColor: '#F6F1FF',
    padding: 8,
  },
  pillText: { color: '#6E4CC9', fontSize: 10, lineHeight: 14 },
  smallHeading: { marginTop: 14, color: colors.textPrimary, fontWeight: '700', fontSize: 12 },
  smallCopy: { marginTop: 3, color: '#8A90A0', fontSize: 10 },
  businessCard: {
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 10,
    padding: 12,
  },
  bizName: { fontSize: 12, color: '#2E3340', fontWeight: '700' },
  bizLine: { marginTop: 4, fontSize: 10, color: '#8690A2' },
});

export default FindBusiness;
