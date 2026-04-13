import React from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import AppIcon from '../common/AppIcon';
import colors from '../../theme/colors';

export function ContactsHeader({ title = 'Contacts', onBack, onPrimaryAction, primaryIcon = 'plus' }) {
  return (
    <View style={styles.headerRow}>
      <View style={styles.headerLeft}>
        {!!onBack && (
          <Pressable onPress={onBack} style={styles.headerIconBtn}>
            <AppIcon name="chevron-left" size={16} color="#111827" />
          </Pressable>
        )}
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {!!onPrimaryAction && (
        <Pressable onPress={onPrimaryAction} style={styles.headerIconBtn}>
          <AppIcon name={primaryIcon} size={15} color="#111827" />
        </Pressable>
      )}
    </View>
  );
}

export function ContactsHero({ title = 'Contacts', onPrimaryAction, primaryIcon = 'plus' }) {
  return (
    <View style={styles.heroWrap}>
      <View style={styles.heroRow}>
        <View>
          <Text style={styles.heroEyebrow}>Contact Center</Text>
          <Text style={styles.heroTitle}>{title}</Text>
        </View>

        {!!onPrimaryAction && (
          <Pressable onPress={onPrimaryAction} style={styles.heroActionBtn}>
            <AppIcon name={primaryIcon} size={16} color="#FFFFFF" />
          </Pressable>
        )}
      </View>
    </View>
  );
}

export function ContactsInfoRow({ label, value, rightSlot, compact = false, onPress }) {
  const Wrapper = onPress ? Pressable : View;

  return (
    <Wrapper onPress={onPress} style={[styles.infoRow, compact && styles.infoRowCompact]}>
      <Text style={styles.infoRowLabel}>{label}</Text>
      <View style={styles.infoRowRight}>
        {!!value && <Text style={styles.infoRowValue}>{value}</Text>}
        {rightSlot}
      </View>
    </Wrapper>
  );
}

