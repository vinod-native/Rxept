import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import { ContactsHeader, ContactsInfoRow, SettingRow } from '../../components/contacts/ContactPrimitives';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';

function ContactsSpamSettings({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHeader title="Agent Spam Setting" onBack={() => navigation.goBack()} />
        <ContactsInfoRow
          label="Select Agent"
          value="Sofia"
          rightSlot={<AppIcon name="chevron-down" size={14} color="#9AA1B3" />}
        />
        <SettingRow label="Agent Spam Blocking" hasSwitch switchValue />
        <SettingRow label="Auto Spam Blocking" hasSwitch switchValue />
        <SettingRow label="Only Unknown Numbers" hasSwitch />
        <SettingRow label="WhatsApp" hasSwitch />
        <SettingRow label="Push Notification" hasSwitch />
        <SettingRow label="Email" hasSwitch />
        <SettingRow label="SMS" hasSwitch />

        <PrimaryCta label="Save Settings" onPress={() => navigation.goBack()} style={styles.cta} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 },
  cta: { marginTop: 10 },
});

export default ContactsSpamSettings;
