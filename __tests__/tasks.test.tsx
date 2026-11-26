import {
  fireEvent,
  render,
  screen,
} from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onAuthStateChanged } from '@react-native-firebase/auth';
import App from '../App';

beforeEach(async () => {
  // نمسح التخزين الوهمي، عشان كل اختبار يبدأ نظيف ولا يتأثر باللي قبله
  await AsyncStorage.clear();

  (onAuthStateChanged as jest.Mock).mockImplementation((_auth, callback) => {
    callback({ uid: 'test-user' });
    return jest.fn();
  });
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('بيضيف مهمة جديدة وبينظّف المسافات الزايدة', async () => {
  await render(<App />);
  await screen.findByText('اتعلم رياكت');

  await fireEvent.changeText(
    screen.getByPlaceholderText('اكتب مهمة جديدة'),
    '   مهمة    جديدة   ',
  );
  await fireEvent.press(screen.getByText('إضافة'));

  // المسافات الزايدة انشالت، فالنص صار "مهمة جديدة" بمسافة وحدة
  expect(await screen.findByText('مهمة جديدة')).toBeTruthy();
});

test('بيتجاهل المهمة الفاضية', async () => {
  await render(<App />);
  await screen.findByText('اتعلم رياكت');

  await fireEvent.changeText(
    screen.getByPlaceholderText('اكتب مهمة جديدة'),
    '     ',
  );
  await fireEvent.press(screen.getByText('إضافة'));

  // لسا 3 مهام (عدد أزرار "حذف" = عدد المهام)
  expect(screen.getAllByText('حذف')).toHaveLength(3);
});

test('بيحذف المهمة المختارة بس', async () => {
  await render(<App />);
  await screen.findByText('اتعلم رياكت');

  await fireEvent.press(screen.getAllByText('حذف')[0]);

  expect(screen.queryByText('اتعلم رياكت')).toBeNull();
  expect(screen.getByText('أعمل تطبيق المهام')).toBeTruthy();
});
test('بيعلّم المهمة المختارة كمنجزة بس', async () => {
  await render(<App />);
  await screen.findByText('اتعلم رياكت');

  await fireEvent.press(
    screen.getByRole('checkbox', { name: 'اتعلم رياكت' }),
  );

  expect(
    screen.getByRole('checkbox', { name: 'اتعلم رياكت' }),
  ).toBeChecked();
  // المهمة اللي بعدها ما تأثرت
  expect(
    screen.getByRole('checkbox', { name: 'أعمل تطبيق المهام' }),
  ).not.toBeChecked();
});

test('بيعرض رسالة لما يفشل جلب المهام', async () => {
  jest
    .spyOn(globalThis, 'fetch')
    .mockRejectedValueOnce(new Error('Network request failed'));

  await render(<App />);
  await screen.findByText('اتعلم رياكت');

  await fireEvent.press(screen.getByText('جلب مهام من الإنترنت'));

  expect(
    await screen.findByText('ما قدرت أجيب المهام. تأكدي من الإنترنت.'),
  ).toBeTruthy();
});

test('ما بيضيف المهام المكررة من استجابة الجلب', async () => {
  const apiTodos = [
    { id: 10, title: 'مهمة مكررة', completed: false },
    { id: 10, title: 'مهمة مكررة', completed: false },
    { id: 11, title: 'مهمة جديدة من الإنترنت', completed: false },
  ];
  jest.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => apiTodos,
  } as Response);

  await render(<App />);
  await screen.findByText('اتعلم رياكت');

  await fireEvent.press(screen.getByText('جلب مهام من الإنترنت'));
  await screen.findByText('مهمة جديدة من الإنترنت');

  expect(screen.getAllByText('مهمة مكررة')).toHaveLength(1);
});