import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../../theme/colors';

function TabIcon({ label, focused }) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.dot, focused && styles.dotFocused]} />
      <Text style={[styles.label, focused && styles.labelFocused]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    marginBottom: 6,
    backgroundColor: colors.tabInactive,
  },
  dotFocused: {
    backgroundColor: colors.primary,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.tabInactive,
  },
  labelFocused: {
    color: colors.primary,
  },
});

export default TabIcon;
