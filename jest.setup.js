/* global jest */
// AsyncStorage مكتبة native، فبنستبدلها بنسخة جاهزة للاختبارات
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Firebase Auth كمان native: نسخة وهمية بنتحكم فيها
jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({ currentUser: { uid: 'test-user' } })),
  // "ما في حدا مسجّل دخول"
  onAuthStateChanged: jest.fn((auth, callback) => {
    callback(null);
    return jest.fn();
  }),
  signInWithEmailAndPassword: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(() => Promise.resolve()),
}));
// SafeAreaProvider بتستنى قياسات من الجهاز الحقيقي، وبالاختبار ما في جهاز
// فبنستخدم النسخة الوهمية الجاهزة اللي بتعطي قياسات ثابتة
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);