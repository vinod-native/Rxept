import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../theme/colors';
import AppIcon from '../common/AppIcon';

export function AuthBackground({ children }) {
  return (
    <View style={styles.page}>
      <View style={[styles.blur, styles.blurTop]} />
      <View style={[styles.blur, styles.blurMiddle]} />
      <View style={[styles.blur, styles.blurBottom]} />
      {children}
    </View>
  );
}

export function RexptLogo({ subtitle = 'The AI Receptionist Service' }) {
  return (
    <View style={styles.logoWrap}>
      <View style={styles.logoRow}>
        <Text style={styles.logoText}>rexpt</Text>
        <View style={styles.logoCam}>
          <AppIcon name="camera" size={16} color="#FFFFFF" />
        </View>
      </View>
      <Text style={styles.logoSub}>{subtitle}</Text>
    </View>
  );
}

export function PrimaryButton({ title, onPress, dark = false }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        dark ? styles.buttonDark : styles.buttonPrimary,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.buttonText}>{title}</Text>
      {/* <AppIcon name="arrow-right" size={16} color="#FFFFFF" style={styles.btnIcon} /> */}
    </Pressable>
  );
}

export function StepDots({ activeIndex, totalSteps = 3 }) {
  return (
    <View style={styles.dotsWrap}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={String(index)}
          style={[
            styles.dot,
            index === activeIndex && styles.dotActive,
          ]}
        >
          {index === activeIndex && (
            <Text style={styles.dotNumber}>{index + 1}</Text>
          )}
        </View>
      ))}
    </View>
  );
}

export function SocialCircle({ label, onPress }) {
  const iconMap = {
    G: { name: 'chrome', color: '#EA4335' },
    f: { name: 'facebook', color: '#1877F2' },
    X: { name: 'twitter', color: '#111827' },
  };

  const icon = iconMap[label] || { name: 'circle', color: '#111827' };

  return (
    <Pressable onPress={onPress} style={styles.socialCircle}>
      <AppIcon name={icon.name} size={20} color={icon.color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  blur: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 120,
    opacity: 0.28,
  },
  blurTop: {
    top: 30,
    right: -35,
    backgroundColor: '#F1F3BC',
  },
  blurMiddle: {
    top: 165,
    left: -44,
    backgroundColor: '#D6F4DE',
  },
  blurBottom: {
    bottom: 165,
    right: -56,
    backgroundColor: '#DCE2FF',
  },
  logoWrap: {
    alignSelf: 'center',
    marginTop: 26,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 58,
    lineHeight: 58,
    fontWeight: '800',
    color: colors.logoBlack,
    letterSpacing: -1,
  },
  logoCam: {
    marginLeft: 8,
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSub: {
    marginTop: 2,
    fontSize: 10,
    color: '#707380',
    alignSelf: 'center',
  },
  button: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',width:"100%"
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonDark: {
    backgroundColor: colors.darkButton,
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  btnIcon: {
    marginLeft: 8,
  },
  dotsWrap: {
    marginTop: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#C8CBD4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    width: 20,
    height: 20,
    borderRadius: 18,
    backgroundColor: colors.primary,
  },
  dotNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  socialCircle: {
    width: 63,
    height: 63,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,borderRadius:20,marginTop:20
  },
});
