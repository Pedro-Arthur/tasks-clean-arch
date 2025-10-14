import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import {
  TaskRepository,
  CreateTaskRequest,
  UpdateTaskRequest,
} from '@domain/repositories/task.repository';
import { Task } from '@domain/entities/task.entity';
import { TaskMapper } from '@data/mappers/task.mapper';

@Injectable({
  providedIn: 'root',
})
export class HttpTaskRepository implements TaskRepository {
  private readonly http = inject(HttpClient);
  private readonly taskMapper = inject(TaskMapper);
  private readonly baseUrl = 'http://localhost:3000/tasks';

  findAll(): Observable<Task[]> {
    return this.http
      .get<any[]>(this.baseUrl)
      .pipe(map((tasks) => tasks.map((task) => this.taskMapper.mapFrom(task))));
  }

  findById(id: number): Observable<Task> {
    return this.http
      .get<any>(`${this.baseUrl}/${id}`)
      .pipe(map((task) => this.taskMapper.mapFrom(task)));
  }

  create(task: CreateTaskRequest): Observable<Task> {
    return this.http
      .post<any>(this.baseUrl, task)
      .pipe(map((task) => this.taskMapper.mapFrom(task)));
  }

  update(id: number, task: UpdateTaskRequest): Observable<Task> {
    return this.http
      .put<any>(`${this.baseUrl}/${id}`, task)
      .pipe(map((task) => this.taskMapper.mapFrom(task)));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
