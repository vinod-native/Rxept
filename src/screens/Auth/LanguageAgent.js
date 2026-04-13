import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import { ContinueFooter, DevCodeBadge, SectionTitle } from '../../components/auth/BusinessPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function LanguageAgent({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <DevCodeBadge />
          <SectionTitle
            title="Choose how your AI sounds"
            subtitle="We've selected a professional default based on your location."
          />

          <View style={styles.card}>
            <Text style={styles.label}>Language</Text>
            <View style={styles.inputLike}><Text style={styles.inputText}>English - US</Text></View>

            <Text style={[styles.label, styles.mt]}>Agent role</Text>
            <View style={styles.scaleWrap}>
              <Text style={styles.scaleText}>Informal</Text>
              <View style={styles.scaleLine}>
                <View style={styles.scaleKnob} />
              </View>
              <Text style={styles.scaleText}>Qualified</Text>
            </View>
            <Text style={styles.helper}>Adjust your AI receptionist's tone based on how formal or conversational you want responses.</Text>
          </View>

          <ContinueFooter
            activeIndex={1}
            title="Finish >"
            onPress={() => navigation.navigate(ROUTES.FAST_SETUP_AGENT)}
          />
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24 },
  card: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E7E8EE',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  label: {
    color: '#2D3340',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  mt: { marginTop: 12 },
  inputLike: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  inputText: { color: '#2E3340', fontSize: 12 },
  scaleWrap: { flexDirection: 'row', alignItems: 'center' },
  scaleText: { fontSize: 10, color: '#8990A1' },
  scaleLine: {
    flex: 1,
    marginHorizontal: 8,
    height: 4,
    borderRadius: 4,
    backgroundColor: '#E7E8EE',
    justifyContent: 'center',
  },
  scaleKnob: {
    width: 12,
    height: 12,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignSelf: 'center',
  },
  helper: {
    marginTop: 8,
    color: '#8A90A0',
    fontSize: 10,
    lineHeight: 14,
  },
});

export default LanguageAgent;
