import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { ContactField, ContactsHeader } from '../../components/contacts/ContactPrimitives';
import colors from '../../theme/colors';

function ContactsEditForm({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHeader title="Edit Contact" onBack={() => navigation.goBack()} />
        <ContactField label="Name" placeholder="Contact name" value="Richard Miller" />
        <ContactField label="Phone Number" placeholder="+1 415 555 0002" value="+1 813 453-4584" />
        <ContactField label="Email" placeholder="richard@email.com" value="richard@email.com" />
        <ContactField label="Category" placeholder="Family" value="Family" rightIcon="chevron-down" helper="Use categories to power routing rules and priority handling." />

        <View style={styles.footerRow}>
          <Pressable style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
          <Pressable style={styles.saveBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.saveText}>Save Changes</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 },
  footerRow: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between' },
  cancelBtn: { flex: 1, height: 38, marginRight: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E1E4EC', alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: '#61697B', fontSize: 11, fontWeight: '700' },
  saveBtn: { flex: 1, height: 38, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  saveText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
});

export default ContactsEditForm;
