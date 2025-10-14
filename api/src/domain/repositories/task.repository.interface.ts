import { Task } from '../entities/task.entity';

export interface TaskRepository {
  findAll(): Promise<Task[]>;
  findById(id: number): Promise<Task | null>;
  create(task: Task): Promise<Task>;
  update(id: number, task: Partial<Task>): Promise<Task | null>;
  delete(id: number): Promise<boolean>;
}