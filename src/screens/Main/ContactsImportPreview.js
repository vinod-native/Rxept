import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import { BottomSheetCard, ContactItem, ContactsHero } from '../../components/contacts/ContactPrimitives';
import colors from '../../theme/colors';

function ContactsImportPreview({ navigation }) {
  const [visible, setVisible] = React.useState(true);

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHero title="Contacts" onPrimaryAction={() => navigation.goBack()} primaryIcon="more-horizontal" />
      </ScrollView>

      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.modalRoot}>
          <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={10} reducedTransparencyFallbackColor="rgba(0,0,0,0.45)" />
          <BottomSheetCard title="Preview (3)">
            <View style={styles.statsRow}>
              <View style={[styles.statBox, styles.statBoxNew]}><Text style={styles.statValue}>1</Text><Text style={styles.statLabel}>New</Text></View>
              <View style={[styles.statBox, styles.statBoxUpdated]}><Text style={styles.statValue}>1</Text><Text style={styles.statLabel}>Updated</Text></View>
              <View style={[styles.statBox, styles.statBoxLast, styles.statBoxDuplicate]}><Text style={styles.statValue}>2</Text><Text style={styles.statLabel}>Duplicates</Text></View>
            </View>

            <ContactItem name="Richard Miller" phone="+1 813 453-4584" badges={[{ label: 'New', backgroundColor: '#FFF4D8', textColor: '#B76E00' }]} />
            <ContactItem name="Jerry Vick" phone="+1 818 453-4584" badges={[{ label: 'Updated', backgroundColor: '#DDF7F6', textColor: '#0F8B75' }]} />
            <ContactItem name="Alex Johnson" phone="+1 857 543-4311" badges={[{ label: 'Duplicate', backgroundColor: '#F2E8FF', textColor: colors.primary }]} />

            <View style={styles.footerRow}>
              <Pressable style={styles.importBtn} onPress={() => { setVisible(false); navigation.goBack(); }}>
                <Text style={styles.importText}>Import 1 Contact</Text>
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
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  statBox: { flex: 1, height: 42, marginRight: 8, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  statBoxNew: { backgroundColor: '#FFF4D8' },
  statBoxUpdated: { backgroundColor: '#DDF7F6' },
  statBoxDuplicate: { backgroundColor: '#F2E8FF' },
  statBoxLast: { marginRight: 0 },
  statValue: { color: colors.primary, fontSize: 14, fontWeight: '800' },
  statLabel: { color: '#7B8394', fontSize: 9 },
  footerRow: { marginTop: 8 },
  importBtn: { height: 36, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  importText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  closeWrap: { alignSelf: 'center', marginTop: 10, width: 24, height: 24, borderRadius: 12, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
});

export default ContactsImportPreview;
