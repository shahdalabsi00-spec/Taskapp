import { fireEvent, render, screen } from '@testing-library/react-native';
import { signInWithEmailAndPassword } from '@react-native-firebase/auth';
import App from '../App';

test('بيعرض شاشة الدخول لما ما يكون في مستخدم مسجّل', async () => {
  await render(<App />);

  expect(await screen.findByPlaceholderText('الإيميل')).toBeTruthy();
  expect(screen.getByPlaceholderText('كلمة السر')).toBeTruthy();
});

test('بيرفض الدخول لما الحقول فاضية', async () => {
  await render(<App />);
  await screen.findByPlaceholderText('الإيميل');

  await fireEvent.press(screen.getByText('دخول'));

  expect(screen.getByText('عبّي الإيميل وكلمة السر')).toBeTruthy();
  // الأهم: ما انتصل بـ Firebase أصلاً
  expect(signInWithEmailAndPassword).not.toHaveBeenCalled();
});

test('بيعرض رسالة مفهومة لما كلمة السر غلط', async () => {
  // بنخلي Firebase الوهمي يرد بنفس الخطأ اللي بيرجعه الحقيقي
  jest
    .mocked(signInWithEmailAndPassword)
    .mockRejectedValueOnce({ code: 'auth/invalid-credential' });

  await render(<App />);
  await fireEvent.changeText(
    await screen.findByPlaceholderText('الإيميل'),
    'test@test.com',
  );
  await fireEvent.changeText(
    screen.getByPlaceholderText('كلمة السر'),
    'wrong-password',
  );
  await fireEvent.press(screen.getByText('دخول'));

  expect(
    await screen.findByText('الإيميل أو كلمة السر غير صحيحة'),
  ).toBeTruthy();
});