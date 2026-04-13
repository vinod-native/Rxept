import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import {
  ContactStatsRow,
  ContactsHeader,
  ContactsHero,
  ContactsInfoRow,
} from '../../components/contacts/ContactPrimitives';
import ROUTES from '../../navigation/routeNames';

function ContactsSpamOverview({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHero title="Contacts" onPrimaryAction={() => navigation.navigate(ROUTES.CONTACTS_SYNC_MODAL)} />

        <ContactsInfoRow
          label="Select Agent"
          value="Sofia"
          rightSlot={<AppIcon name="chevron-down" size={14} color="#9AA1B3" />}
        />

        <ContactsInfoRow
          label="Agent Spam Setting"
          value="Manage"
          onPress={() => navigation.navigate(ROUTES.CONTACTS_SPAM_SETTINGS)}
          rightSlot={<AppIcon name="chevron-right" size={14} color="#9AA1B3" />}
        />

        <ContactStatsRow
          items={[
            { label: 'Auto Blocked', value: '0', tint: '#FFF4D8' },
            { label: 'Favorite', value: '0', tint: '#DDF7F6' },
            { label: 'Neutral', value: '0', tint: '#F2E8FF' },
          ]}
        />

        <View style={styles.footerSpace} />
        <ContactsHeader title="Spam Overview" onBack={() => navigation.goBack()} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },
  footerSpace: {
    height: 12,
  },
});

export default ContactsSpamOverview;