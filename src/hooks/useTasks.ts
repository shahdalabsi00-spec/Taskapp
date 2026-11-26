import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth } from '@react-native-firebase/auth';
import { useEffect, useState } from 'react';
import { Task } from '../types/task';

type ApiTodo = {
  id: number;
  title: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  { id: '1', title: 'اتعلم رياكت', done: false },
  { id: '2', title: 'أعمل تطبيق المهام', done: false },
  { id: '3', title: 'أكتب موديول Kotlin', done: false },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const storageKey = `tasks:${getAuth().currentUser?.uid}`;

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem(storageKey);
        if (saved !== null) {
          setTasks(JSON.parse(saved) as Task[]);
        }
      } catch (error) {
        console.warn('Failed to load tasks', error);
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) {
      return;
    }
    AsyncStorage.setItem(storageKey, JSON.stringify(tasks)).catch(error =>
      console.warn('Failed to save tasks', error),
    );
  }, [tasks, loaded, storageKey]);

  const addTask = () => {
    const title = newTask.trim().replace(/\s+/g, ' ');
    if (title === '') {
      return;
    }
    const task: Task = { id: Date.now().toString(), title, done: false };
    setTasks(previous => [...previous, task]);
    setNewTask('');
  };

  const deleteTask = (id: string) => {
    setTasks(previous => previous.filter(task => task.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks(previous =>
      previous.map(task =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const fetchTasks = async () => {
    setLoading(true);
    setFetchError('');
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/todos?_limit=5',
      );
      if (!response.ok) {
        throw new Error('Server error');
      }
      const data = (await response.json()) as ApiTodo[];
      const fetched: Task[] = data.map(item => ({
        id: `api-${item.id}`,
        title: item.title,
        done: item.completed,
      }));
      setTasks(previous => {
        const existingIds = new Set(previous.map(task => task.id));
        const newTasks = fetched.filter(task => {
          if (existingIds.has(task.id)) {
            return false;
          }
          existingIds.add(task.id);
          return true;
        });
        return newTasks.length > 0 ? [...previous, ...newTasks] : previous;
      });
    } catch (error) {
      console.warn('Failed to fetch tasks', error);
      setFetchError('ما قدرت أجيب المهام. تأكدي من الإنترنت.');
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    newTask,
    setNewTask,
    loading,
    fetchError,
    addTask,
    deleteTask,
    toggleTask,
    fetchTasks,
  };
}
