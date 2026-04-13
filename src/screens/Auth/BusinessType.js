import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import AppIcon from '../../components/common/AppIcon';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';
import typography from '../../theme/typography';

function BusinessType({ navigation }) {
  const [query, setQuery] = useState('');
  const categories = [
    'Roofing Business',
    'Plumbing & Heating',
    'HVAC - Cooling & Heating',
    'Restaurant',
    'Boutique Hotel',
    'Lodge',
    'Real Estate Brokerage',
    'Dental Clinic',
    'Law Firm',
    'Insurance Agency',
    'Salon & Spa',
    'Auto Repair Shop',
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return categories;
    }
    return categories.filter(item => item.toLowerCase().includes(q));
  }, [query]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <View style={styles.headerWrap}>
            <Text style={styles.title}>What type of</Text>
            <Text style={styles.titleBold}>business is this?</Text>
            <Text style={styles.subtitle}>
              This helps your AI receptionist{'\n'}
              <Text style={styles.subtitleBold}>answer calls</Text> more accurately.
            </Text>
          </View>

          <View style={styles.searchWrap}>
            <AppIcon name="search" size={24} color="#8090B5" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search your business category"
              placeholderTextColor="#8090B5"
              value={query}
              onChangeText={setQuery}
            />
          </View>

          <View style={styles.listWrap}>
            <FlatList
              data={filtered}
              keyExtractor={item => item}
              showsVerticalScrollIndicator
              contentContainerStyle={styles.listContent}
              renderItem={({ item, index }) => (
                <View style={[styles.row, index === filtered.length - 1 && styles.lastRow]}>
                  <Text style={styles.rowText}>{item}</Text>
                </View>
              )}
            />
          </View>

          <View style={styles.tipRow}>
            <AppIcon name="zap" size={18} color="#F3C230" />
            <Text style={styles.tipLabel}>Tip: </Text>
            <Text style={styles.tipText}>You can update this later</Text>
          </View>

          <View style={styles.footerRow}>
            <View style={styles.dotRow}>
              <View style={[styles.dot, styles.dotActive]}>
                <Text style={styles.dotNumber}>1</Text>
              </View>
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>

            <Pressable
              onPress={() => navigation.navigate(ROUTES.BUSINESS_TYPE_SELECTED)}
              style={({ pressed }) => [styles.ctaBtn, pressed && styles.ctaPressed]}
            >
              <Text style={styles.ctaText}>Continue</Text>
              <AppIcon name="arrow-right" size={26} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
  },
  headerWrap: {
    marginTop: 56,
    alignItems: 'center',
  },
  title: {
    color: '#262833',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 40,
    lineHeight: 38,
  },
  titleBold: {
    color: '#262833',
    fontFamily: typography.fontFamilies.black,
    fontSize: 40,
    lineHeight: 38,
    fontWeight: '900',
  },
  subtitle: {
    marginTop: 14,
    textAlign: 'center',
    color: '#6B6B80',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  subtitleBold: {
    color: '#05060A',
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '700',
  },
  searchWrap: {
    marginTop: 22,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#ECEFF7',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: '#334155',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 17,
  },
  listWrap: {
    marginTop: 16,
    flex: 1,
    borderRadius: 10,
    // borderWidth: 1,
    borderColor: '#D3D3D3',
    backgroundColor: 'transparent',
  },
  listContent: {
    paddingBottom: 8,
  },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: '#C9C9C9',
    paddingHorizontal: 22,
    paddingVertical: 22,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowText: {
    fontFamily: typography.fontFamilies.regular,
    fontSize: 12,
    color: '#2C2F3A',
  },
  tipRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipLabel: {
    marginLeft: 8,
    color: '#20232E',
    fontFamily: typography.fontFamilies.semibold,
    fontSize: 12,
    fontWeight: '400',
  },
  tipText: {
    color: '#6E6E74',
    fontFamily: typography.fontFamilies.regular,
    fontSize: 12,
  },
  footerRow: {
    marginTop: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#A8A9AD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  dotNumber: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '700',
    fontSize: 15,
    lineHeight: 18,
  },
  ctaBtn: {
    height: 50,
    minWidth: 200,
    borderRadius: 29,
    backgroundColor: colors.primary,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ctaPressed: {
    opacity: 0.92,
  },
  ctaText: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamilies.bold,
    fontWeight: '700',
    fontSize: 19,
    lineHeight: 24,
  },
});

export default BusinessType;
