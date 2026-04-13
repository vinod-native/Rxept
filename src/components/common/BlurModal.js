import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import colors from '../../theme/colors';
import AppIcon from './AppIcon';

function BlurModal({ visible, onClose, title, message, actionLabel = 'Continue', onAction }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.root}>
        {/* Blur layer keeps focus on modal content without fully hiding context. */}
        <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={1} reducedTransparencyFallbackColor="rgba(34,34,34,0.35)" />
        {/* Backdrop press closes modal for quick escape behavior on all auth flows. */}
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <AppIcon name="info" size={20} color={colors.primary} />
          </View>

          <Text style={styles.title}>{title}</Text>
          {!!message && <Text style={styles.message}>{message}</Text>}

          <Pressable style={styles.actionBtn} onPress={onAction || onClose}>
            <Text style={styles.actionText}>{actionLabel}</Text>
            <AppIcon name="arrow-right" size={16} color="#FFFFFF" style={styles.actionIcon} />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(25,26,33,0.2)',
  },
  card: {
    width: '100%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8EAF0',
    backgroundColor: '#FFFFFF',
    padding: 18,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFE9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#1E2430',
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
  },
  message: {
    marginTop: 8,
    color: '#6E7381',
    fontSize: 14,
    lineHeight: 20,
  },
  actionBtn: {
    marginTop: 16,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  actionIcon: {
    marginLeft: 8,
  },
});

export default BlurModal;
