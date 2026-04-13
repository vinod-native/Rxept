import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { ContactField, ContactsHeader } from '../../components/contacts/ContactPrimitives';
import colors from '../../theme/colors';

function ContactsAddForm({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ContactsHeader title="Add Contact" onBack={() => navigation.goBack()} />
        <ContactField label="Name" placeholder="New Name" />
        <ContactField label="Phone" placeholder="+1 415 555 0000" />
        <ContactField label="Email" placeholder="xyz@email.com" />
        <ContactField label="Category" placeholder="Others" rightIcon="chevron-down" helper="Choose a category so the AI can prioritize this contact correctly." />

        <View style={styles.footerRow}>
          <Pressable style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
          <Pressable style={styles.saveBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.saveText}>Add Contact</Text>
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

export default ContactsAddForm;
