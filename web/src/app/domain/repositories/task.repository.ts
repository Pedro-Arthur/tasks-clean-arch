import { Observable } from 'rxjs';
import { Task } from '../entities/task.entity';

export interface CreateTaskRequest {
  title: string;
  description?: string;
  completed?: boolean;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

export abstract class TaskRepository {
  abstract findAll(): Observable<Task[]>;
  abstract findById(id: number): Observable<Task>;
  abstract create(task: CreateTaskRequest): Observable<Task>;
  abstract update(id: number, task: UpdateTaskRequest): Observable<Task>;
  abstract delete(id: number): Observable<void>;
}
