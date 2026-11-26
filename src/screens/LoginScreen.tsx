import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  authErrorMessage,
  registerAccount,
  signInWithEmail,
} from '../services/authService';
import { colors } from '../theme/colors';

function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (email.trim() === '' || password === '') {
      setError('عبّي الإيميل وكلمة السر');
      return;
    }
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      if (isRegister) {
        await registerAccount(email.trim(), password);
        setIsRegister(false);
        setPassword('');
        setNotice('تم إنشاء الحساب. سجّلي الدخول الآن');
      } else {
        await signInWithEmail(email.trim(), password);
      }
    } catch (caughtError) {
      console.warn('Auth failed', caughtError);
      setError(
        authErrorMessage((caughtError as { code?: string }).code),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>✓</Text>
        </View>
        <Text style={styles.heading}>
          {isRegister ? 'حساب جديد' : 'أهلاً بعودتك'}
        </Text>
        <Text style={styles.subtitle}>
          {isRegister ? 'أنشئي حسابك وابدئي بتنظيم مهامك' : 'سجّلي الدخول لمتابعة مهامك'}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="الإيميل"
          placeholderTextColor={colors.placeholder}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="كلمة السر"
          placeholderTextColor={colors.placeholder}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {error !== '' && <Text style={styles.errorText}>{error}</Text>}
        {notice !== '' && <Text style={styles.successText}>{notice}</Text>}
        {submitting && (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={styles.loader}
          />
        )}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && !submitting && styles.buttonPressed,
            submitting && styles.buttonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.buttonText}>
            {isRegister ? 'إنشاء حساب' : 'دخول'}
          </Text>
        </Pressable>
        <Pressable
          style={styles.linkButton}
          onPress={() => setIsRegister(previous => !previous)}
        >
          <Text style={styles.linkText}>
            {isRegister ? 'عندي حساب، تسجيل دخول' : 'ما عندي حساب، إنشاء حساب'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 3,
  },
  brandMark: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  brandMarkText: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: '800',
  },
  heading: {
    color: colors.text,
    fontSize: 27,
    fontWeight: '800',
    marginBottom: 7,
  },
  subtitle: {
    color: colors.secondaryText,
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    color: colors.text,
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 14,
    width: '100%',
    fontSize: 16,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 13,
    marginTop: 5,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: colors.primaryDark,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  errorText: {
    color: colors.danger,
    backgroundColor: colors.dangerSoft,
    borderRadius: 11,
    padding: 11,
    fontSize: 14,
    marginBottom: 12,
  },
  successText: {
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    borderRadius: 11,
    padding: 11,
    fontSize: 14,
    marginBottom: 12,
  },
  loader: {
    marginVertical: 12,
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  linkText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});

export default LoginScreen;
