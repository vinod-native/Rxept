import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View } from 'react-native';
import { AuthBackground } from '../../components/auth/AuthPrimitives';
import { ContinueFooter, DevCodeBadge, SectionTitle } from '../../components/auth/BusinessPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function EditBusiness({ navigation }) {
  const [website, setWebsite] = useState('https://designers.ai');
  const [name, setName] = useState('Your Business Name');
  const [phone, setPhone] = useState('Phone Number');
  const [address, setAddress] = useState('Your Business Location');
  const [email, setEmail] = useState('Business Email Address');

  return (
    <SafeAreaView style={styles.safeArea}>
      <AuthBackground>
        <View style={styles.inner}>
          <DevCodeBadge />
          <SectionTitle
            title="Your Business Details"
            subtitle="Verify or update your business details used for your AI receptionist."
          />

          <View style={styles.formWrap}>
            <TextInput style={styles.input} value={website} onChangeText={setWebsite} />
            <TextInput style={styles.input} value={name} onChangeText={setName} />
            <TextInput style={styles.input} value={phone} onChangeText={setPhone} />
            <TextInput style={styles.input} value={address} onChangeText={setAddress} />
            <TextInput style={styles.input} value={email} onChangeText={setEmail} />
          </View>

          <ContinueFooter
            activeIndex={1}
            onPress={() => navigation.navigate(ROUTES.LANGUAGE_AGENT)}
          />
        </View>
      </AuthBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24 },
  formWrap: {
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7E8EE',
    backgroundColor: '#FFFFFF',
    padding: 10,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ECEEF4',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 8,
    color: '#222834',
    fontSize: 12,
  },
});

export default EditBusiness;
