import { Task } from '../types/task';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Details: { task: Task };
};
