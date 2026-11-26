import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { Task } from '../types/task';

type Props = {
  task: Task;
  onToggle: () => void;
  onOpen: () => void;
  onDelete: () => void;
};

function TaskItem({ task, onToggle, onOpen, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Pressable
          style={[
            styles.checkbox,
            task.done ? styles.checkboxDone : styles.checkboxOpen,
          ]}
          onPress={onToggle}
          accessibilityRole="checkbox"
          accessibilityLabel={task.title}
          accessibilityState={{ checked: task.done }}
        >
          {task.done && <Text style={styles.checkmark}>✓</Text>}
        </Pressable>
        <Pressable style={styles.titleArea} onPress={onOpen}>
          <Text style={[styles.cardText, task.done && styles.doneText]}>
            {task.title}
          </Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.deleteButton,
            pressed && styles.deleteButtonPressed,
          ]}
          onPress={onDelete}
          accessibilityRole="button"
          accessibilityLabel={`حذف ${task.title}`}
        >
          <Text style={styles.deleteText}>حذف</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 17,
    marginBottom: 11,
    width: '100%',
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 23,
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: colors.muted,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderColor: colors.primary,
    borderRadius: 9,
    borderWidth: 1.5,
    marginEnd: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkboxOpen: {
    backgroundColor: colors.surface,
  },
  checkmark: {
    color: colors.white,
    fontWeight: 'bold',
  },
  titleArea: {
    flex: 1,
    paddingVertical: 4,
  },
  deleteButton: {
    backgroundColor: colors.dangerSoft,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 8,
    marginStart: 10,
  },
  deleteButtonPressed: {
    opacity: 0.65,
  },
  deleteText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
  },
});

export default TaskItem;
