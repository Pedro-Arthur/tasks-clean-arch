import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TaskRepository, CreateTaskRequest, UpdateTaskRequest } from '../../domain/repositories/task.repository';
import { Task } from '../../domain/entities/task.entity';

@Injectable({
  providedIn: 'root'
})
export class HttpTaskRepository extends TaskRepository {
  private readonly baseUrl = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) {
    super();
  }

  findAll(): Observable<Task[]> {
    return this.http.get<any[]>(this.baseUrl).pipe(
      map(tasks => tasks.map(task => Task.fromJson(task)))
    );
  }

  findById(id: number): Observable<Task> {
    return this.http.get<any>(`${this.baseUrl}/${id}`).pipe(
      map(task => Task.fromJson(task))
    );
  }

  create(task: CreateTaskRequest): Observable<Task> {
    return this.http.post<any>(this.baseUrl, task).pipe(
      map(task => Task.fromJson(task))
    );
  }

  update(id: number, task: UpdateTaskRequest): Observable<Task> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, task).pipe(
      map(task => Task.fromJson(task))
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}