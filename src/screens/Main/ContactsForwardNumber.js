import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import {
  BottomSheetCard,
  ContactItem,
  ContactsChipRow,
  ContactsHero,
  ContactsInfoRow,
  ContactsSearchRow,
  ContactsSegment,
} from '../../components/contacts/ContactPrimitives';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function ContactsForwardNumber({ navigation }) {
  const [visible, setVisible] = React.useState(true);
  const contacts = [
    { name: 'Richard Miller', phone: '+1 813 453-4584', badges: [{ label: 'Family', backgroundColor: '#F6EFFF', textColor: colors.primary }] },
    { name: 'Alex Johnson', phone: '+1 818 453-4584', badges: [{ label: 'Colleague', backgroundColor: '#ECFDF3', textColor: '#1D8F58' }] },
    { name: 'Jerry M.', phone: '+1 857 543-4311', badges: [{ label: 'Customer', backgroundColor: '#FFF4E4', textColor: '#CC7A00' }] },
  ];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHero title="Contacts" onPrimaryAction={() => navigation.navigate(ROUTES.CONTACTS_SYNC_MODAL)} primaryIcon="more-horizontal" />
        <ContactsSegment items={[{ key: 'all', label: 'All Contacts' }, { key: 'blocked', label: 'Blocked' }]} activeKey="all" />
        <ContactsInfoRow label="Contact Routing" value="Enabled" rightSlot={<View style={styles.liveDot} />} />
        <ContactsSearchRow placeholder="Search by name" actionLabel="Category" />
        <ContactsChipRow items={[{ key: 'family', label: 'Family' }, { key: 'colleague', label: 'Colleague' }, { key: 'customer', label: 'Customer' }]} activeKey="family" />
        {contacts.map(contact => <ContactItem key={contact.name} name={contact.name} phone={contact.phone} badges={contact.badges} />)}
      </ScrollView>

      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={10} reducedTransparencyFallbackColor="rgba(0,0,0,0.45)" />
          <BottomSheetCard
            title="Set Forward Number"
            footer={
              <View style={styles.footerRow}>
                <PrimaryCta label="Save & Enable" onPress={() => { setVisible(false); navigation.goBack(); }} style={styles.saveBtn} />
              </View>
            }
          >
            <Text style={styles.helperTop}>Set the phone number used when this contact needs manual forwarding.</Text>
            <View style={styles.numberField}>
              <Text style={styles.numberFieldText}>+1 415 555 1234</Text>
              <AppIcon name="copy" size={14} color="#9CA3AF" />
            </View>
            <Text style={styles.helper}>Only visible to your team. Calls will still land on the AI line first.</Text>
          </BottomSheetCard>

          <Pressable style={styles.closeWrap} onPress={() => { setVisible(false); navigation.goBack(); }}>
            <AppIcon name="x" size={14} color="#FFFFFF" />
          </Pressable>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 30 },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#A855F7',
  },
  helperTop: { marginBottom: 8, color: '#8A90A0', fontSize: 10, textAlign: 'center' },
  numberField: {
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  numberFieldText: { color: '#252B39', fontSize: 11 },
  helper: { marginTop: 6, color: '#8A90A0', fontSize: 10 },
  footerRow: { marginTop: 12 },
  saveBtn: { height: 38 },
  closeWrap: {
    alignSelf: 'center',
    marginTop: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ContactsForwardNumber;
