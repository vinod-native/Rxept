import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import { ContactsHero, ContactsSearchRow, ContactsSegment, SettingRow } from '../../components/contacts/ContactPrimitives';

function ContactsBlockedEmpty({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHero title="Contacts" onPrimaryAction={() => navigation.goBack()} primaryIcon="more-horizontal" />
        <ContactsSegment items={[{ key: 'all', label: 'All Contacts' }, { key: 'blocked', label: 'Blocked' }]} activeKey="blocked" />
        <SettingRow label="Auto Spam Blocking" hasSwitch switchValue />
        <ContactsSearchRow placeholder="Search blocked numbers" actionLabel="All" />

        <View style={styles.emptyWrap}>
          <AppIcon name="slash" size={26} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>No blocked numbers</Text>
          <Text style={styles.emptyText}>Your spam filter keeps this list updated automatically.</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 30 },
  emptyWrap: { marginTop: 40, alignItems: 'center' },
  emptyTitle: { marginTop: 10, color: '#252B39', fontSize: 12, fontWeight: '700' },
  emptyText: { marginTop: 4, color: '#8A90A0', fontSize: 10, textAlign: 'center' },
});

export default ContactsBlockedEmpty;
