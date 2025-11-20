
export type TodoId = string;

export interface Todo {
  id: TodoId;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export interface Stats {
  total: number;
  completed: number;
  pending: number;
}