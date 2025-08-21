export interface Task {
  id?: number; // ID opcional para compatibilidade com o backend
  title: string;
  done: boolean;
}