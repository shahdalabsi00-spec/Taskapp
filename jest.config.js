module.exports = {
  preset: '@react-native/jest-preset',
  // بيشغّل ملف jest.setup.js قبل الاختبارات (اللي فيه النسخ الوهمية)
  setupFiles: ['<rootDir>/jest.setup.js'],
  // بيخلي Jest يترجم مكتبات التنقل لأنها مكتوبة بصيغة حديثة
  transformIgnorePatterns: [
    'node_modules/(?!(((jest-)?react-native|@react-native(-community)?)|@react-navigation|react-native-screens|react-native-safe-area-context)/)',
  ],
};