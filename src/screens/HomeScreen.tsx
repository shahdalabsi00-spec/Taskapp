import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import TaskItem from '../components/TaskItem';
import { useDeviceName } from '../hooks/useDeviceName';
import { useTasks } from '../hooks/useTasks';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

function HomeScreen({ navigation }: Props) {
  const deviceName = useDeviceName();
  const {
    tasks,
    newTask,
    setNewTask,
    loading,
    fetchError,
    addTask,
    deleteTask,
    toggleTask,
    fetchTasks,
  } = useTasks();

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.headingTitle}>مهامك اليومية</Text>
        <Text style={styles.deviceText}>الجهاز: {deviceName}</Text>
      </View>
      <View style={styles.editor}>
        <TextInput
          style={styles.input}
          placeholder="اكتب مهمة جديدة"
          placeholderTextColor={colors.placeholder}
          value={newTask}
          onChangeText={setNewTask}
        />
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={addTask}
        >
          <Text style={styles.buttonText}>إضافة</Text>
        </Pressable>
      </View>
      <Pressable
        style={({ pressed }) => [
          styles.secondaryButton,
          pressed && styles.secondaryButtonPressed,
        ]}
        onPress={fetchTasks}
      >
        <Text style={styles.secondaryButtonText}>جلب مهام من الإنترنت</Text>
      </Pressable>
      {loading && (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.loader}
        />
      )}
      {fetchError !== '' && (
        <Text style={styles.errorText}>{fetchError}</Text>
      )}
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={tasks}
        keyExtractor={task => task.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => toggleTask(item.id)}
            onOpen={() => navigation.navigate('Details', { task: item })}
            onDelete={() => deleteTask(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  heading: {
    marginBottom: 20,
  },
  headingTitle: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  editor: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    color: colors.text,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 13,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: colors.primaryDark,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: colors.primarySoft,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButtonPressed: {
    opacity: 0.75,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  deviceText: {
    fontSize: 14,
    color: colors.secondaryText,
  },
  loader: {
    marginVertical: 12,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingTop: 4,
    paddingBottom: 24,
  },
  errorText: {
    color: colors.danger,
    backgroundColor: colors.dangerSoft,
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    marginBottom: 12,
  },
});

export default HomeScreen;
