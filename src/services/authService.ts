import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from '@react-native-firebase/auth';

export let registrationInProgress = false;

export async function registerAccount(email: string, password: string) {
  const auth = getAuth();
  registrationInProgress = true;
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    await signOut(auth);
  } finally {
    registrationInProgress = false;
  }
}

export function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(getAuth(), email, password);
}

export function signOutCurrentUser() {
  return signOut(getAuth());
}

export function authErrorMessage(code?: string) {
  switch (code) {
    case 'auth/invalid-email':
      return 'صيغة الإيميل غير صحيحة';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'الإيميل أو كلمة السر غير صحيحة';
    case 'auth/email-already-in-use':
      return 'هذا الإيميل مسجّل من قبل';
    case 'auth/weak-password':
      return 'كلمة السر ضعيفة، لازم 6 أحرف على الأقل';
    case 'auth/network-request-failed':
      return 'تأكدي من الإنترنت';
    case 'auth/too-many-requests':
      return 'محاولات كثيرة، جرّبي بعد قليل';
    default:
      return 'صار خطأ غير متوقع، جرّبي مرة ثانية';
  }
}
