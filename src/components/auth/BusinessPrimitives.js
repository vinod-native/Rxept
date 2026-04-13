import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../theme/colors';

export function DevCodeBadge() {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{'</>'}</Text>
    </View>
  );
}

export function ContinueFooter({ activeIndex, title = 'Continue >', onPress }) {
  return (
    <View style={styles.footerWrap}>
      <View style={styles.footerRow}>
        <View style={styles.dotRow}>
          {[0, 1].map(index => (
            <View
              key={String(index)}
              style={[styles.dot, activeIndex === index && styles.dotActive]}
            />
          ))}
        </View>

        <Pressable onPress={onPress} style={styles.ctaBtn}>
          <Text style={styles.ctaText}>{title}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function SectionTitle({ title, subtitle }) {
  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-end',
    marginTop: 6,
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#16B364',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
  footerWrap: {
    marginTop: 'auto',
    paddingBottom: 14,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dotRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 4,
    marginRight: 4,
    backgroundColor: '#C7C9D2',
  },
  dotActive: {
    width: 16,
    backgroundColor: colors.primary,
  },
  ctaBtn: {
    height: 28,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    marginTop: 16,
    color: colors.textPrimary,
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 8,
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
});

export default {};
