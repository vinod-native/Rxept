import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { PrimaryCta } from '../../components/main/RecommendationPrimitives';
import ROUTES from '../../navigation/routeNames';
import colors from '../../theme/colors';

function MainPayment({ navigation }) {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>PAYMENT</Text>
        <Text style={styles.title}>SCREEN !</Text>

        <PrimaryCta label="Continue" onPress={() => navigation.navigate(ROUTES.MAIN_PHONE_READY)} style={styles.cta} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 18, justifyContent: 'center' },
  title: { textAlign: 'center', color: colors.primary, fontSize: 34, lineHeight: 38, fontWeight: '800' },
  cta: { position: 'absolute', left: 18, right: 18, bottom: 24 },
});

export default MainPayment;
