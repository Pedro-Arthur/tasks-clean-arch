import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskRepository, CreateTaskRequest } from '../repositories/task.repository';
import { Task } from '../entities/task.entity';

@Injectable({
  providedIn: 'root'
})
export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  execute(request: CreateTaskRequest): Observable<Task> {
    return this.taskRepository.create(request);
  }
}