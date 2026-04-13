import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from '../common/AppIcon';
import colors from '../../theme/colors';

export function SectionHeading({ title, subtitle, rightAction, onRightPress }) {
  return (
    <View style={styles.headingRow}>
      <View style={styles.flexOne}>
        <Text style={styles.headingTitle}>{title}</Text>
        {!!subtitle && <Text style={styles.headingSubtitle}>{subtitle}</Text>}
      </View>

      {!!rightAction && (
        <Pressable onPress={onRightPress} style={styles.rightPill}>
          <Text style={styles.rightPillText}>{rightAction}</Text>
        </Pressable>
      )}
    </View>
  );
}

export function GlassCard({ children, style }) {
  // Single card primitive keeps border, radius, and background identical across dashboard blocks.
  return <View style={[styles.card, style]}>{children}</View>;
}

export function AgentTile({ name, number, tag = 'Verified', active = true }) {
  return (
    <GlassCard style={styles.agentCard}>
      <View style={styles.avatarWrap}>
        <AppIcon name="user" size={18} color={colors.primary} />
      </View>

      <View style={styles.flexOne}>
        <Text style={styles.agentName}>{name}</Text>
        <Text style={styles.agentNumber}>{number}</Text>
      </View>

      <View style={[styles.tag, !active && styles.tagMuted]}>
        <Text style={[styles.tagText, !active && styles.tagTextMuted]}>{tag}</Text>
      </View>
    </GlassCard>
  );
}

export function KpiTile({ label, value, color }) {
  return (
    <View style={[styles.kpiTile, { backgroundColor: color }]}> 
      <Text style={styles.kpiValue}>{value}</Text>
      <Text style={styles.kpiLabel}>{label}</Text>
    </View>
  );
}

export function ProviderRow({ icon, name, status, onAction }) {
  // Provider row is shared for all calendar sources so connect/disconnect state stays consistent.
  return (
    <View style={styles.providerRow}>
      <View style={styles.providerLeft}>
        <AppIcon name={icon} size={16} color={status === 'connected' ? '#16A34A' : '#64748B'} />
        <Text style={styles.providerName}>{name}</Text>
      </View>

      <Pressable
        onPress={onAction}
        style={[
          styles.providerBtn,
          status === 'connected' ? styles.connectedBtn : styles.disconnectedBtn,
        ]}
      >
        <Text
          style={[
            styles.providerBtnText,
            status === 'connected' ? styles.connectedBtnText : styles.disconnectedBtnText,
          ]}
        >
          {status === 'connected' ? 'Connected' : 'Disconnect'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  headingTitle: {
    color: '#252B39',
    fontSize: 22,
    fontWeight: '800',
  },
  headingSubtitle: {
    marginTop: 2,
    color: '#8A90A0',
    fontSize: 11,
  },
  rightPill: {
    height: 28,
    borderRadius: 999,
    paddingHorizontal: 12,
    backgroundColor: '#EFE9FF',
    justifyContent: 'center',
  },
  rightPillText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 11,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    padding: 10,
  },
  agentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F2ECFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  agentName: {
    color: '#1F2430',
    fontWeight: '700',
    fontSize: 12,
  },
  agentNumber: {
    color: colors.primary,
    fontSize: 11,
    marginTop: 1,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#EAFBF0',
  },
  tagMuted: {
    backgroundColor: '#F2F4FA',
  },
  tagText: {
    color: '#15803D',
    fontSize: 10,
    fontWeight: '700',
  },
  tagTextMuted: {
    color: '#7B8394',
  },
  kpiTile: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 8,
    marginRight: 8,
  },
  kpiValue: {
    color: '#1F2430',
    fontSize: 17,
    fontWeight: '800',
  },
  kpiLabel: {
    marginTop: 2,
    color: '#60697C',
    fontSize: 10,
  },
  providerRow: {
    height: 44,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  providerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  providerName: {
    marginLeft: 7,
    color: '#252B39',
    fontSize: 12,
    fontWeight: '600',
  },
  providerBtn: {
    height: 24,
    borderRadius: 999,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectedBtn: {
    backgroundColor: '#EAFBF0',
  },
  disconnectedBtn: {
    backgroundColor: '#FFF1F2',
  },
  providerBtnText: {
    fontSize: 10,
    fontWeight: '700',
  },
  connectedBtnText: {
    color: '#15803D',
  },
  disconnectedBtnText: {
    color: '#DC2626',
  },
});
