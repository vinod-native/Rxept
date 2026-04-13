import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../theme/colors';

function NudgeBanner({ title, message, primaryLabel, secondaryLabel, onPrimaryPress, onSecondaryPress }) {
  return (
    <View style={styles.banner}>
      {/* A single banner component keeps all dashboard nudges visually consistent. */}
      <Text style={styles.title}>{title}</Text>
      {!!message && <Text style={styles.message}>{message}</Text>}

      <View style={styles.actions}>
        {!!secondaryLabel && (
          <Pressable style={styles.secondaryBtn} onPress={onSecondaryPress}>
            <Text style={styles.secondaryText}>{secondaryLabel}</Text>
          </Pressable>
        )}
        {!!primaryLabel && (
          <Pressable style={styles.primaryBtn} onPress={onPrimaryPress}>
            <Text style={styles.primaryText}>{primaryLabel}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0D79E',
    backgroundColor: '#FFF8E8',
    padding: 10,
  },
  title: {
    color: '#6B4B12',
    fontSize: 11,
    fontWeight: '700',
  },
  message: {
    marginTop: 4,
    color: '#8B6B37',
    fontSize: 10,
    lineHeight: 14,
  },
  actions: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  secondaryBtn: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D5D9E3',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  secondaryText: {
    color: '#4E5567',
    fontSize: 10,
    fontWeight: '700',
  },
  primaryBtn: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
});

export default NudgeBanner;
