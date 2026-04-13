import React from 'react';
import { StyleSheet, Text } from 'react-native';

function NumberReadyHeader({ number }) {
  return (
    <>
      {/* Shared title/number block reused by both normal and modal-ready screens. */}
      <Text style={styles.title}>Your Agent phone</Text>
      <Text style={styles.title}>number is ready</Text>
      <Text style={styles.number}>{number}</Text>
    </>
  );
}

const styles = StyleSheet.create({
  title: { color: '#252B39', fontSize: 34, lineHeight: 38, fontWeight: '800' },
  number: {
    marginTop: 12,
    height: 46,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    textAlignVertical: 'center',
    paddingVertical: 9,
    paddingHorizontal: 12,
    fontSize: 24,
    color: '#212938',
    fontWeight: '700',
  },
});

export default NumberReadyHeader;
