import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from './AuthPrimitives';
import { ContinueFooter } from './BusinessPrimitives';
import AppIcon from '../common/AppIcon';

function FastSetupAgentBlock({
  testMode = false,
  onPrimaryPress,
  onContinuePress,
  onDashboardPress,
}) {
  return (
    <>
      <Text style={styles.tag}>Fast Setup</Text>

      <Text style={styles.title}>Your AI Receptionist</Text>
      <Text style={styles.title}>is ready to move</Text>
      <Text style={styles.sub}>You can test how it sounds, or make it</Text>
      <Text style={styles.sub}>live by assigning a phone number.</Text>

      <View style={styles.profileRow}>
        <View style={styles.avatarWrap}>
          <AppIcon name="user" size={34} color="#5D2DE1" />
        </View>

        {/* testMode toggles between voice-visual state and test-call action state. */}
        {testMode ? (
          <Pressable style={styles.testWrap} onPress={onDashboardPress}>
            <AppIcon name="phone-call" size={14} color="#9DA3B1" />
            <Text style={styles.testText}>Test Agent</Text>
          </Pressable>
        ) : (
          <View style={styles.voiceWrap}>
            <AppIcon name="bar-chart-2" size={28} color="#5D2DE1" />
          </View>
        )}
      </View>

      {testMode ? (
        <View style={styles.nameRow}>
          <Text style={styles.name}>Sofia</Text>
          <AppIcon name="edit-2" size={14} color="#4B5563" />
        </View>
      ) : (
        <Text style={styles.name}>Sofia</Text>
      )}

      <View style={styles.buttonWrap}>
        <PrimaryButton title="Get Agent Number" onPress={onPrimaryPress} />
      </View>

      {/* Optional dashboard handler lets each screen decide whether this link is interactive. */}
      {onDashboardPress ? (
        <Pressable onPress={onDashboardPress}>
          <Text style={styles.linkText}>Go to Dashboard {'>>'}</Text>
        </Pressable>
      ) : (
        <Text style={styles.linkText}>Go to Dashboard {'>>'}</Text>
      )}

      <ContinueFooter activeIndex={1} title="Continue >" onPress={onContinuePress} />
    </>
  );
}

const styles = StyleSheet.create({
  tag: { color: '#111827', fontSize: 12, fontWeight: '700', marginTop: 6 },
  title: { marginTop: 6, color: '#252B39', fontSize: 34, lineHeight: 38, fontWeight: '800' },
  sub: { marginTop: 4, color: '#8A90A0', fontSize: 12, lineHeight: 16 },
  profileRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarWrap: {
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 1,
    borderColor: '#D9DCEC',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceWrap: {
    width: 110,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#F4F0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  testWrap: { flexDirection: 'row', alignItems: 'center' },
  testText: {
    marginLeft: 5,
    color: '#9DA3B1',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  nameRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: { marginTop: 10, color: '#222A38', fontSize: 36, lineHeight: 40, fontWeight: '800' },
  buttonWrap: { marginTop: 22 },
  linkText: { marginTop: 14, alignSelf: 'center', color: '#B0B5C3', fontSize: 11 },
});

export default FastSetupAgentBlock;
