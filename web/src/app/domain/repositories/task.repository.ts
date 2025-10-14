import { InjectionToken } from '@angular/core';

import { Observable } from 'rxjs';

import { Task } from '@domain/entities/task.entity';

export interface CreateTaskRequest {
  title: string;
  description?: string;
  completed?: boolean;
}

export type UpdateTaskRequest = Partial<CreateTaskRequest>;

export interface TaskRepository {
  findAll(): Observable<Task[]>;
  findById(id: number): Observable<Task>;
  create(task: CreateTaskRequest): Observable<Task>;
  update(id: number, task: UpdateTaskRequest): Observable<Task>;
  delete(id: number): Observable<void>;
}

export const TASK_REPOSITORY_TOKEN = new InjectionToken<TaskRepository>(
  'TaskRepository'
);
