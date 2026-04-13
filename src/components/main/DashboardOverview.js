import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from '../common/AppIcon';
import { AgentTile, GlassCard, KpiTile, SectionHeading } from './MainPrimitives';
import colors from '../../theme/colors';

function DashboardOverview({ onOpenStateB, onOpenRecommended }) {
  return (
    <>
      {/* Shared dashboard body helps us keep all design versions aligned with one source. */}
      <SectionHeading
        title="Agent Details"
        subtitle="Track AI receptionist status and recent activity."
        rightAction="State B"
        onRightPress={onOpenStateB}
      />

      <View style={styles.planRow}>
        <Pressable style={styles.planPill} onPress={onOpenRecommended}>
          <Text style={styles.planPillText}>Recommended Plan</Text>
        </Pressable>
      </View>

      <AgentTile name="SOFIA" number="+1 (854)-854-8545" tag="Live" />

      <GlassCard style={styles.quickRow}>
        <View style={styles.quickItem}>
          <AppIcon name="phone-call" size={14} color={colors.primary} />
          <Text style={styles.quickText}>Call Routing</Text>
        </View>
        <View style={styles.quickItem}>
          <AppIcon name="calendar" size={14} color={colors.primary} />
          <Text style={styles.quickText}>Connect</Text>
        </View>
        <View style={styles.quickItem}>
          <AppIcon name="bar-chart-2" size={14} color={colors.primary} />
          <Text style={styles.quickText}>Web Stats</Text>
        </View>
      </GlassCard>

      <GlassCard style={styles.analyticsCard}>
        <Text style={styles.analyticsTitle}>Agent Analysis</Text>

        <View style={styles.kpiRow}>
          <KpiTile label="Total Calls" value="78" color="#FFF4D6" />
          <KpiTile label="Avg Call" value="2.30" color="#E8F7FF" />
          <KpiTile label="Bookings" value="15" color="#EEE8FF" />
          <KpiTile label="Minutes" value="1256" color="#FDE8E8" />
        </View>

        <Text style={styles.metricTitle}>120 Call Volume</Text>
        <View style={styles.graphMock}>
          <View style={styles.graphLine} />
        </View>
      </GlassCard>
    </>
  );
}

const styles = StyleSheet.create({
  planRow: {
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  planPill: {
    height: 26,
    borderRadius: 999,
    paddingHorizontal: 10,
    backgroundColor: colors.primary,
    justifyContent: 'center',
  },
  planPillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  quickRow: {
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickItem: {
    alignItems: 'center',
    width: '31%',
  },
  quickText: {
    marginTop: 4,
    color: '#707A8E',
    fontSize: 9,
    textAlign: 'center',
  },
  analyticsCard: {
    marginTop: 6,
  },
  analyticsTitle: {
    color: '#252B39',
    fontSize: 20,
    fontWeight: '800',
  },
  kpiRow: {
    marginTop: 8,
    flexDirection: 'row',
  },
  metricTitle: {
    marginTop: 8,
    color: '#596274',
    fontSize: 11,
    fontWeight: '700',
  },
  graphMock: {
    marginTop: 6,
    height: 64,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    backgroundColor: '#FAFBFF',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  graphLine: {
    height: 2,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
});

export default DashboardOverview;
