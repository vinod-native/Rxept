import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';

function Bookings() {
  return (
    <ScreenContainer>
      <View style={styles.wrapper}>
        <Text style={styles.title}>Contacts moved to the new tab.</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    color: '#252B39',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default Bookings;
