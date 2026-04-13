import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../theme/colors';

export function PromptOption({ label, active = false }) {
  return (
    <View style={[styles.promptOption, active && styles.promptOptionActive]}>
      <Text style={[styles.promptOptionText, active && styles.promptOptionTextActive]}>{label}</Text>
      <View style={[styles.radio, active && styles.radioActive]} />
    </View>
  );
}

export function ComparisonBlock({ title, accent, items }) {
  return (
    <View style={styles.comparisonBlock}>
      <Text style={[styles.comparisonTitle, { color: accent }]}>{title}</Text>
      {items.map(item => (
        <Text key={item} style={styles.comparisonItem}>{item}</Text>
      ))}
    </View>
  );
}

export function PrimaryCta({ label, onPress, style }) {
  return (
    <Pressable onPress={onPress} style={[styles.cta, style]}>
      <Text style={styles.ctaText}>{label}</Text>
    </Pressable>
  );
}

export function InfoModalCard({ icon = 'star', title, description, buttonLabel, onButtonPress, footer }) {
  return (
    <View style={styles.infoCard}>
      {/* This card is shared across state-B celebration/announcement modal variants. */}
      <View style={styles.heroIconWrap}>
        <Text style={styles.heroIcon}>★</Text>
      </View>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoDescription}>{description}</Text>
      <PrimaryCta label={buttonLabel} onPress={onButtonPress} style={styles.infoButton} />
      {!!footer && <Text style={styles.infoFooter}>{footer}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  promptOption: {
    height: 28,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E6E8F0',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promptOptionActive: {
    borderColor: colors.primary,
    backgroundColor: '#F6F1FF',
  },
  promptOptionText: {
    color: '#50596D',
    fontSize: 11,
  },
  promptOptionTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  radio: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#B8BECC',
  },
  radioActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  comparisonBlock: {
    marginTop: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    padding: 10,
  },
  comparisonTitle: {
    fontSize: 11,
    fontWeight: '800',
  },
  comparisonItem: {
    marginTop: 5,
    color: '#5E677B',
    fontSize: 10,
    lineHeight: 14,
  },
  cta: {
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  infoCard: {
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9EBF2',
    padding: 16,
  },
  heroIconWrap: {
    alignSelf: 'center',
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFF6CC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  heroIcon: {
    color: '#EAB308',
    fontSize: 28,
    fontWeight: '800',
  },
  infoTitle: {
    textAlign: 'center',
    color: '#252B39',
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '800',
  },
  infoDescription: {
    marginTop: 8,
    textAlign: 'center',
    color: '#6E7689',
    fontSize: 12,
    lineHeight: 17,
  },
  infoButton: {
    marginTop: 14,
  },
  infoFooter: {
    marginTop: 10,
    textAlign: 'center',
    color: '#7B8394',
    fontSize: 10,
  },
});

export default {};
