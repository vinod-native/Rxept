import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import AppHeader from '../../components/common/AppHeader';
import AppButton from '../../components/common/AppButton';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import ROUTES from '../../navigation/routeNames';

function Profile({ navigation }) {
  return (
    <ScreenContainer>
      <View style={styles.wrapper}>
        <AppHeader title="Profile" subtitle="Manage personal details and preferences" />

        <View style={styles.card}>
          <Text style={styles.name}>Kulbir Singh</Text>
          <Text style={styles.email}>kulbir@example.com</Text>
        </View>

        <AppButton
          title="Sign Out"
          type="secondary"
          onPress={() => navigation.replace(ROUTES.AUTH_STACK)}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.section,
  },
  card: {
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    marginBottom: spacing.md,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  email: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: spacing.xs,
  },
});

export default Profile;
