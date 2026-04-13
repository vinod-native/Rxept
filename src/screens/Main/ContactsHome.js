import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import {
  ContactsChipRow,
  ContactsHero,
  ContactsInfoRow,
  ContactsSearchRow,
  ContactsSegment,
  ContactItem,
} from '../../components/contacts/ContactPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function ContactsHome({ navigation }) {
  const [activeSegment, setActiveSegment] = React.useState('all');
  const [activeCategory, setActiveCategory] = React.useState('family');

  const contacts = [
    {
      name: 'Richard Miller',
      phone: '+1 813 453-4584',
      accentColor: '#E7D9FF',
      badges: [
        { label: 'Family', backgroundColor: '#F6EFFF', textColor: colors.primary },
        { label: 'Important', backgroundColor: '#E3FFF6', textColor: '#0F9B72' },
      ],
    },
    {
      name: 'Alex Johnson',
      phone: '+1 818 453-4584',
      accentColor: '#DDF7F6',
      badges: [{ label: 'Colleague', backgroundColor: '#ECFDF3', textColor: '#1D8F58' }],
    },
    {
      name: 'Jerry M.',
      phone: '+1 857 543-4311',
      accentColor: '#FFF1D9',
      badges: [{ label: 'Customer', backgroundColor: '#FFF4E4', textColor: '#CC7A00' }],
    },
  ];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHero
          title="Contacts"
          onPrimaryAction={() => navigation.navigate(ROUTES.CONTACTS_SYNC_MODAL)}
          primaryIcon="more-horizontal"
        />

        <ContactsSegment
          items={[
            { key: 'all', label: 'All Contacts' },
            { key: 'blocked', label: 'Blocked' },
          ]}
          activeKey={activeSegment}
          onChange={setActiveSegment}
        />

        <ContactsInfoRow
          label="Contact Routing"
          value="Enabled"
          rightSlot={<View style={styles.liveDot} />}
        />

        <ContactsSearchRow placeholder="Search by name" actionLabel="Category" />

        <ContactsChipRow
          items={[
            { key: 'family', label: 'Family' },
            { key: 'colleagues', label: 'Colleagues' },
            { key: 'customer', label: 'Customer' },
            { key: 'vip', label: 'VIP' },
          ]}
          activeKey={activeCategory}
          onChange={setActiveCategory}
        />

        <View style={styles.quickActions}>
          <Pressable style={styles.quickBtn} onPress={() => navigation.navigate(ROUTES.CONTACTS_FORWARD_NUMBER)}>
            <Text style={styles.quickBtnText}>Set Forward Number</Text>
          </Pressable>
          <Pressable style={styles.quickBtn} onPress={() => navigation.navigate(ROUTES.CONTACTS_SPAM_OVERVIEW)}>
            <Text style={styles.quickBtnText}>Agent Spam Setting</Text>
          </Pressable>
        </View>

        {contacts.map(contact => (
          <ContactItem
            key={contact.name}
            name={contact.name}
            phone={contact.phone}
            badges={contact.badges}
            accentColor={contact.accentColor}
            onPress={() => navigation.navigate(ROUTES.CONTACTS_EDIT_FORM)}
            actions={[
              { icon: 'edit-2', onPress: () => navigation.navigate(ROUTES.CONTACTS_EDIT_FORM) },
              { icon: 'trash-2', onPress: () => navigation.navigate(ROUTES.CONTACTS_BLOCKED_EMPTY), color: '#EF4444' },
            ]}
          />
        ))}
      </ScrollView>

      <Pressable style={styles.fab} onPress={() => navigation.navigate(ROUTES.CONTACTS_SYNC_MODAL)}>
        <AppIcon name="plus" size={18} color="#FFFFFF" />
      </Pressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 30,
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#A855F7',
  },
  quickActions: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  quickBtn: {
    flex: 1,
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#F5F2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickBtnText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '700',
  },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 24,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ContactsHome;
