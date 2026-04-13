import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppIcon from '../../components/common/AppIcon';
import colors from '../../theme/colors';

function EditBusinessDetails({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => navigation.goBack()}>
            <AppIcon name="chevron-left" size={18} color="#111827" />
          </Pressable>
          <Text style={styles.headerTitle}>Edit Business Details</Text>
        </View>

        {/* This form layout is kept flat and label-driven so backend field mapping stays straightforward. */}
        <View style={styles.formCard}>
          <Text style={styles.label}>Business Category</Text>
          <TextInput style={styles.input} value="Plumber" editable={false} />

          <Text style={styles.label}>Business Info</Text>
          <TextInput style={styles.input} value="Business name as it appears on Google" editable={false} />

          <Text style={styles.label}>Website (URL)</Text>
          <View style={styles.rowInputWrap}>
            <TextInput style={styles.rowInput} value="https://designers.us" editable={false} />
            <AppIcon name="check" size={15} color="#16A34A" />
          </View>

          <Text style={styles.hint}>I do not have business website</Text>

          <Text style={styles.label}>Business Name</Text>
          <TextInput style={styles.input} placeholder="Your Business Name" placeholderTextColor="#A0A7B6" />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput style={styles.input} placeholder="8880 7777 888" placeholderTextColor="#A0A7B6" />

          <Text style={styles.label}>Address</Text>
          <TextInput style={styles.input} placeholder="Your Business Location" placeholderTextColor="#A0A7B6" />

          <Text style={styles.label}>Business Email</Text>
          <TextInput style={styles.input} placeholder="Business Email Address" placeholderTextColor="#A0A7B6" />
        </View>

        <Pressable style={styles.saveBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.saveText}>Save</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 22,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    marginLeft: 8,
    color: '#252B39',
    fontSize: 16,
    fontWeight: '800',
  },
  formCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    backgroundColor: '#FFFFFF',
    padding: 10,
  },
  label: {
    marginTop: 7,
    marginBottom: 5,
    color: '#2D3341',
    fontSize: 11,
    fontWeight: '700',
  },
  input: {
    height: 38,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 8,
    paddingHorizontal: 10,
    color: '#1F2430',
    fontSize: 11,
    backgroundColor: '#FFFFFF',
  },
  rowInputWrap: {
    height: 38,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 8,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  rowInput: {
    flex: 1,
    color: '#1F2430',
    fontSize: 11,
  },
  hint: {
    marginTop: 4,
    color: '#A0A7B6',
    fontSize: 9,
  },
  saveBtn: {
    marginTop: 12,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});

export default EditBusinessDetails;
