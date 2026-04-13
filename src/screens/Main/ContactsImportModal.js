import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import { BottomSheetCard, ContactsHero } from '../../components/contacts/ContactPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function ContactsImportModal({ navigation }) {
  const [visible, setVisible] = React.useState(true);

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHero title="Contacts" onPrimaryAction={() => navigation.navigate(ROUTES.CONTACTS_SYNC_MODAL)} primaryIcon="more-horizontal" />
      </ScrollView>

      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={10} reducedTransparencyFallbackColor="rgba(0,0,0,0.45)" />
          <BottomSheetCard title="Upload Contacts File">
            <View style={styles.uploadBox}>
              <AppIcon name="upload" size={22} color={colors.primary} />
              <Text style={styles.uploadTitle}>Drag & drop or click to upload</Text>
              <Text style={styles.uploadSubtext}>Supports .csv and .vcf files</Text>
            </View>

            <View style={styles.actionRow}>
              <Pressable style={styles.secondaryBtn} onPress={() => { setVisible(false); navigation.goBack(); }}>
                <Text style={styles.secondaryText}>Sample CSV</Text>
              </Pressable>
              <Pressable style={styles.primaryBtn} onPress={() => { setVisible(false); navigation.navigate(ROUTES.CONTACTS_IMPORT_PREVIEW); }}>
                <Text style={styles.primaryText}>Sample VCF</Text>
              </Pressable>
            </View>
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
  content: { paddingHorizontal: 16, paddingTop: 14 },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  uploadBox: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D9DDF0',
    borderStyle: 'dashed',
    backgroundColor: '#FAFBFF',
    paddingVertical: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadTitle: { marginTop: 8, color: '#6E7689', fontSize: 11, fontWeight: '700' },
  uploadSubtext: { marginTop: 4, color: '#A0A7B6', fontSize: 9 },
  actionRow: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between' },
  secondaryBtn: { flex: 1, height: 36, marginRight: 8, borderRadius: 10, borderWidth: 1, borderColor: '#D9DDF0', alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: '#61697B', fontSize: 10, fontWeight: '700' },
  primaryBtn: { flex: 1, height: 36, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  closeWrap: { alignSelf: 'center', marginTop: 10, width: 24, height: 24, borderRadius: 12, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
});

export default ContactsImportModal;
