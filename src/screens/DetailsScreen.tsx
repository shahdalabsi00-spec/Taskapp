import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

function DetailsScreen({ route }: Props) {
  const { task } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={[styles.statusPill, task.done && styles.statusPillDone]}>
          <Text style={[styles.status, task.done && styles.statusDone]}>
            {task.done ? 'الحالة: منجزة ✅' : 'الحالة: لسا ما خلصت'}
          </Text>
        </View>
        <Text style={styles.eyebrow}>تفاصيل المهمة</Text>
        <Text style={styles.title}>{task.title}</Text>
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
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusPill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 24,
  },
  statusPillDone: {
    backgroundColor: colors.primary,
  },
  status: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '700',
  },
  statusDone: {
    color: colors.white,
  },
  eyebrow: {
    color: colors.secondaryText,
    fontSize: 14,
    marginBottom: 8,
  },
  title: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '800',
    lineHeight: 35,
  },
});

export default DetailsScreen;
