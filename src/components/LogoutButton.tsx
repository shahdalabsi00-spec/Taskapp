import { Pressable, StyleSheet, Text } from 'react-native';
import { signOutCurrentUser } from '../services/authService';
import { colors } from '../theme/colors';

function LogoutButton() {
  const logout = () =>
    signOutCurrentUser().catch(error =>
      console.warn('Sign out failed', error),
    );

  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={logout}
    >
      <Text style={styles.text}>تسجيل الخروج</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '700',
  },
  button: {
    backgroundColor: colors.dangerSoft,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  pressed: {
    opacity: 0.65,
  },
});

export default LogoutButton;
