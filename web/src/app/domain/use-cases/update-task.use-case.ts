import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskRepository, UpdateTaskRequest } from '../repositories/task.repository';
import { Task } from '../entities/task.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  execute(id: number, request: UpdateTaskRequest): Observable<Task> {
    return this.taskRepository.update(id, request);
  }
}