export function ContactsSegment({ items, activeKey, onChange }) {
  return (
    <View style={styles.segmentWrap}>
      {items.map(item => (
        <Pressable
          key={item.key}
          onPress={() => onChange?.(item.key)}
          style={[styles.segmentItem, activeKey === item.key && styles.segmentItemActive]}
        >
          <Text style={[styles.segmentText, activeKey === item.key && styles.segmentTextActive]}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function ContactsChipRow({ items, activeKey, onChange }) {
  return (
    <View style={styles.chipsRow}>
      {items.map(item => {
        const isActive = item.key === activeKey;

        return (
          <Pressable
            key={item.key}
            onPress={() => onChange?.(item.key)}
            style={[styles.chipItem, isActive && styles.chipItemActive]}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ContactsSearchRow({ placeholder = 'Search', actionLabel = 'Category' }) {
  return (
    <View style={styles.searchRow}>
      <View style={styles.searchInputWrap}>
        <AppIcon name="search" size={13} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
        />
      </View>
      <Pressable style={styles.filterPill}>
        <Text style={styles.filterPillText}>{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

export function ContactItem({
  name,
  phone,
  tag,
  muted = false,
  onPress,
  badges = [],
  actions = [],
  accentColor,
}) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase();

  return (
    <Pressable onPress={onPress} style={styles.contactRow}>
      <View
        style={[
          styles.avatar,
          muted && styles.avatarMuted,
          accentColor && { backgroundColor: accentColor },
        ]}
      >
        <Text style={[styles.avatarText, muted && styles.avatarTextMuted]}>{initials}</Text>
      </View>
      <View style={styles.contactBody}>
        <Text style={styles.contactName}>{name}</Text>
        <Text style={styles.contactPhone}>{phone}</Text>
        {!!badges.length && (
          <View style={styles.badgesRow}>
            {badges.map(badge => (
              <View
                key={`${name}-${badge.label}`}
                style={[
                  styles.badgePill,
                  badge.backgroundColor ? { backgroundColor: badge.backgroundColor } : null,
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    badge.textColor ? { color: badge.textColor } : null,
                  ]}
                >
                  {badge.label}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
      {!!tag && <Text style={styles.contactTag}>{tag}</Text>}
      {!!actions.length && (
        <View style={styles.contactActions}>
          {actions.map(action => (
            <Pressable key={`${name}-${action.icon}`} onPress={action.onPress} style={styles.actionIconBtn}>
              <AppIcon name={action.icon} size={13} color={action.color || '#9AA1B3'} />
            </Pressable>
          ))}
        </View>
      )}
    </Pressable>
  );
}

export function SettingRow({ label, value, hasSwitch = false, switchValue = false }) {
  return (
    <View style={styles.settingRow}>
      <Text style={styles.settingLabel}>{label}</Text>
      {hasSwitch ? (
        <Switch value={switchValue} trackColor={{ false: '#D1D5DB', true: colors.primary }} />
      ) : (
        <Text style={styles.settingValue}>{value}</Text>
      )}
    </View>
  );
}

export function ContactField({ label, placeholder, multiline = false, rightIcon, value, helper }) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldInputWrap}>
        <TextInput
          style={[styles.fieldInput, multiline && styles.fieldInputMultiline]}
          placeholder={placeholder}
          defaultValue={value}
          placeholderTextColor="#A0A7B6"
          multiline={multiline}
        />
        {!!rightIcon && <AppIcon name={rightIcon} size={14} color={colors.primary} />}
      </View>
      {!!helper && <Text style={styles.fieldHelper}>{helper}</Text>}
    </View>
  );
}

export function ContactStatsRow({ items }) {
  return (
    <View style={styles.statsRow}>
      {items.map((item, index) => (
        <View
          key={item.label}
          style={[styles.statCard, index !== items.length - 1 && styles.statCardGap, item.tint ? { backgroundColor: item.tint } : null]}
        >
          <Text style={styles.statValue}>{item.value}</Text>
          <Text style={styles.statLabel}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

export function SheetActionPill({ icon, label, onPress }) {
  return (
    <Pressable style={styles.sheetActionPill} onPress={onPress}>
      <View style={styles.sheetActionIcon}>
        <AppIcon name={icon} size={13} color={colors.primary} />
      </View>
      <Text style={styles.sheetActionLabel}>{label}</Text>
    </Pressable>
  );
}

export function BottomSheetCard({ title, children, footer }) {
  return (
    <View style={styles.sheetCard}>
      {/* This shared sheet frame keeps contact modals visually aligned across import, sync, and forwarding flows. */}
      {!!title && <Text style={styles.sheetTitle}>{title}</Text>}
      {children}
      {footer}
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    marginLeft: 4,
    color: '#252B39',
    fontSize: 17,
    fontWeight: '800',
  },
  heroWrap: {
    marginBottom: 12,
    borderRadius: 18,
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroEyebrow: {
    color: 'rgba(255,255,255,0.74)',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  heroTitle: {
    marginTop: 3,
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  heroActionBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoRow: {
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEEF5',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoRowCompact: {
    height: 36,
  },
  infoRowLabel: {
    color: '#2C3040',
    fontSize: 11,
    fontWeight: '700',
  },
  infoRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoRowValue: {
    color: '#8A90A0',
    fontSize: 10,
    marginRight: 6,
  },
  segmentWrap: {
    height: 30,
    borderRadius: 999,
    backgroundColor: '#F3F4F8',
    padding: 3,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  segmentItem: {
    flex: 1,
    height: 24,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentItemActive: {
    backgroundColor: colors.primary,
  },
  segmentText: {
    color: '#798194',
    fontSize: 10,
    fontWeight: '700',
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  chipItem: {
    marginRight: 8,
    marginBottom: 8,
    paddingHorizontal: 10,
    height: 26,
    borderRadius: 999,
    backgroundColor: '#F4F5FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipItemActive: {
    backgroundColor: '#F0E8FF',
  },
  chipText: {
    color: '#8A90A0',
    fontSize: 10,
    fontWeight: '700',
  },
  chipTextActive: {
    color: colors.primary,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  searchInputWrap: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    marginLeft: 6,
    color: '#252B39',
    fontSize: 11,
  },
  filterPill: {
    marginLeft: 8,
    height: 36,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  filterPillText: {
    color: '#6B7280',
    fontSize: 10,
    fontWeight: '700',
  },
  contactRow: {
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F2ECFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  avatarMuted: {
    backgroundColor: '#F3F4F8',
  },
  avatarTextMuted: {
    color: '#9CA3AF',
  },
  contactBody: {
    flex: 1,
    marginLeft: 8,
  },
  contactName: {
    color: '#252B39',
    fontSize: 11,
    fontWeight: '700',
  },
  contactPhone: {
    marginTop: 2,
    color: '#8A90A0',
    fontSize: 10,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  badgePill: {
    marginRight: 6,
    marginBottom: 2,
    paddingHorizontal: 6,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#F4F5FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#7E8697',
    fontSize: 8,
    fontWeight: '700',
  },
  contactTag: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '700',
  },
  contactActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIconBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingRow: {
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  settingLabel: {
    color: '#252B39',
    fontSize: 11,
    fontWeight: '600',
  },
  settingValue: {
    color: '#8A90A0',
    fontSize: 10,
  },
  fieldWrap: {
    marginBottom: 8,
  },
  fieldLabel: {
    marginBottom: 4,
    color: '#252B39',
    fontSize: 10,
    fontWeight: '700',
  },
  fieldInputWrap: {
    minHeight: 38,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  fieldInput: {
    flex: 1,
    color: '#252B39',
    fontSize: 11,
    paddingVertical: 8,
  },
  fieldInputMultiline: {
    minHeight: 64,
    textAlignVertical: 'top',
  },
  fieldHelper: {
    marginTop: 4,
    color: '#9AA1B3',
    fontSize: 9,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  statCard: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    backgroundColor: '#F5F3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statCardGap: {
    marginRight: 8,
  },
  statValue: {
    color: '#2B3040',
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    marginTop: 2,
    color: '#8A90A0',
    fontSize: 9,
    fontWeight: '700',
  },
  sheetCard: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E7E9EF',
    padding: 14,
  },
  sheetTitle: {
    textAlign: 'center',
    color: '#252B39',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 10,
  },
  sheetActionPill: {
    height: 46,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEEF5',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sheetActionIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F2ECFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sheetActionLabel: {
    color: '#252B39',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default {};
