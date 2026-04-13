import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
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
  SheetActionPill,
} from '../../components/contacts/ContactPrimitives';
import ROUTES from '../../navigation/routeNames';

function ContactsSyncModal({ navigation }) {
  const [visible, setVisible] = React.useState(true);

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHero title="Contacts" onPrimaryAction={() => navigation.goBack()} primaryIcon="more-horizontal" />
        <ContactsSegment items={[{ key: 'all', label: 'All Contacts' }, { key: 'blocked', label: 'Blocked' }]} activeKey="all" />
        <ContactsInfoRow label="Contact Routing" value="Enabled" rightSlot={<View style={styles.liveDot} />} />
        <ContactsSearchRow placeholder="Search by name" actionLabel="Category" />
        <ContactsChipRow items={[{ key: 'family', label: 'Family' }, { key: 'colleague', label: 'Colleague' }, { key: 'customer', label: 'Customer' }]} activeKey="family" />
        <ContactItem name="Richard Miller" phone="+1 813 453-4584" />
        <ContactItem name="Alex Johnson" phone="+1 818 453-4584" />
      </ScrollView>

      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={10} reducedTransparencyFallbackColor="rgba(0,0,0,0.45)" />
          <BottomSheetCard>
            <SheetActionPill icon="refresh-cw" label="Sync Contacts" onPress={() => { setVisible(false); navigation.goBack(); }} />
            <SheetActionPill icon="user-plus" label="Add Contact" onPress={() => { setVisible(false); navigation.navigate(ROUTES.CONTACTS_ADD_FORM); }} />
            <SheetActionPill icon="download" label="Import Contacts" onPress={() => { setVisible(false); navigation.navigate(ROUTES.CONTACTS_IMPORT_MODAL); }} />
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
  liveDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#A855F7' },
  closeWrap: { marginTop: 10, alignSelf: 'center', width: 24, height: 24, borderRadius: 12, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
});

export default ContactsSyncModal;
