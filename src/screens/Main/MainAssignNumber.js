import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';

function MainAssignNumber({ navigation }) {
  const items = ['Payment process before activation', '24/7 call answering'];

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>Get a Business</Text>
        <Text style={styles.title}>Phone Number</Text>
        <Text style={styles.subtitle}>This number lets your AI receptionist answer real customer calls.</Text>

        <Text style={styles.price}>$5/month</Text>
        <Text style={styles.priceTag}>Pay monthly for phone number.</Text>

        <View style={styles.listWrap}>
          {items.map(item => (
            <Text key={item} style={styles.listItem}>• {item}</Text>
          ))}
        </View>

        <PrimaryCta label="Assign Number" onPress={() => navigation.navigate(ROUTES.MAIN_PAYMENT_SCREEN)} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 14 },
  title: { color: '#252B39', fontSize: 30, lineHeight: 33, fontWeight: '800' },
  subtitle: { marginTop: 6, color: '#6F778A', fontSize: 11, lineHeight: 15 },
  price: { marginTop: 18, color: '#252B39', fontSize: 23, fontWeight: '800' },
  priceTag: { marginTop: 4, color: '#9BA2B1', fontSize: 10 },
  listWrap: { marginTop: 12 },
  listItem: { marginBottom: 7, color: '#5B6478', fontSize: 10 },
  cta: { marginTop: 'auto', marginBottom: 20 },
});

export default MainAssignNumber;
